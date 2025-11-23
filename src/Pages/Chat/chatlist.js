// import { useEffect, useState } from "react";
// import API from "../../Services/API";

// export default function ChatList({ currentUser, setSelectedUser }) {
//   const [connections, setConnections] = useState([]);

//   useEffect(() => {
//     getConnections();
//   }, []);

//   const getConnections = async () => {
//     const res = await API.get("/connections");
//     if (res.data.success) {
//       setConnections(res.data.connections);
//     }
//   };
// return (
//   <div className="chatNames">
//     {connections.map((c) => {
//       const sender = c?.sender;
//       const receiver = c?.receiver;

//       if (!sender || !receiver) return null; // error avoid

//       const user =
//         sender?._id === currentUser?._id ? receiver : sender;

//       return (
//         <div
//           className="userChat"
//           onClick={() => setSelectedUser(user)}
//           key={user?._id}
//         >
//           {user?.fullName}
//         </div>
//       );
//     })}
//   </div>
// );
// }
// import { useEffect, useState } from "react";
// import API from "../../Services/API";

// export default function ChatList({ currentUser, setSelectedUser }) {
//   const [connections, setConnections] = useState([]);

//   useEffect(() => {
//     const getConnections = async () => {
//       const res = await API.get("/connections");
//       if (res.data.success) {
//         setConnections(res.data.connections);
//       }
//     };
//     getConnections();
//   }, []);

//   return (
//     <div className="chatNames">
//       {connections.map((c) => {
//         const sender = c?.sender;
//         const receiver = c?.receiver;
//         if (!sender || !receiver) return null;

//         const user = sender?._id === currentUser?._id ? receiver : sender;

//         return (
//           <div
//             className="userChat"
//             key={user?._id}
//             onClick={() => setSelectedUser(user)}
//           >
//             {user?.fullName}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import API from "../../Services/API";

// export default function ChatList({ currentUser, setSelectedUser }) {
//   const [connections, setConnections] = useState([]);

//   useEffect(() => {
//     loadConnections();
//   }, []);

//   const loadConnections = async () => {
//     try {
//       const res = await API.get("/connections");
//       if (res.data.success) {
//         setConnections(res.data.connections);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className="chatNames">
//       <h3>Your Connections</h3>

//       {connections.map((c) => {
//         const user =
//           c.sender._id === currentUser._id ? c.receiver : c.sender;

//         return (
//           <div
//             key={user._id}
//             onClick={() => setSelectedUser(user)}
//             className="userChat"
//           >
//             {user.fullName}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import API from "../../Services/API";

// export default function ChatList({ currentUser, setSelectedUser }) {
//   const [connections, setConnections] = useState([]);

//   useEffect(() => {
//     getConnections();
//   }, []);

//   const getConnections = async () => {
//     const res = await API.get("/connections");
//     if (res.data.success && Array.isArray(res.data.connections)) {
//       setConnections(res.data.connections);
//     }
//   };

//   return (
//     <div className="chatNames">
//       {connections.map((user) => (
//         <div
//           className="userChat"
//           onClick={() => setSelectedUser(user)}
//           key={user._id}
//         >
//           {user.name || user.fullName}
//         </div>
//       ))}
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import API from "../../Services/API";

// export default function ChatList({ currentUser, setSelectedUser }) {
//   const [connections, setConnections] = useState([]);

//   useEffect(() => {
//     getConnections();
//   }, []);

//   const getConnections = async () => {
//     try {
//       const res = await API.get("/connections");
//       if (res.data.success && Array.isArray(res.data.connections)) {
//         setConnections(res.data.connections);
//       }
//     } catch (err) {
//       console.log("Error fetching connections:", err);
//     }
//   };

//   return (
//     <div className="chatNames">
//       {connections.map((user) => (
//         <div
//           className="userChat"
//           key={user._id}
//           onClick={() => setSelectedUser(user)}
//         >
//           {user.name}
//         </div>
//       ))}
//     </div>
//   );
// }
// src/Pages/Chat/ChatList.js
// import React, { useEffect, useState } from "react";
// import API from "../../Services/API";

// export default function ChatList({ currentUser, setSelectedUser }) {
//   const [connections, setConnections] = useState([]);

//   useEffect(() => {
//     async function load() {
//       try {
//         const res = await API.get("/connections"); // adjust base and endpoint if needed
//         if (res.data.success && Array.isArray(res.data.connections)) {
//           setConnections(res.data.connections);
//         } else if (res.data.connections) {
//           setConnections(res.data.connections);
//         } else {
//           // fallback: if API returns users directly
//           setConnections(res.data || []);
//         }
//       } catch (err) {
//         console.error("Error fetching connections:", err);
//       }
//     }
//     load();
//   }, []);

//   return (
//     <div>
//       <h3 style={{ padding: "8px" }}>Connections</h3>
//       {connections.length === 0 && <p style={{ padding: "8px" }}>No connections</p>}
//       {connections.map((user) => (
//         <div
//           key={user._id}
//           className="userChat"
//           style={{ padding: "8px", cursor: "pointer", borderBottom: "1px solid #eee" }}
//           onClick={() => setSelectedUser(user)}
//         >
//           {user.name || user.fullName || user.username}
//         </div>
//       ))}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../Services/API";

export default function ChatList({ setSelectedUser }) {
  const [connections, setConnections] = useState([]);

  useEffect(() => {
    loadConnections();
  }, []);

  const loadConnections = async () => {
    try {
      const res = await API.get("/connections");
      if (res.data.success) {
        setConnections(res.data.connections || []);
      }
    } catch (err) {
      console.log("Error fetching connections:", err);
    }
  };

  return (
//     <div className="chatNames">
//       {connections.length === 0 ? (
//         <p>No connections found</p>
//       ) : (
//         connections.map((user) => (
//           <div
//             className="userChat"
//             key={user._id}
//             onClick={() => {
//               console.log("Selected User:", user);
//               setSelectedUser(user);
//             }}
//           >
//             {user.name}
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

<div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #1e1b4b 0%, #0f0f23 100%)',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{
        padding: '24px 20px 16px',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <h2 style={{
          fontSize: '24px',
          fontWeight: '800',
          color: '#e0e7ff',
          textAlign: 'center'
        }}>
          Your Chats
        </h2>
        <p style={{
          textAlign: 'center',
          color: '#94a3b8',
          fontSize: '14px',
          marginTop: '4px'
        }}>
          {connections.length} {connections.length === 1 ? 'connection' : 'connections'}
        </p>
      </div>

      {/* Chat List */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '12px 0'
      }}>
        {connections.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#64748b'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>Empty chat</div>
            <p style={{ fontSize: '18px' }}>No connections yet</p>
            <p style={{ fontSize: '14px', marginTop: '8px', color: '#94a3b8' }}>
              Connect with classmates to start chatting!
            </p>
          </div>
        ) : (
          connections.map((user) => (
            <div
              key={user._id}
              onClick={() => {
                console.log("Selected User:", user);
                setSelectedUser(user);
              }}
              style={{
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(167, 139, 250, 0.15)';
                e.currentTarget.style.transform = 'translateX(8px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              {/* Profile Pic */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundImage: user.profilePicture ? `url(${user.profilePicture})` : 'linear-gradient(135deg, #667eea, #764ba2)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                border: '3px solid rgba(167, 139, 250, 0.4)',
                boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
                flexShrink: 0,
                position: 'relative'
              }}>
                {!user.profilePicture && (
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: 'white'
                  }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                {/* Online Indicator */}
                <div style={{
                  position: 'absolute',
                  bottom: '4px',
                  right: '4px',
                  width: '16px',
                  height: '16px',
                  background: '#10b981',
                  borderRadius: '50%',
                  border: '3px solid #1e1b4b'
                }}></div>
              </div>

              {/* Name & Status */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 style={{
                  fontSize: '17px',
                  fontWeight: '700',
                  color: '#e0e7ff',
                  margin: 0,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {user.name || user.fullName || "Unknown User"}
                </h4>
                <p style={{
                  fontSize: '13px',
                  color: '#94a3b8',
                  margin: '4px 0 0',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  Tap to start chatting
                </p>
              </div>

              {/* Time / Unread */}
              <div style={{
                textAlign: 'right'
              }}>
                <span style={{
                  fontSize: '12px',
                  color: '#64748b'
                }}>
                  2h ago
                </span>
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: '#a78bfa',
                  color: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  marginTop: '6px'
                }}>
                  3
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Gradient */}
      <div style={{
        height: '80px',
        background: 'linear-gradient(to top, rgba(15, 15, 35, 1), transparent)'
      }}></div>
    </div>
  );
}