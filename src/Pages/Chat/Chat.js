// import React, { useEffect, useState } from 'react'
// import './Chat.css'
// import API from './../../Services/API';
// const Chat = () => {
//     const [connections, setConnections] = useState([])
//     const getConnections = async () => {
//         const res = await API.get('/connections')
//         if (res.data.success) {
//             setConnections(res.data.connections)
//         }
//     }
//     useEffect(() => {
//         getConnections();
//     }, [])
//     return (
//         <>
//             <div className="chatContainer">
//                 <div className="chatNames">
//                     {
//                         connections.map((connection) => (
//                             <div className="userChat">

//                             </div>
//                         ))
//                     }
//                 </div>
//                 <div className="chats">
//                     COMMING SOON...
//                     <div className="inputSent">
//                         <input type="text" />
//                         <button>Send</button>
//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default Chat

// import React, { useEffect, useState } from 'react'
// import './Chat.css'
// import API from './../../Services/API';

// const Chat = () => {
//     const [connections, setConnections] = useState([])
//     const [selectedUser, setSelectedUser] = useState(null);

//     const getConnections = async () => {
//         const res = await API.get('/connections')
//         if (res.data.success) {
//             setConnections(res.data.connections)
//         }
//     }

//     useEffect(() => {
//         getConnections();
//     }, [])

//     return (
//         <>
//             <div className="chatContainer">

//                 {/* LEFT SIDE USERS LIST */}
//                 <div className="chatNames">
//                     {
//                         connections.map((connection) => (
//                             <div
//                                 className="userChat"
//                                 key={connection._id}
//                                 onClick={() => setSelectedUser(connection)}
//                             >
//                                 {connection.name || connection.username || connection.email}
//                             </div>
//                         ))
//                     }
//                 </div>

//                 {/* RIGHT SIDE CHAT BOX */}
//                 <div className="chats">
//                     {selectedUser ? (
//                         <>
//                             <h3>Chat with {selectedUser.name || selectedUser.username}</h3>

//                             <div className="messagesBox">
//                                 <p>Messages will come here...</p>
//                             </div>

//                             <div className="inputSent">
//                                 <input type="text" placeholder="Type a message..." />
//                                 <button>Send</button>
//                             </div>
//                         </>
//                     ) : (
//                         <h3>Select a user to start chat</h3>
//                     )}
//                 </div>

//             </div>
//         </>
//     )
// }

// // export default Chat
// import React, { useEffect, useState } from 'react'
// import './Chat.css'
// import API from './../../Services/API';

// const Chat = () => {
//     const [connections, setConnections] = useState([]);
//     const [selectedUser, setSelectedUser] = useState(null);
//     const [messages, setMessages] = useState([]);
//     const [newMessage, setNewMessage] = useState("");

//     const getConnections = async () => {
//         const res = await API.get('/connections');
//         if (res.data.success) {
//             setConnections(res.data.connections);
//         }
//     };

//     useEffect(() => {
//         getConnections();
//     }, []);

//     // ======================
//     // SEND MESSAGE FUNCTION
//     // ======================
//     const sendMessage = () => {
//         if (!newMessage.trim()) return;

//         const msgObj = {
//             text: newMessage,
//             sender: "you",
//             time: new Date().toLocaleTimeString(),
//         };

//         setMessages([...messages, msgObj]);
//         setNewMessage(""); // input clear after send
//     };

//     return (
//         <>
//             <div className="chatContainer">

//                 {/* LEFT SIDE USERS LIST */}
//                 <div className="chatNames">
//                     {connections.map((connection) => (
//                         <div
//                             className="userChat"
//                             key={connection._id}
//                             onClick={() => {
//                                 setSelectedUser(connection);
//                                 setMessages([]); // new chat = empty messages
//                             }}
//                         >
//                             {connection.name || connection.username || connection.email}
//                         </div>
//                     ))}
//                 </div>

//                 {/* RIGHT SIDE CHAT BOX */}
//                 <div className="chats">
//                     {selectedUser ? (
//                         <>
//                             <h3>Chat with {selectedUser.name || selectedUser.username}</h3>

//                             <div className="messagesBox">
//                                 {messages.map((msg, index) => (
//                                     <div key={index} className="message">
//                                         <b>{msg.sender}: </b> {msg.text}
//                                         <span className="msgTime">{msg.time}</span>
//                                     </div>
//                                 ))}
//                             </div>

//                             {/* INPUT BOX */}
//                             <div className="inputSent">
//                                 <input
//                                     type="text"
//                                     value={newMessage}
//                                     placeholder="Type a message..."
//                                     onChange={(e) => setNewMessage(e.target.value)}
//                                     onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                                 />
//                                 <button onClick={sendMessage}>Send</button>
//                             </div>
//                         </>
//                     ) : (
//                         <h3>Select a user to start chat</h3>
//                     )}
//                 </div>

//             </div>
//         </>
//     );
// };

// export default Chat;

// import { useState, useEffect } from "react";
// import io from "socket.io-client";
// const socket = io("http://localhost:8000");

// export default function Chat({ currentUser, selectedUser }) {
//   const [message, setMessage] = useState("");
//   const [allMessages, setAllMessages] = useState([]);

// useEffect(() => {
//   if (currentUser?._id) {
//     socket.emit("join", currentUser._id);
//   }
// }, [currentUser]);


//   useEffect(() => {
//     socket.on("receiveMessage", (msg) => {
//       setAllMessages((prev) => [...prev, msg]);
//     });
//   }, []);

//   const sendMessage = async () => {
//     if (!message.trim()) return;

//     const msg = {
//       sender: currentUser?._id,
//       receiver: selectedUser?._id,
//       text: message
//     };

//     socket.emit("sendMessage", msg);

//     setAllMessages((prev) => [...prev, msg]);
//     setMessage("");

//     await fetch("/api/messages/send", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(msg),
//     });
//   };

//   return (
    
//       <div>
//         {allMessages.map((m, i) => {
//   const isYou = m.sender === connection?.sender?._id || 
//                 m.sender === connection?.receiver?._id;

//   return (
//     <p key={i}>
//       {isYou ? "You: " : "Them: "}{m.text}
//     </p>
//   );
// })}


//       <input
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         placeholder="Type message..."
//       />
//       <button onClick={sendMessage}>Send</button>
//     </div>
//   );
// }

import { useState } from "react";
import ChatList from "./chatlist";
import ChatWindow from "./chatwindow";
import "./Chat.css";

export default function Chat({ currentUser }) {
  const [selectedUser, setSelectedUser] = useState(null);
   console.log("Current User in Chat:", currentUser);
   console.log("Selected User in Chat:", selectedUser);

  return (
    <div className="chatContainer">
      <ChatList currentUser={currentUser} setSelectedUser={setSelectedUser} />
      <ChatWindow currentUser={currentUser} selectedUser={selectedUser} />
    </div>
  );
}
