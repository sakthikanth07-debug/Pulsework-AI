
import { useState } from "react";
import { askAI } from "../services/aiApi";

function AIChat() {

    const [message, setMessage] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        setLoading(true);
        setReply("");

        try {
            const response = await askAI(message);

            setReply(response.answer);

        } catch (error) {
            console.error("AI Error:", error);
            setReply(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 min-h-full bg-slate-50 p-6 md:p-10">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-1.5">
                    AI Assistant
                </h1>

                <p className="text-sm text-slate-500 mb-6">
                    Ask questions and get answers from Gemini AI.
                </p>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 md:p-8">

                    <form onSubmit={handleSubmit}>

                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Ask something..."
                            rows={4}
                            className="w-full bg-slate-50/70 border border-slate-200 rounded-xl p-4 text-sm text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition resize-none"
                        />

                        <button
                            type="submit"
                            disabled={loading || !message.trim()}
                            className="mt-4 bg-indigo-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-indigo-700 shadow-sm shadow-indigo-600/20 disabled:opacity-50 transition cursor-pointer"
                        >
                            {loading ? "Generating..." : "Ask AI"}
                        </button>

                    </form>

                    {loading && (
                        <p className="mt-6 text-sm text-slate-500 animate-pulse">
                            Gemini is thinking...
                        </p>
                    )}

                    {reply && (
                        <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-5">

                            <h2 className="font-bold text-base text-slate-900 mb-2">
                                AI Response
                            </h2>

                            <p className="text-sm text-slate-700 whitespace-pre-wrap leading-7">
                                {reply}
                            </p>

                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default AIChat;
