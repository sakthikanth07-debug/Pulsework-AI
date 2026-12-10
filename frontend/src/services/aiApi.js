import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/ai/ask`;

export const askAI = async (question) => {
    try {
        const response = await axios.post(
            API_URL,
            { question },
            {
                withCredentials: true
            }
        );

        return response.data;

    } catch (error) {
        console.error("AI API Error:", error);

        throw new Error(
            error.response?.data?.message ||
            `Request failed: ${error.response?.status || "Cannot connect to backend"}`
        );
    }
};
