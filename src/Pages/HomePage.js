import React, { useEffect, useState } from "react";
import "../styles/Home.css";
import logo from "../assets/images/graduation-cap.png";
import message from "../assets/images/message.png";
import notification from "../assets/images/notification.png";
import home from "../assets/images/home.png";
import book from "../assets/images/book-pages.png";
import speaker from "../assets/images/speaker.png";
import live from "../assets/images/live-stream.png";
import link from "../assets/images/link.png";
import user from "../assets/images/profile.png";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentUser } from "../redux/features/login/authAction";
import Loading from "./../Components/Loading";
import SearchBar from "../Components/SearchBar";
import SearchResultList from "./../Components/searchResultList";
import API from "../Services/API";
import moment from 'moment';
import { BiLike, BiMessageRounded } from "react-icons/bi";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [userCache, setUserCache] = useState({});
  const { data } = useSelector((state) => state.auth);
  const [result, setResult] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate()
  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);
  const fetchPostData = async () => {
    try {
      const response = await API.get("/post/get-all-posts");
      const postData = response.data.posts;
      const updatedPosts = await Promise.all(
        postData.map(async (post) => {
          if (!userCache[post.createdBy]) {
            const userResponse = await API.post("/auth/current-user-post", {
              userId: post.createdBy,
            });
            const userData = userResponse.data.user;
            setUserCache((prev) => ({ ...prev, [post.createdBy]: userData }));
            return { ...post, user: userData };
          }
          return { ...post, user: userCache[post.createdBy] };
        })
      );
      setPosts(updatedPosts);
    } catch (error) {
      console.log("error: " + error);
    }
  };

  useEffect(() => {
    fetchPostData();
  }, []);

  const likePost = async (postId) => {
    try {
      const response = await API.patch(`/post/${postId}/like`, { userId: data.user._id });

      if (response.data.success) {
        // Check if the user has already liked the post
        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post._id === postId
              ? {
                ...post,
                likes: post.likes.includes(data.user._id)
                  ? post.likes.filter((like) => like !== data.user._id) // Remove user ID if already liked
                  : [...post.likes, data.user._id], // Add user ID if not already liked
              }
              : post
          )
        );
      }
    } catch (error) {
      console.error("Error liking the post:", error);
    }
  };



  const profileClick = (userID) => {
    navigate(`/${userID}`)
  }
  if (!data || !data.user) {
    return <Loading />;
  }

  return (
//     <>
//       <div className="container-fluid h-container">
//         <div className="h-navbar">
//           <div className="h-logo">
//             <img src={logo} alt="logo-image" />
//             <h5>CAMPUS LINK</h5>
//           </div>
//           <div className="h-search-bar">
//             <SearchBar setResult={setResult} />
//             <SearchResultList result={result} user={data.user._id} />
//           </div>
//           <div className="h-other-icons">
//             <div className="h-other-img">
//               <img alt="notification" src={notification} />
//             </div>
//             <Link className="h-other-img" to={`/${data.user._id}/chat`}>
//               <div className="h-other-img">
//                 <img alt="message" src={message} />
//               </div>
//             </Link>
//             <Link
//               to={`/profile/${data.user._id}`}
//               className="h-other-img"
//               style={{ border: "2px solid #fff" }}
//             >
//               <div
//                 className="h-other-img-profile"
//                 style={{ backgroundImage: `url(${data.user.profilePicture})` }}
//               ></div>
//             </Link>
//           </div>
//         </div>
//         <div className="main-content">
//           <div className="h-sidebar">
//             <div className="h-menu">
//               <img alt="menu-img" src={home} />
//               <h3>Home</h3>
//             </div>
//             <Link to={`/profile/${data.user._id}`} className="h-menu">
//               <img alt="menu-img" src={user} />
//               <h3>Profile</h3>
//             </Link>
//             <Link to={"/notes/courses"}>
//               <div className="h-menu">
//                 <img alt="menu-img" src={book} />
//                 <h3>Notes</h3>
//               </div>
//             </Link>
//             <Link to={"/user/connections"}>
//               <div className="h-menu">
//                 <img alt="menu-img" src={link} />
//                 <h3>Connect</h3>
//               </div>
//             </Link>
//             <div className="h-menu">
//               <img alt="menu-img" src={speaker} />
//               <h3>Events & Announcement</h3>
//             </div>
//             <Link to={'/user/live-feed'}>
//               <div className="h-menu">
//                 <img alt="menu-img" src={live} />
//                 <h3>Live Feed</h3>
//               </div>
//             </Link>
//           </div>
//           <div className="user-post-feed">
//             {posts.length ? (
//               posts
//                 .filter((post) => post.image) // Filter posts that have an image
//                 .map((post) => {
//                   const isLikedByUser = post.likes.includes(data.user._id); // Check if the current user has liked the post
//                   return (
//                     <div className="huser-post-box" key={post._id}>
//                       <div className="user-post-header" onClick={() => profileClick(post.user._id)}>
//                         <div
//                           className="user-pro"
//                           style={{
//                             backgroundImage: `url(${post.user?.profilePicture || ""})`,
//                           }}
//                         ></div>
//                         <div className="user-hdetail">
//                           <p style={{ fontSize: "17px", fontWeight: "bold" }}>{post.user.name}</p>
//                           <p style={{ fontSize: "12px", color: "gray" }}>{moment(post.createdAt).fromNow()}</p>
//                         </div>
//                       </div>
//                       <p className="user-hcaption">{post.caption}</p>
//                       <div
//                         className="user-post-image"
//                         style={{ backgroundImage: `url(${post.image})` }}
//                       ></div>
//                       <p className="like-count">{post.likes.length} Likes</p>
//                       <div className="likeFooter">
//                         <div
//                           className="h-icon"
//                           onClick={() => likePost(post._id)}
//                           style={
//                             isLikedByUser
//                               ? { backgroundColor: "#2B3467", color: "#fff" }
//                               : { backgroundColor: "#fff", color: "#000" }
//                           }
//                         >
//                           <BiLike style={{ fontSize: "20px" }} />
//                         </div>
//                         <div className="h-icon">
//                           <BiMessageRounded style={{ fontSize: "20px" }} />
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })
//             ) : (
//               <p>Empty posts...</p>
//             )}
//           </div>
//         </div>
//       </div >
//     </>
//   );
// };
// return (
  <div style={{
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '16px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  }}>
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

      {/* ========== NAVBAR ========== */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(12px)',
        borderRadius: '24px',
        padding: '20px 28px',
        marginBottom: '24px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: '16px',
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img src={logo} alt="logo" style={{ height: '56px', borderRadius: '14px' }} />
          <h5 style={{
            fontSize: '28px',
            fontWeight: '800',
            background: 'linear-gradient(to right, #4c51bf, #9f7aea)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            CAMPUS LINK
          </h5>
        </div>

        <div style={{ flex: 1, maxWidth: '520px', margin: '0 40px' }}>
          <SearchBar setResult={setResult} />
          <SearchResultList result={result} user={data.user._id} />
        </div>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{
            width: '50px', height: '50px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)'
          }}>
            <img src={notification} alt="notif" style={{ height: '28px', filter: 'brightness(0) invert(1)' }} />
          </div>

          <Link to={`/${data.user._id}/chat`}>
            <div style={{
              width: '50px', height: '50px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #f093fb, #f5576c)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', boxShadow: '0 8px 20px rgba(245, 87, 108, 0.4)'
            }}>
              <img src={message} alt="msg" style={{ height: '28px', filter: 'brightness(0) invert(1)' }} />
            </div>
          </Link>

          <Link to={`/profile/${data.user._id}`}>
            <div style={{
              width: '56px', height: '56px', borderRadius: '50%',
              backgroundImage: `url(${data.user.profilePicture})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              border: '4px solid white',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              ring: '4px rgba(153, 102, 255, 0.5)'
            }}></div>
          </Link>
        </div>
      </div>

      {/* ========== MAIN CONTENT ========== */}
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '28px' }}>

        {/* ========== SIDEBAR ========== */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '24px',
          padding: '24px 16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
          height: 'fit-content'
        }}>
          {[
            { icon: home, label: "Home", to: "/", active: true },
            { icon: user, label: "Profile", to: `/profile/${data.user._id}` },
            { icon: book, label: "Notes", to: "/notes/courses" },
            { icon: link, label: "Connect", to: "/user/connections" },
            { icon: speaker, label: "Events & Announcement", to: "#" },
            { icon: live, label: "Live Feed", to: "/user/live-feed" },
            { 
  icon: "https://img.icons8.com/fluency/48/briefcase.png", 
  label: "Jobs & Placements", 
  to: "/jobs"     // YEHI CHANGE KIYA
}
          ].map((item, i) => (
            item.to !== "#" ? (
              <Link to={item.to} key={i} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  padding: '16px 20px',
                  borderRadius: '18px',
                  marginBottom: '8px',
                  background: item.active ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'transparent',
                  color: item.active ? 'white' : '#444',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                  onMouseEnter={(e) => !item.active && (e.currentTarget.style.background = 'rgba(102, 126, 234, 0.1)')}
                  onMouseLeave={(e) => !item.active && (e.currentTarget.style.background = 'transparent')}
                >
                  <img src={item.icon} alt="" style={{ width: '32px', filter: item.active ? 'brightness(0) invert(1)' : 'none' }} />
                  <h3 style={{ fontWeight: '600', fontSize: '17px' }}>{item.label}</h3>
                </div>
              </Link>
            ) : (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '18px',
                padding: '16px 20px',
                borderRadius: '18px',
                marginBottom: '8px',
                color: '#444',
                cursor: 'pointer'
              }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(102, 126, 234, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <img src={item.icon} alt="" style={{ width: '32px' }} />
                <h3 style={{ fontWeight: '600', fontSize: '17px' }}>{item.label}</h3>
              </div>
            )
          ))}
        </div>

        {/* ========== POST FEED ========== */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {posts.length > 0 ? (
            posts
              .filter(post => post.image)
              .map(post => {
                const isLikedByUser = post.likes.includes(data.user._id);
                return (
                  <div key={post._id} style={{
                    background: 'white',
                    borderRadius: '28px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                    transition: 'transform 0.4s, box-shadow 0.4s'
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    {/* Header */}
                    <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
                      onClick={() => profileClick(post.user._id)}>
                      <div style={{
                        width: '56px', height: '56px', borderRadius: '50%',
                        backgroundImage: `url(${post.user?.profilePicture || ""})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        border: '4px solid #e0e7ff'
                      }}></div>
                      <div>
                        <p style={{ fontWeight: 'bold', fontSize: '18px', color: '#1e293b' }}>{post.user.name}</p>
                        <p style={{ fontSize: '14px', color: '#64748b' }}>{moment(post.createdAt).fromNow()}</p>
                      </div>
                    </div>

                    {/* Caption */}
                    <p style={{ padding: '0 24px 16px', fontSize: '16px', color: '#374151', lineHeight: '1.6' }}>
                      {post.caption}
                    </p>

                    {/* Image */}
                    <div style={{
                      width: '100%',
                      height: '480px',
                      backgroundImage: `url(${post.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}></div>

                    {/* Likes */}
                    <p style={{ padding: '16px 24px 8px', fontWeight: 'bold', color: '#667eea', fontSize: '17px' }}>
                      {post.likes.length} {post.likes.length === 1 ? 'Like' : 'Likes'}
                    </p>

                    {/* Actions */}
                    <div style={{ display: 'flex', padding: '0 24px 24px', gap: '16px' }}>
                      <div
                        onClick={() => likePost(post._id)}
                        style={{
                          flex: 1,
                          padding: '16px',
                          borderRadius: '18px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '10px',
                          fontWeight: 'bold',
                          fontSize: '17px',
                          cursor: 'pointer',
                          background: isLikedByUser ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#f8fafc',
                          color: isLikedByUser ? 'white' : '#4c51bf',
                          transition: 'all 0.3s',
                          boxShadow: isLikedByUser ? '0 10px 20px rgba(102, 126, 234, 0.4)' : 'none'
                        }}
                      >
                        <BiLike size={26} /> Like
                      </div>
                      <div style={{
                        flex: 1,
                        padding: '16px',
                        borderRadius: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        fontWeight: 'bold',
                        fontSize: '17px',
                        background: '#f1f5f9',
                        color: '#64748b',
                        cursor: 'pointer'
                      }}>
                        <BiMessageRounded size={26} /> Comment
                      </div>
                    </div>
                  </div>
                );
              })
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '80px 20px',
              color: 'white',
              fontSize: '24px',
              fontWeight: '600'
            }}>
              No posts yet. Be the first to share something amazing!
            </div>
          )}
        </div>
      </div>
    </div>
  </div>

  );
};
export default HomePage;
