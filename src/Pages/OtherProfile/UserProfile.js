// import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom';
// import API from './../../Services/API';
// import defaultProfile from '../../assets/images/default_profile.jpg'
// import './UserProfile.css'
// import { BsThreeDotsVertical } from "react-icons/bs";
// import { MdLogout } from "react-icons/md";
// import { FiMoreHorizontal, FiGrid, FiList, FiX } from "react-icons/fi";
// import ImagePost from './../Profile/ImagePost';
// import TextPost from './../Profile/TextPost';
// import { toast } from 'react-toastify';
// import Loading from './../../Components/Loading';

// const UserProfile = () => {
//     const [user, setUser] = useState(null)
//     const [posts, setPost] = useState(null)
//     const [connected, setConnected] = useState(false)
//     const [dotClick, setDotClick] = useState(false)
//     const [activeTab, setActiveTab] = useState("gallery");

//     // -------------------------------------------fetching user data--------------------------------
//     const { userId } = useParams();
//     const fetchUserData = async () => {
//         const response = await API.post('/auth/current-user-post', { userId })
//         // console.log(response);
//         setUser(response.data.user);
//     }

//     // -------------------------------------------fetching post data--------------------------------
//     const fetchPostData = async () => {
//         const response = await API.get(`/post/users/${userId}/posts`)
//         // console.log(response);
//         setPost(response.data.posts);
//     }

//     // -------------------------------------------handle Log Out----------------------------------
//     const handleLogout = (e) => {
//         e.stopPropagation();
//         localStorage.removeItem('token');
//         window.location.reload();
//     }

//     // --------------------------------------------Connect----------------------------------------
//     const sendConnectionRequest = async () => {
//         const response = await API.post('/connections/request', { receiverId: userId })
//         console.log(response);
//         if (response.data.success === true) {
//             toast.success(response.data.message);
//         }
//         if (response.data.success === false)
//             toast.error(response.data.message);
//     }
//     //----------------------------------------------GET User-------------------------------------
//     const getCurrentUser = async () => {
//         const response = await API.get('/auth/current-user');
//         if (response.data.user.connections.includes(userId)) {
//             setConnected(true);
//         }
//     }


//     useEffect(() => {
//         fetchUserData();
//         fetchPostData();
//         getCurrentUser()
//     }, [])


//     if (!user) {
//         return <Loading />
//     }
//     if (!posts) {
//         <h4>No Posts...</h4>
//     }
   
//     return (
//   <div style={{
//     minHeight: '100vh',
//     background: 'linear-gradient(135deg, #0f0f23 0%, #1e1b4b 100%)',
//     color: '#e0e7ff',
//     fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//     padding: '20px 0'
//   }}>
//     <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>

//       {/* Three Dot Menu */}
//       <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 100 }}>
//         <BsThreeDotsVertical
//           size={28}
//           style={{ cursor: 'pointer', color: '#a78bfa' }}
//           onClick={(e) => {
//             e.stopPropagation();
//             setDotClick(prev => !prev);
//           }}
//         />
//         {dotClick && (
//           <div style={{
//             position: 'absolute',
//             top: '40px',
//             right: 0,
//             background: 'rgba(30, 27, 75, 0.95)',
//             backdropFilter: 'blur(12px)',
//             borderRadius: '16px',
//             padding: '12px 0',
//             minWidth: '180px',
//             boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
//             border: '1px solid rgba(167,139,250,0.3)',
//             animation: 'fadeIn 0.3s ease'
//           }}>
//             <div
//               onClick={handleLogout}
//               style={{
//                 padding: '14px 20px',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '12px',
//                 cursor: 'pointer',
//                 color: '#fca5a5',
//                 transition: 'all 0.3s'
//               }}
//               onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(248,113,113,0.2)'}
//               onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
//             >
//               <MdLogout size={20} />
//               <span style={{ fontWeight: '600' }}>Logout</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Profile Header */}
//       <div style={{
//         background: 'rgba(30, 27, 75, 0.6)',
//         backdropFilter: 'blur(16px)',
//         borderRadius: '32px',
//         padding: '40px 30px',
//         marginBottom: '30px',
//         boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
//         border: '1px solid rgba(167,139,250,0.2)',
//         position: 'relative',
//         overflow: 'hidden'
//       }}>
//         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
//           {/* Profile Picture */}
//           <div style={{
//             width: '180px',
//             height: '180px',
//             borderRadius: '50%',
//             backgroundImage: user.profilePicture ? `url(${user.profilePicture})` : `url(${defaultProfile})`,
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//             border: '6px solid rgba(167,139,250,0.4)',
//             boxShadow: '0 20px 40px rgba(102,126,234,0.5)',
//             position: 'relative'
//           }}>
//             <div style={{
//               position: 'absolute',
//               bottom: '12px',
//               right: '12px',
//               width: '36px',
//               height: '36px',
//               background: connected ? '#10b981' : '#64748b',
//               borderRadius: '50%',
//               border: '4px solid #1e1b4b',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: '14px',
//               fontWeight: 'bold',
//               color: 'white'
//             }}>
//               {connected ? '✓' : '?'}
//             </div>
//           </div>

//           {/* User Info */}
//           <div style={{ textAlign: 'center' }}>
//             <h1 style={{
//               fontSize: '36px',
//               fontWeight: '800',
//               margin: '0 0 8px',
//               background: 'linear-gradient(to right, #c4b5fd, #a78bfa)',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent'
//             }}>
//               {user.name}
//             </h1>
//             <p style={{ fontSize: '20px', color: '#94a3b8', margin: '8px 0' }}>
//               {user.branch || 'Student'} • {user.semester || ''}
//             </p>
//             <p style={{ color: '#cbd5e1', margin: '6px 0' }}>{user.enrollmentNumber}</p>
//             <p style={{ color: '#94a3b8', fontSize: '15px' }}>{user.email}</p>
//             <p style={{
//               fontSize: '24px',
//               fontWeight: '700',
//               color: '#a78bfa',
//               margin: '16px 0',
//               cursor: 'pointer'
//             }}>
//               {user.connections?.length || 0} Connections 
//             </p>
//           </div>

//           {/* Bio */}
//           {user.bio && (
//             <p style={{
//               maxWidth: '600px',
//               fontSize: '17px',
//               lineHeight: '1.6',
//               color: '#cbd5e1',
//               background: 'rgba(167,139,250,0.1)',
//               padding: '16px 24px',
//               borderRadius: '20px',
//               border: '1px dashed rgba(167,139,250,0.3)'
//             }}>
//               "{user.bio}"
//             </p>
//           )}

//           {/* Connect Button */}
//           <button
//             onClick={() => connected ? setConnected(false) : sendConnectionRequest()}
//             style={{
//               padding: '14px 48px',
//               borderRadius: '50px',
//               border: 'none',
//               fontSize: '18px',
//               fontWeight: '700',
//               cursor: 'pointer',
//               background: connected 
//                 ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
//                 : 'linear-gradient(135deg, #667eea, #764ba2)',
//               color: 'white',
//               boxShadow: '0 10px 30px rgba(102,126,234,0.5)',
//               transition: 'all 0.4s'
//             }}
//             onMouseEnter={(e) => e.target.style.transform = 'translateY(-4px)'}
//             onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
//           >
//             {connected ? 'Disconnect' : 'Connect'}
//           </button>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div style={{
//         background: 'rgba(30, 27, 75, 0.6)',
//         backdropFilter: 'blur(16px)',
//         borderRadius: '24px',
//         padding: '20px',
//         marginBottom: '20px',
//         boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
//         border: '1px solid rgba(167,139,250,0.2)'
//       }}>
//         <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginBottom: '20px' }}>
//           <button
//             onClick={() => setActiveTab('gallery')}
//             style={{
//               padding: '14px 40px',
//               borderRadius: '50px',
//               border: 'none',
//               fontSize: '18px',
//               fontWeight: '700',
//               background: activeTab === 'gallery' 
//                 ? 'linear-gradient(135deg, #667eea, #764ba2)' 
//                 : 'transparent',
//               color: 'white',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px',
//               boxShadow: activeTab === 'gallery' ? '0 10px 25px rgba(102,126,234,0.4)' : 'none',
//               transition: 'all 0.3s'
//             }}
//           >
//             Gallery  <FiGrid size={22} />
//           </button>

//           <button
//             onClick={() => setActiveTab('text')}
//             style={{
//               padding: '14px 40px',
//               borderRadius: '50px',
//               border: 'none',
//               fontSize: '18px',
//               fontWeight: '700',
//               background: activeTab === 'text' 
//                 ? 'linear-gradient(135deg, #667eea, #764ba2)' 
//                 : 'transparent',
//               color: 'white',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px',
//               boxShadow: activeTab === 'text' ? '0 10px 25px rgba(102,126,234,0.4)' : 'none',
//               transition: 'all 0.3s'
//             }}
//           >
//             Text Posts <FiList size={22} />
//           </button>
//         </div>

//         {/* Posts Container */}
//         <div style={{
//           minHeight: '400px',
//           background: 'rgba(15, 15, 35, 0.4)',
//           borderRadius: '20px',
//           padding: '20px',
//           backdropFilter: 'blur(8px)'
//         }}>
//           {posts && posts.length > 0 ? (
//             activeTab === 'gallery' ? (
//               <ImagePost posts={posts} user={user} />
//             ) : (
//               <TextPost posts={posts} user={user} />
//             )
//           ) : (
//             <div style={{
//               textAlign: 'center',
//               padding: '80px 20px',
//               color: '#64748b',
//               fontSize: '20px'
//             }}>
//               <p>No posts yet</p>
//               <p style={{ fontSize: '16px', marginTop: '10px' }}>This user hasn't shared anything</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   </div>
// );
// }

// export default UserProfile

//  // return (
//     //     <>
//     //         <div className="profileContainer" onClick={() => setDotClick(false)}>
//     //             <BsThreeDotsVertical className='threedot' onClick={(e) => {
//     //                 e.stopPropagation();
//     //                 setDotClick((prev) => !prev);
//     //             }} />
//     //             {dotClick && (
//     //                 <div
//     //                     className="logout"
//     //                     onClick={handleLogout}
//     //                 >
//     //                     <MdLogout /> Logout
//     //                 </div>
//     //             )}
//     //             <div className="profileDetails">
//     //                 <div className="section-one">
//     //                     <div className="user-profile-image" style={user.profilePicture ? { backgroundImage: `url(${user.profilePicture})` } : { backgroundImage: `url(${defaultProfile})` }}></div>
//     //                 </div>
//     //                 <div className="section-two">
//     //                     <p style={{ fontSize: '30px', fontWeight: '700' }}>{user.name}</p>
//     //                     <p style={{ fontSize: '18px' }}>{user.branch}</p>
//     //                     <p>{user.enrollmentNumber}</p>
//     //                     <p>{user.email}</p>
//     //                     <p style={{ fontWeight: '700', color: '#00ffb3', cursor: 'pointer' }}>{user.connections.length} Connections</p>
//     //                 </div>
//     //             </div>
//     //             <div className="bio-connect">
//     //                 <p>{user.bio}</p>
//     //                 {
//     //                     connected ? (
//     //                         <button onClick={() => setConnected(false)}>Disconnect</button>
//     //                     ) : (
//     //                         <button onClick={() => sendConnectionRequest()}>Connect</button>
//     //                     )
//     //                 }
//     //             </div>
//     //             <div className="posts">
//     //                 <div className="post-type-buttons">
//     //                     <button
//     //                         onClick={() => setActiveTab('gallery')}
//     //                         style={activeTab === 'gallery' ? { borderBottom: '2px solid #2b3467', background: 'linear-gradient(0deg, rgba(128, 128, 128, 0.150), transparent)' } : {}}
//     //                     >
//     //                         Gallery <FiGrid />
//     //                     </button>
//     //                     <button
//     //                         onClick={() => setActiveTab('text')}
//     //                         style={activeTab === 'text' ? { borderBottom: '2px solid #2b3467', background: 'linear-gradient(0deg, rgba(128, 128, 128, 0.150), transparent)' } : {}}
//     //                     >
//     //                         Text <FiList />
//     //                     </button>
//     //                 </div>
//     //                 <div className="posts-container">
//     //                     {
//     //                         activeTab === 'gallery' ? (<ImagePost posts={posts} user={user} />) : (<TextPost posts={posts} user={user} />)
//     //                     }
//     //                 </div>

//     //             </div>
//     //         </div>
//     //     </>
//     // )
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import API from './../../Services/API';
import defaultProfile from '../../assets/images/default_profile.jpg'
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdLogout } from "react-icons/md";
import { FiGrid, FiList } from "react-icons/fi";
import ImagePost from './../Profile/ImagePost';
import TextPost from './../Profile/TextPost';
import { toast } from 'react-toastify';
import Loading from './../../Components/Loading';

const UserProfile = () => {
    const [user, setUser] = useState(null)
    const [posts, setPost] = useState([]) // ← YEH CHANGE KIYA (null se [])
    const [connected, setConnected] = useState(false)
    const [dotClick, setDotClick] = useState(false)
    const [activeTab, setActiveTab] = useState("gallery");

    const { userId } = useParams();

    const fetchUserData = async () => {
        try {
            const response = await API.post('/auth/current-user-post', { userId })
            setUser(response.data.user);
        } catch (err) {
            console.error("Error fetching user:", err);
        }
    }

    const fetchPostData = async () => {
        try {
            const response = await API.get(`/post/users/${userId}/posts`)
            setPost(response.data.posts || []); // ← Safe fallback
        } catch (err) {
            console.error("Error fetching posts:", err);
            setPost([]);
        }
    }

    const handleLogout = (e) => {
        e.stopPropagation();
        localStorage.removeItem('token');
        window.location.reload();
    }

    const sendConnectionRequest = async () => {
        try {
            const response = await API.post('/connections/request', { receiverId: userId })
            if (response.data.success) {
                toast.success(response.data.message);
                setConnected(true); // Optional: auto mark as connected
            } else {
                toast.error(response.data.message);
            }
        } catch (err) {
            toast.error("Connection request failed");
        }
    }

    const getCurrentUser = async () => {
        try {
            const response = await API.get('/auth/current-user');
            if (response.data.user.connections.includes(userId)) {
                setConnected(true);
            }
        } catch (err) {
            console.error("Error checking connection:", err);
        }
    }

    useEffect(() => {
        fetchUserData();
        fetchPostData();
        getCurrentUser();
    }, [userId]);

    if (!user) {
        return <Loading />
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0f0f23 0%, #1e1b4b 100%)',
            color: '#e0e7ff',
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            padding: '20px 0'
        }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>

                {/* Three Dot Menu */}
                <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 100 }}>
                    <BsThreeDotsVertical
                        size={28}
                        style={{ cursor: 'pointer', color: '#a78bfa' }}
                        onClick={(e) => {
                            e.stopPropagation();
                            setDotClick(prev => !prev);
                        }}
                    />
                    {dotClick && (
                        <div style={{
                            position: 'absolute',
                            top: '40px',
                            right: 0,
                            background: 'rgba(30, 27, 75, 0.95)',
                            backdropFilter: 'blur(12px)',
                            borderRadius: '16px',
                            padding: '12px 0',
                            minWidth: '180px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                            border: '1px solid rgba(167,139,250,0.3)',
                        }}>
                            <div
                                onClick={handleLogout}
                                style={{
                                    padding: '14px 20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    cursor: 'pointer',
                                    color: '#fca5a5',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(248,113,113,0.2)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                                <MdLogout size={20} />
                                <span style={{ fontWeight: '600' }}>Logout</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Header */}
                <div style={{
                    background: 'rgba(30, 27, 75, 0.6)',
                    backdropFilter: 'blur(16px)',
                    borderRadius: '32px',
                    padding: '40px 30px',
                    marginBottom: '30px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
                    border: '1px solid rgba(167,139,250,0.2)',
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
                        <div style={{
                            width: '180px',
                            height: '180px',
                            borderRadius: '50%',
                            backgroundImage: user.profilePicture ? `url(${user.profilePicture})` : `url(${defaultProfile})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            border: '6px solid rgba(167,139,250,0.4)',
                            boxShadow: '0 20px 40px rgba(102,126,234,0.5)',
                            position: 'relative'
                        }}>
                            <div style={{
                                position: 'absolute',
                                bottom: '12px',
                                right: '12px',
                                width: '36px',
                                height: '36px',
                                background: connected ? '#10b981' : '#64748b',
                                borderRadius: '50%',
                                border: '4px solid #1e1b4b',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                color: 'white'
                            }}>
                                {connected ? '✓' : '?'}
                            </div>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <h1 style={{
                                fontSize: '36px',
                                fontWeight: '800',
                                margin: '0 0 8px',
                                background: 'linear-gradient(to right, #c4b5fd, #a78bfa)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}>
                                {user.name}
                            </h1>
                            <p style={{ fontSize: '20px', color: '#94a3b8', margin: '8px 0' }}>
                                {user.branch || 'Student'} • {user.semester || ''}
                            </p>
                            <p style={{ color: '#cbd5e1' }}>{user.enrollmentNumber}</p>
                            <p style={{ color: '#94a3b8', fontSize: '15px' }}>{user.email}</p>
                            <p style={{
                                fontSize: '24px',
                                fontWeight: '700',
                                color: '#a78bfa',
                                margin: '16px 0'
                            }}>
                                {user.connections?.length || 0} Connections
                            </p>
                        </div>

                        {user.bio && (
                            <p style={{
                                maxWidth: '600px',
                                fontSize: '17px',
                                lineHeight: '1.6',
                                color: '#cbd5e1',
                                background: 'rgba(167,139,250,0.1)',
                                padding: '16px 24px',
                                borderRadius: '20px',
                                border: '1px dashed rgba(167,139,250,0.3)'
                            }}>
                                "{user.bio}"
                            </p>
                        )}

                        <button
                            onClick={() => connected ? setConnected(false) : sendConnectionRequest()}
                            style={{
                                padding: '14px 48px',
                                borderRadius: '50px',
                                border: 'none',
                                fontSize: '18px',
                                fontWeight: '700',
                                cursor: 'pointer',
                                background: connected
                                    ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                                    : 'linear-gradient(135deg, #667eea, #764ba2)',
                                color: 'white',
                                boxShadow: '0 10px 30px rgba(102,126,234,0.5)',
                                transition: 'all 0.4s'
                            }}
                        >
                            {connected ? 'Disconnect' : 'Connect'}
                        </button>
                    </div>
                </div>

                {/* Tabs + Posts */}
                <div style={{
                    background: 'rgba(30, 27, 75, 0.6)',
                    backdropFilter: 'blur(16px)',
                    borderRadius: '24px',
                    padding: '20px',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
                    border: '1px solid rgba(167,139,250,0.2)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginBottom: '20px' }}>
                        <button
                            onClick={() => setActiveTab('gallery')}
                            style={{
                                padding: '14px 40px',
                                borderRadius: '50px',
                                border: 'none',
                                fontSize: '18px',
                                fontWeight: '700',
                                background: activeTab === 'gallery' ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'transparent',
                                color: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                boxShadow: activeTab === 'gallery' ? '0 10px 25px rgba(102,126,234,0.4)' : 'none',
                            }}
                        >
                            Gallery <FiGrid size={22} />
                        </button>
                        <button
                            onClick={() => setActiveTab('text')}
                            style={{
                                padding: '14px 40px',
                                borderRadius: '50px',
                                border: 'none',
                                fontSize: '18px',
                                fontWeight: '700',
                                background: activeTab === 'text' ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'transparent',
                                color: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                boxShadow: activeTab === 'text' ? '0 10px 25px rgba(102,126,234,0.4)' : 'none',
                            }}
                        >
                            Text Posts <FiList size={22} />
                        </button>
                    </div>

                    <div style={{
                        minHeight: '400px',
                        background: 'rgba(15, 15, 35, 0.4)',
                        borderRadius: '20px',
                        padding: '20px',
                        backdropFilter: 'blur(8px)'
                    }}>
                        {posts.length > 0 ? (
                            activeTab === 'gallery' ? (
                                <ImagePost posts={posts} user={user} />
                            ) : (
                                <TextPost posts={posts} user={user} />
                            )
                        ) : (
                            <div style={{
                                textAlign: 'center',
                                padding: '100px 20px',
                                color: '#64748b',
                                fontSize: '20px'
                            }}>
                                <p>No posts yet HEllo</p>
                                <p style={{ fontSize: '16px', marginTop: '10px' }}>This user hasn't shared anything</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserProfile