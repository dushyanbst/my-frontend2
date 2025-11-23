// import React, { useEffect, useState } from 'react'
// import { IoIosArrowRoundBack, IoMdTrash } from "react-icons/io";
// import './TextFeed.css'
// import API from '../../Services/API';
// import moment from 'moment';
// import DefaultProfile from '../../assets/images/default_profile.jpg'
// import { BiLike, BiReply } from 'react-icons/bi';
// import { Link, useNavigate } from 'react-router-dom';
// import { IoHandRightOutline } from "react-icons/io5"

// const TextFeed = () => {
//     const [posts, setPosts] = useState([]);
//     const [userCache, setUserCache] = useState({});
//     const fetchPostData = async () => {
//         try {
//             const response = await API.get("/post/get-all-posts");
//             const postData = response.data.posts;
//             const updatedPosts = await Promise.all(
//                 postData.map(async (post) => {
//                     if (!userCache[post.createdBy]) {
//                         const userResponse = await API.post("/auth/current-user-post", {
//                             userId: post.createdBy,
//                         });
//                         const userData = userResponse.data.user;
//                         setUserCache((prev) => ({ ...prev, [post.createdBy]: userData }));
//                         return { ...post, user: userData };
//                     }
//                     return { ...post, user: userCache[post.createdBy] };
//                 })
//             );
//             setPosts(updatedPosts);
//         } catch (error) {
//             console.log("error: " + error);
//         }
//     };
//     const navigate = useNavigate();
//     const handleProfile = (userId) => {
//         navigate(`/${userId}`)
//     }

//     useEffect(() => {
//         fetchPostData()
//     }, [])
//     return (
//         <>
//             <div className="l-container">
//                 <Link to={'/feed'}><button className="l-back">
//                     <IoIosArrowRoundBack className='icon' />back
//                 </button></Link>
//                 <div className="l-feed-container">
//                     {
//                         posts
//                             .filter((post) => post.content)
//                             .map((post) => (
//                                 <div className="l-post-container" key={post._id} >
//                                     <div className="l-post-header" onClick={() => { handleProfile(post.user._id) }}>
//                                         <div className="l-pic"
//                                             style={post.user.profilePicture ? { backgroundImage: `url(${post.user.profilePicture})` } : { backgroundImage: `url(${DefaultProfile})` }}
//                                         ></div>
//                                         <div className="l-des">
//                                             <p style={{ fontSize: '15px', fontWeight: 'bold' }}>{post.user.name}</p>
//                                             <p style={{ fontSize: '10px', color: 'gray' }}>{moment(post.createdAt).fromNow()}</p>
//                                         </div>
//                                     </div>
//                                     <div className="l-post-body">
//                                         {post.content}
//                                     </div>
//                                     <div className="l-post-footer">
//                                         <div className="l-icon">
//                                             <IoHandRightOutline className='l-action' />
//                                         </div>
//                                         <div className="l-icon">
//                                             <BiReply className='l-action' />
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))
//                     }
//                 </div>
//             </div>
//         </>
//     )
// }

// export default TextFeed
import React, { useEffect, useState } from 'react';
import { IoIosArrowRoundBack } from "react-icons/io";
import { BiLike, BiMessageRounded } from "react-icons/bi";
import { Link, useNavigate } from 'react-router-dom';
import API from '../../Services/API';
import moment from 'moment';
import DefaultProfile from '../../assets/images/default_profile.jpg';

const TextFeed = () => {
  const [posts, setPosts] = useState([]);
  const [userCache, setUserCache] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchPostData = async () => {
    try {
      const response = await API.get("/post/get-all-posts");
      const postData = response.data.posts || [];

      const updatedPosts = await Promise.all(
        postData.map(async (post) => {
          if (!userCache[post.createdBy]) {
            const userRes = await API.post("/auth/current-user-post", { userId: post.createdBy });
            const userData = userRes.data.user;
            setUserCache(prev => ({ ...prev, [post.createdBy]: userData }));
            return { ...post, user: userData };
          }
          return { ...post, user: userCache[post.createdBy] };
        })
      );

      setPosts(updatedPosts.filter(p => p.content && p.content.trim()));
    } catch (error) {
      console.log("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPostData();
  }, []);

  const handleProfile = (userId) => {
    navigate(`/${userId}`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1e1b4b 100%)',
      color: '#e0e7ff',
      fontFamily: "'Segoe UI', sans-serif",
      padding: '20px 0'
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>

        {/* Floating Back Button */}
        <Link to="/feed">
          <div style={{
            position: 'fixed',
            top: '20px',
            left: '20px',
            width: '50px',
            height: '50px',
            background: 'rgba(167,139,250,0.2)',
            backdropFilter: 'blur(12px)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(167,139,250,0.3)',
            border: '1px solid rgba(167,139,250,0.3)',
            zIndex: 100,
            transition: 'all 0.3s'
          }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <IoIosArrowRoundBack size={28} color="#a78bfa" />
          </div>
        </Link>

        {/* Header */}
        <div style={{ textAlign: 'center', margin: '40px 0 50px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: '800',
            background: 'linear-gradient(to right, #c4b5fd, #a78bfa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0'
          }}>
            Thoughts Feed
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '18px', marginTop: '10px' }}>
            Read what your peers are thinking
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div style={{ spaceY: '24px' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                background: 'rgba(30, 27, 75, 0.6)',
                backdropFilter: 'blur(16px)',
                borderRadius: '24px',
                padding: '24px',
                border: '1px solid rgba(167,139,250,0.2)',
                animation: 'pulse 1.5s infinite'
              }}>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#334155' }}></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ height: '16px', width: '60%', background: '#334155', borderRadius: '8px', marginBottom: '8px' }}></div>
                    <div style={{ height: '12px', width: '40%', background: '#1e293b', borderRadius: '8px' }}></div>
                  </div>
                </div>
                <div style={{ height: '80px', background: '#1e293b', borderRadius: '12px' }}></div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && posts.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '100px 20px',
            background: 'rgba(30, 27, 75, 0.4)',
            borderRadius: '32px',
            backdropFilter: 'blur(16px)',
            border: '1px dashed rgba(167,139,250,0.3)'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              margin: '0 auto 30px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <BiMessageRounded size={60} color="white" />
            </div>
            <h2 style={{ fontSize: '28px', color: '#a78bfa', margin: '0 0 16px' }}>
              No Thoughts Yet
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '18px' }}>
              Be the first one to share your thoughts!
            </p>
          </div>
        )}

        {/* Posts */}
        {!loading && posts.map((post) => (
          <div
            key={post._id}
            style={{
              background: 'rgba(30, 27, 75, 0.7)',
              backdropFilter: 'blur(20px)',
              borderRadius: '28px',
              padding: '28px',
              marginBottom: '28px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
              border: '1px solid rgba(167,139,250,0.25)',
              transition: 'all 0.4s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            {/* Header */}
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}
              onClick={() => handleProfile(post.user._id)}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundImage: post.user.profilePicture ? `url(${post.user.profilePicture})` : `url(${DefaultProfile})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                border: '4px solid rgba(167,139,250,0.4)',
                boxShadow: '0 10px 25px rgba(102,126,234,0.4)'
              }}></div>
              <div>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  margin: '0',
                  background: 'linear-gradient(to right, #e0e7ff, #c4b5fd)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  {post.user.name}
                </h3>
                <p style={{ fontSize: '14px', color: '#94a3b8', margin: '4px 0 0' }}>
                  {moment(post.createdAt).fromNow()} • {post.user.branch}
                </p>
              </div>
            </div>

            {/* Content */}
            <div style={{
              fontSize: '18px',
              lineHeight: '1.7',
              color: '#e0e7ff',
              padding: '20px 0',
              borderTop: '1px solid rgba(167,139,250,0.2)',
              borderBottom: '1px solid rgba(167,139,250,0.2)',
              margin: '20px 0'
            }}>
              {post.content}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '32px', paddingTop: '8px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#94a3b8',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#a78bfa'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
              >
                <BiLike size={24} />
                <span style={{ fontWeight: '600' }}>Like</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#94a3b8',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#a78bfa'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
              >
                <BiMessageRounded size={24} />
                <span style={{ fontWeight: '600' }}>Reply</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pulse Animation */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default TextFeed;