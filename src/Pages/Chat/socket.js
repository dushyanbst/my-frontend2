// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000", {
//   transports: ["websocket"],
// });

// export default socket;

// import { io } from "socket.io-client";

// const socket = io("http://localhost:5000", {
//   transports: ["websocket", "polling"],   // दोनों allow करें
//   withCredentials: true,
// });

// export default socket;

// src/Pages/Chat/socket.js
import { io } from "socket.io-client";
const BACKEND = process.env.REACT_APP_SOCKET_URL || "http://localhost:5000";
const socket = io(BACKEND, { transports: ["websocket", "polling"] });
export default socket;
