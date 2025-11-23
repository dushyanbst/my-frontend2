// import { useState, useEffect } from "react";
// import socket from "./socket";

// export default function ChatWindow({ currentUser, selectedUser }) {
//   const [message, setMessage] = useState("");
//   const [allMessages, setAllMessages] = useState([]);

//   useEffect(() => {
//     if (currentUser?._id) {
//       socket.emit("join", currentUser._id);
//     }
//   }, [currentUser]);

//   useEffect(() => {
//     socket.on("receiveMessage", (msg) => {
//       if (msg.sender === selectedUser?._id) {
//         setAllMessages((prev) => [...prev, msg]);
//       }
//     });
//   }, [selectedUser]);

//   const sendMessage = () => {
//     if (!message.trim() || !selectedUser) return;

//     const msg = {
//       sender: currentUser._id,
//       receiver: selectedUser._id,
//       text: message,
//     };

//     socket.emit("sendMessage", msg);
//     setAllMessages((prev) => [...prev, msg]);
//     setMessage("");
//   };

//   return (
//     <div className="chats">
//       {!selectedUser ? (
//         <p>Select a user to start chat</p>
//       ) : (
//         <>
//           {allMessages.map((m, i) => (
//             <p key={i}>
//               {m.sender === currentUser._id ? "You: " : "Them: "}
//               {m.text}
//             </p>
//           ))}

//           <div className="inputSent">
//             <input
//               type="text"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               placeholder="Type your message..."
//             />
//             <button onClick={sendMessage}>Send</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import socket from "./socket";

// export default function ChatWindow({ currentUser, selectedUser }) {
//   const [message, setMessage] = useState("");
//   const [allMessages, setAllMessages] = useState([]);

//   // Join socket room for current user
//   useEffect(() => {
//     if (currentUser?._id) {
//       socket.emit("join", currentUser._id);
//     }
//   }, [currentUser]);

//   // Fetch previous messages with selected user
//   useEffect(() => {
//     const fetchMessages = async () => {
//       if (!selectedUser) return;
//       const res = await fetch(`/api/messages/${selectedUser._id}`);
//       const data = await res.json();
//       if (data.success) setAllMessages(data.messages);
//     };
//     fetchMessages();
//   }, [selectedUser]);

//   // Listen for incoming messages
//   useEffect(() => {
//     const handleReceive = (msg) => {
//       if (
//         msg.sender === selectedUser?._id ||
//         msg.receiver === selectedUser?._id
//       ) {
//         setAllMessages((prev) => [...prev, msg]);
//       }
//     };
//     socket.on("receiveMessage", handleReceive);
//     return () => socket.off("receiveMessage", handleReceive);
//   }, [selectedUser]);

//   const sendMessage = async () => {
//     if (!message.trim() || !selectedUser) return;

//     const msg = {
//       sender: currentUser._id,
//       receiver: selectedUser._id,
//       text: message,
//     };

//     // Emit to socket
//     socket.emit("sendMessage", msg);

//     // Update locally
//     setAllMessages((prev) => [...prev, msg]);
//     setMessage("");

//     // Save to backend
//     await fetch("/api/messages/send", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(msg),
//     });
//   };

//   return (
//     <div className="chats">
//       {!selectedUser ? (
//         <p>Select a user to start chat</p>
//       ) : (
//         <>
//           {allMessages.map((m, i) => (
//             <p key={i}>
//               {m.sender === currentUser._id ? "You: " : "Them: "}
//               {m.text}
//             </p>
//           ))}

//           <div className="inputSent">
//             <input
//               type="text"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               placeholder="Type your message..."
//             />
//             <button onClick={sendMessage}>Send</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }
// import { useState, useEffect } from "react";
// import socket from "./socket";
// import API from "../../Services/API";

// export default function ChatWindow({ currentUser, selectedUser }) {
//   const [message, setMessage] = useState("");
//   const [allMessages, setAllMessages] = useState([]);

//   // Join your room when user logs in
//   useEffect(() => {
//     if (currentUser?._id) {
//       socket.emit("join", currentUser._id);
//     }
//   }, [currentUser]);

//   // Receiving messages
//   useEffect(() => {
//     socket.on("receiveMessage", (msg) => {
//       if (msg.sender === selectedUser?._id) {
//         setAllMessages((prev) => [...prev, msg]);
//       }
//     });
//   }, [selectedUser]);

//   // Send message
// //   const sendMessage = async () => {
// //     if (!message.trim() || !selectedUser) return;

// //     const msg = {
// //       sender: currentUser._id,
// //       receiver: selectedUser._id,
// //       text: message,
// //     };

// //     socket.emit("sendMessage", msg); // Realtime
// //     setAllMessages((prev) => [...prev, msg]); // UI update
// //     setMessage("");

// //     await API.post("/messages/send", msg); // DB save
// //   };
// // const sendMessage = async () => {
// //   if (!message.trim() || !selectedUser || !currentUser?._id) return;

// //   const msg = {
// //     sender: currentUser._id,
// //     receiver: selectedUser._id,
// //     text: message,
// //   };

// //   socket.emit("sendMessage", msg);
// //   setAllMessages((prev) => [...prev, msg]);
// //   setMessage("");

// //   await API.post("/messages/send", msg);
// // };


// //   return (
// //     <div className="chats">
// //       {!selectedUser ? (
// //         <p>Select a user to start chat</p>
// //       ) : (
// //         <>
// //           <h3>Chat with {selectedUser.fullName}</h3>

// //           <div className="messageArea">
// //             {allMessages.map((m, i) => (
// //               <p key={i}>
// //                 {m.sender === currentUser._id ? "You: " : "Them: "}
// //                 {m.text}
// //               </p>
// //             ))}
// //           </div>

// //           <div className="inputSent">
// //             <input
// //               type="text"
// //               value={message}
// //               onChange={(e) => setMessage(e.target.value)}
// //               placeholder="Type message..."
// //             />
// //             <button onClick={sendMessage}>Send</button>
// //           </div>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// import { useState, useEffect } from "react";
// import socket from "./socket";
// import API from "../../Services/API";

// export default function ChatWindow({ currentUser, selectedUser }) {
//   const [message, setMessage] = useState("");
//   const [allMessages, setAllMessages] = useState([]);

//   // Join room
//   useEffect(() => {
//     if (currentUser?._id) {
//       socket.emit("join", currentUser._id);
//     }
//   }, [currentUser]);

//   // Receive messages
//   useEffect(() => {
//     const handleReceive = (msg) => {
//       if (msg.sender === selectedUser?._id || msg.receiver === selectedUser?._id) {
//         setAllMessages((prev) => [...prev, msg]);
//       }
//     };

//     socket.on("receiveMessage", handleReceive);

//     return () => {
//       socket.off("receiveMessage", handleReceive);
//     };
//   }, [selectedUser]);

//   // Send Message
//   const sendMessage = async () => {
//     if (!message.trim() || !selectedUser || !currentUser?._id) return;

//     const msg = {
//       sender: currentUser._id,
//       receiver: selectedUser._id,
//       text: message,
//     };

//     socket.emit("sendMessage", msg);
//     setAllMessages((prev) => [...prev, msg]);
//     setMessage("");

//     await API.post("/api/messages/send", msg); // FIXED
//   };

//   return (
//     <div className="chats">
//       {!selectedUser ? (
//         <p>Select a user to start chat</p>
//       ) : (
//         <>
//           <h3>Chat with {selectedUser.name}</h3>  {/* FIXED */}

//           <div className="messageArea">
//             {allMessages.map((m, i) => (
//               <p key={i}>
//                 {m.sender === currentUser._id ? "You: " : "Them: "}
//                 {m.text}
//               </p>
//             ))}
//           </div>

//           <div className="inputSent">
//             <input
//               type="text"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               placeholder="Type message..."
//             />
//             <button onClick={sendMessage}>Send</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }
// // src/Pages/Chat/ChatWindow.js
// import React, { useEffect, useState } from "react";
// import socket from "./socket";
// import API from "../../Services/API";

// export default function ChatWindow({ currentUser, selectedUser }) {
//   const [message, setMessage] = useState("");
//   const [allMessages, setAllMessages] = useState([]);

//   // join room
//   useEffect(() => {
//     if (currentUser?._id) socket.emit("join", currentUser._id);
//   }, [currentUser]);

//   // fetch history when selected user changes
//   useEffect(() => {
//     const fetchHistory = async () => {
//       if (!selectedUser) {
//         setAllMessages([]);
//         return;
//       }
//       try {
//         // If auth present and controller uses req.user, add query param currentUser for non-auth quick mode
//         const res = await API.get(`/messages/get/${selectedUser._id}?sender=${currentUser._id}`, {
//           params: { currentUser: currentUser?._id },
//         });
//         if (res.data.success) setAllMessages(res.data.messages || []);
//       } catch (err) {
//         console.error("fetch messages:", err);
//       }
//     };
//     fetchHistory();
//   }, [selectedUser, currentUser]);

//   // listen for incoming
//   useEffect(() => {
//     const handler = (msg) => {
//       // only keep messages that belong to this chat
//       if (!selectedUser) return;
//       if (
//         (msg.sender === selectedUser._id && msg.receiver === currentUser._id) ||
//         (msg.sender === currentUser._id && msg.receiver === selectedUser._id)
//       ) {
//         setAllMessages((p) => [...p, msg]);
//       }
//     };
//     socket.on("receiveMessage", handler);
//     return () => socket.off("receiveMessage", handler);
//   }, [selectedUser, currentUser]);

//   const sendMessage = async () => {
//     if (!message.trim() || !selectedUser || !currentUser?._id) return;

//     const msg = {
//       sender: currentUser._id, // if your server uses auth, server will override with req.user
//       receiver: selectedUser._id,
//       text: message,
//     };

//     // emit realtime
//     socket.emit("sendMessage", msg);
//     // optimistically add to UI
//     setAllMessages((p) => [...p, msg]);
//     setMessage("");

//     // persist
//     try {
//       await API.post("/messages/send", msg);
//     } catch (err) {
//       console.error("save message error:", err);
//     }
//   };

//   return (
//     <div style={{ padding: 16 }}>
//       {!selectedUser ? (
//         <p>Select a user to start chat</p>
//       ) : (
//         <>
//           <h3>Chat with {selectedUser.name || selectedUser.fullName}</h3>

//           <div style={{ height: "60vh", overflowY: "auto", border: "1px solid #eee", padding: 8 }}>
//             {allMessages.map((m, i) => (
//               <div key={i} style={{ margin: "6px 0" }}>
//                 <strong>{m.sender === currentUser._id ? "You" : selectedUser.name}:</strong>{" "}
//                 <span>{m.text}</span>
//               </div>
//             ))}
//           </div>

//           <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
//             <input
//               style={{ flex: 1 }}
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               placeholder="Type message..."
//             />
//             <button onClick={sendMessage}>Send</button>
       
            
//           </div>
//         </>
//       )}
//     </div>
//   );
// // }
// import { useState, useEffect } from "react";
// import socket from "./socket";
// import API from "../../Services/API";

// export default function ChatWindow({ currentUser, selectedUser }) {
//   const [message, setMessage] = useState("");
//   const [allMessages, setAllMessages] = useState([]);

//   // Join socket room
//   useEffect(() => {
//     if (currentUser?._id) {
//       socket.emit("join", currentUser._id);
//       console.log("Joined room:", currentUser._id);
//     }
//   }, [currentUser]);

//   // Fetch chat history when user selected
//   useEffect(() => {
//     if (!selectedUser?._id) return;

//     const fetchHistory = async () => {
//       try {
//         const res = await API.get(`/messages/get/${selectedUser._id}`);
//         if (res.data.success) {
//           setAllMessages(res.data.messages);
//         }
//       } catch (err) {
//         console.log("Fetch messages error:", err);
//       }
//     };

//     fetchHistory();
//   }, [selectedUser]);

//   // Receive realtime messages
//   useEffect(() => {
//     socket.on("receiveMessage", (msg) => {
//       if (msg.sender === selectedUser?._id) {
//         setAllMessages((prev) => [...prev, msg]);
//       }
//     });
//   }, [selectedUser]);

//   // Send message
//   const sendMessage = async () => {
//     if (!message.trim()) return;
//     if (!currentUser?._id) return;
//     if (!selectedUser?._id) return;

//     const msg = {
//       sender: currentUser._id,
//       receiver: selectedUser._id,
//       text: message,
//     };

//     // Realtime emit
//     socket.emit("sendMessage", msg);

//     // UI update
//     setAllMessages((prev) => [...prev, msg]);
//     setMessage("");

//     // Save to DB
//     await API.post("/messages/send", msg);
//   };

//   return (
//     <div className="chats">
//       {!selectedUser ? (
//         <p>Select a user to start chat</p>
//       ) : (
//         <>
//           <h3>Chat with {selectedUser.name}</h3>

//           <div className="messageArea">
//             {allMessages.map((m, i) => (
//               <p key={i}>
//                 {m.sender === currentUser._id ? "You: " : "Them: "}
//                 {m.text}
//               </p>
//             ))}
//           </div>

//           <div className="inputSent">
//             <input
//               type="text"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               placeholder="Type message..."
//             />
//             <button onClick={sendMessage}>Send</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import API from "../../Services/API";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const ChatWindow = ({ currentUser, selectedUser }) => {
  const [message, setMessage] = useState("");
  const [allMessages, setAllMessages] = useState([]);
    console.log(currentUser);
  useEffect(() => {
    if (!currentUser?._id) return;

    socket.emit("join", currentUser._id);

    socket.on("receiveMessage", (data) => {
      if (data.sender === selectedUser?._id) {
        setAllMessages((prev) => [...prev, data]);
      }
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, [currentUser, selectedUser]);

  useEffect(() => {
    if (!selectedUser?._id || !currentUser?._id) return;

    const fetchHistory = async () => {
      try {
        const res = await API.post("/messages/history", {
          sender: currentUser._id,
          receiver: selectedUser._id,
        });

        if (res.data.success) {
          setAllMessages(res.data.messages);
        }
      } catch (err) {
        console.log("Fetch messages error:", err);
      }
    };

    fetchHistory();
  }, [selectedUser]);

  //const sendMessage = async () => {
//     const sendMessage = async () => {
//   if (!selectedUser || !selectedUser._id) {
//     console.error("❌ selectedUser undefined hai");
//     return;
//   }
//     const data = {
//       sender: currentUser._id,
//       receiver: selectedUser._id,
//  text: message,
//   };

//     // if (!message.trim()) return;

   
//      if (!message.trim()) return;

//     // const res = await API.post("/messages/send", {
//     //   receiver: selectedUser._id,
//     //   text: message,
//     // });

//     try {
//       const res = await API.post("/messages/send", data);

//       if (res.data.success) {
//         setAllMessages((prev) => [...prev, res.data.message]);
//         socket.emit("sendMessage", data);
//         setMessage("");
//       }
//     } catch (error) {
//       console.log("Send Message Error:", error);
//     }
//   };
const sendMessage = async () => {
  if (!currentUser?._id) {
    console.error("❌ currentUser undefined hai");
    return;
  }

  if (!selectedUser?._id) {
    console.error("❌ selectedUser undefined hai");
    return;
  }

  if (!message.trim()) return;

  const data = {
    sender: currentUser._id,
    receiver: selectedUser._id,
    text: message,
  };

  try {
    const res = await API.post("/messages/send", data);

    if (res.data.success) {
      setAllMessages((prev) => [...prev, res.data.message]);
      socket.emit("sendMessage", data);
      setMessage("");
    }
  } catch (error) {
    console.log("Send Message Error:", error);
  }
};

  return (
//     <div className="chat-window">
//       <h3>Chat with {selectedUser?.name}</h3>

//       <div className="message-box">
//         {allMessages.map((msg, i) => (
//           <div
//             key={i}
//             className={msg.sender === currentUser._id ? "my-msg" : "their-msg"}
//           >
//             {msg.text}
//           </div>
//         ))}
//       </div>

//       <div className="send-box">
//         <input
//           type="text"
//           placeholder="Type a message..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />
//         <button onClick={sendMessage}>Send</button>
//       </div>
//     </div>
//   );
// };
//return (
  <div style={{
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(135deg, #0f0f23 0%, #1e1b4b 100%)',
    color: '#e0e7ff',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  }}>
    {/* Header - Selected User Info */}
    <div style={{
      padding: '20px 24px',
      background: 'rgba(30, 27, 75, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(167, 139, 250, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div style={{
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        backgroundImage: selectedUser?.profilePicture 
          ? `url(${selectedUser.profilePicture})` 
          : 'linear-gradient(135deg, #667eea, #764ba2)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        border: '4px solid rgba(167, 139, 250, 0.5)',
        position: 'relative',
        boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)'
      }}>
        {/* Online Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '4px',
          right: '4px',
          width: '18px',
          height: '18px',
          background: '#10b981',
          borderRadius: '50%',
          border: '4px solid #1e1b4b'
        }}></div>
      </div>

      <div>
        <h3 style={{
          fontSize: '20px',
          fontWeight: '700',
          margin: 0,
          color: '#e0e7ff'
        }}>
          {selectedUser?.name || selectedUser?.fullName || "Loading..."}
        </h3>
        <p style={{
          fontSize: '14px',
          color: '#94a3b8',
          margin: '4px 0 0'
        }}>
          Online
        </p>
      </div>
    </div>

    {/* Messages Area */}
    <div style={{
      flex: 1,
      overflowY: 'auto',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      {!selectedUser ? (
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          color: '#94a3b8',
          fontSize: '20px'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>Chat</div>
          <p>Select a friend to start chatting</p>
        </div>
      ) : allMessages.length === 0 ? (
        <div style={{
          textAlign: 'center',
          color: '#64748b',
          marginTop: '100px'
        }}>
          <p style={{ fontSize: '18px' }}>No messages yet</p>
          <p style={{ fontSize: '14px', marginTop: '8px' }}>Say hello!</p>
        </div>
      ) : (
        allMessages.map((msg, i) => {
          const isMine = msg.sender === currentUser?._id;
          return (
         <div
  key={i}
  style={{
    alignSelf: isMine ? 'flex-end' : 'flex-start',
    maxWidth: '70%',
    margin: '6px 0'
  }}
>
  <div style={{
    padding: '14px 20px',
    borderRadius: '24px',
    fontSize: '16px',
    lineHeight: '1.5',
    wordWrap: 'break-word',
    boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
    background: isMine
      ? 'linear-gradient(135deg, #667eea, #764ba2)'   // Tera message → gradient
      : '#2d3748',                                     // Dusre ka → solid dark gray (super clear)
    color: isMine ? 'white' : '#f1f5f9',               // Text → bilkul saaf dikhega
    border: isMine ? 'none' : '1px solid #475569'
  }}>
    {msg.text}
  </div>

  <p style={{
    fontSize: '11px',
    color: '#94a3b8',
    margin: '4px 10px 0',
    textAlign: isMine ? 'right' : 'left',
    opacity: 0.8
  }}>
    {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })}
  </p>
</div>
          );
        })
      )}
      <div style={{ height: '20px' }}></div>
    </div>

    {/* Input Area */}
    <div style={{
      padding: '20px 24px',
      background: 'rgba(15, 15, 35, 0.9)',
      backdropFilter: 'blur(12px)',
      borderTop: '1px solid rgba(167, 139, 250, 0.3)',
      boxShadow: '0 -10px 30px rgba(0,0,0,0.3)'
    }}>
      <div style={{
        display: 'flex',
        gap: '16px',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50px',
        padding: '12px 20px',
        border: '1px solid rgba(167, 139, 250, 0.4)',
        boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.2)'
      }}>
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#e0e7ff',
            fontSize: '16px'
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            border: 'none',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(102, 126, 234, 0.5)',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          Send
        </button>
      </div>
    </div>
  </div>
  );
};
export default ChatWindow;