import { io } from "socket.io-client";

// Use the working backend port (4000)
const socket = io("https://intervue-polling-backend.onrender.com", {
  transports: ['websocket'],
});

export default socket;
