import { io } from "socket.io-client";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

const socket = io(BASE_URL, {
    withCredentials: true,
    autoConnect: false,
});

export default socket;
