import { PDFParse } from "pdf-parse";
import mongoose from "mongoose";
import Document from "../models/Document.js";
import Chunk from "../models/Chunk.js";
import {
    createEmbedding,
    generateAnswer
} from "../services/geminiService.js";

const splitText = (text)=>{
    const words = text.split(/\s+/);
    const chunks = [];

    for(let i=0; i<words.length; i+=150){
        chunks.push(words.slice(i, i + 180).join(" "));
    }
    return chunks;
}

// upload pdf
export const uploadDocument = async (req, res) => {
    let document = null;
    try {
        //check pdf
        if(!req.file){
            return res.status(400).json({
                message: "Please upload PDF"
            });
        }
        if(!req.userId){
            return res.status(401).json({
                message: "User not authenticated"
            });
        }
        // read pdf
        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });
        let result;
        try{
            result = await parser.getText();
        }finally{
            await parser.destroy();
        }
        const pdfText = result.text;
        if(!pdfText?.trim()){
            return res.status(400).json({
                message: "No readable text found in PDF"
            });
        }
        // split pdf
        const textChunks = splitText(pdfText);
        //save pdf details
        document = await Document.create({
            userId: req.userId,
            fileName: req.file.originalname
        });

        const chunkDocuments = [];
        for(const text of textChunks){
            const embedding = await createEmbedding(
                text, "RETRIEVAL_DOCUMENT"
            );
            chunkDocuments.push({
                userId: req.userId,
                documentId: document._id,
                text: text,
                embedding: embedding
            });
        }

        await Chunk.insertMany(chunkDocuments);
        res.status(200).json({
            message: "PDF uploaded and processed successfully",
            documentId: document._id,
            filename: document.fileName,
            totalChunks: chunkDocuments.length
        });
    }
    catch(error){
        console.log("Upload error:", error);
        // If document was created, delete it and its chunks
        if (document) {
            await Chunk.deleteMany({ documentId: document._id });
            await Document.findByIdAndDelete(document._id);
        }
        res.status(500).json({
            message: "Error uploading and processing PDF",
            error: error.message
        });
    }   
}
// ask question
export const askQuestion = async (req, res)=>{
    try{
        // validate request body
        const { question, documentId } = req.body;
        // check if question and documentId are provided
        if(!question?.trim() || !documentId?.trim()){
            return res.status(400).json({
                message: "Question and documentId are required"
            });
        } 
        // validate documentId
        if(!mongoose.Types.ObjectId.isValid(documentId)){
            return res.status(400).json({
                message: "Invalid documentId"
            });
        }
        // check if document exists and belongs to user
        const document = await Document.findOne({ _id: documentId , userId: req.userId });
        if(!document){
            return res.status(404).json({
                message: "Document not found"
            });
        }
        // create embedding for question
        const embedding = await createEmbedding(question, "RETRIEVAL_QUERY");
        // find relevant chunks based on embedding
        const chunks = await Chunk.aggregate([
            {
                $vectorSearch: {
                    index:"vector_index",
                    queryVector: embedding,
                    path: "embedding",
                    limit: 5,
                    numCandidates: 50,
                    filter:{
                        $and:[
                            { documentId: {$eq: document._id} },
                            { userId: { $eq: req.userId } }
                        ]   
                    }
                }
            }
        ]);

      if (chunks.length === 0) {
        return res.json({
            question,
            answer: "No relevant chunks found for the question"
        });
      }

      const context =  chunks.map(c => c.text).join("\n");

      const answer =  await generateAnswer(question,context);
      res.json({
        question,answer
      })
}   catch(error) {
    console.log("Question Error:",error);

    res.status(500).json({
        message:"Question answering failed",
        eror: error.message
    });
}
 };