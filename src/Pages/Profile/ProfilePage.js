
import { MdLogout } from "react-icons/md";  // ← YEH LINE ADD KAR DO
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './profilePage.css';
import { IoCameraOutline } from "react-icons/io5";
import Loading from '../../Components/Loading';
import { getPostsByUser } from '../../redux/features/posts/postAction';
import { updateProfile } from '../../redux/features/profile/profileAction';
import ImagePost from './ImagePost';
import TextPost from './TextPost';
import EditModal from './EditModal';
import Modal from '../../Components/Modal';
import DefaultProfile from '../../assets/images/default_profile.jpg'
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoIosCamera, IoIosText, IoMdAdd } from "react-icons/io";
import ImageUpload from './ImageUpload';
import TextUpload from './TextUpload';
import ConnectionDisplayModal from './ConnectionDisplayModal';
const ProfilePage = () => {
    const { data } = useSelector((state) => state.auth);
    const { posts, loading: postLoading } = useSelector((state) => state.posts);
    const { loading: profileLoading } = useSelector((state) => state.profile);
    const [file, setFile] = useState(null);
    const [updateSuccess, setUpdateSuccess] = useState(false); // Track update success state
    const dispatch = useDispatch();
    const fileInputRef = useRef(null);
    const [postType, setPostType] = useState('image');
    const [showFullBio, setShowFullBio] = useState(false);
    const BIO_CHAR_LIMIT = 50;
    const [dotClick, setDotClick] = useState(false);
    const [uploadOptions, setUploadOptions] = useState(false)
    const handleCameraClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

    const toggleBio = () => {
        setShowFullBio(!showFullBio);
    };

    //modal operations
    const [activeModal, setActiveModal] = useState(null); // Track active modal state
    const openModal = (modalNumber) => setActiveModal(modalNumber);
    const closeModal = () => setActiveModal(null);

    useEffect(() => {
        if (data?.user) {
            dispatch(getPostsByUser(data.user._id));
        }
        if (file && data?.user) {
            dispatch(updateProfile({ userId: data.user._id, file })).then(() => {
                setUpdateSuccess(true); // Set success when the profile is updated
                setFile(null); // Clear file after dispatch
            });
        }
    }, [dispatch, data, file]);

    // Reload page after profile update is successful
    useEffect(() => {
        if (updateSuccess && !profileLoading) {
            setUpdateSuccess(false); // Prevent re-triggering the reload
            window.location.reload();
        }
    }, [updateSuccess, profileLoading]); // Monitor updateSuccess and profileLoading changes

    if (!data || !data.user || postLoading) {
        return <Loading />;
    }


    const truncatedBio = data.user.bio.length > BIO_CHAR_LIMIT
        ? data.user.bio.slice(0, BIO_CHAR_LIMIT) + '...'
        : data.user.bio;

    const handleLogout = (e) => {
        e.stopPropagation(); // Prevent click from closing the dropdown
        localStorage.removeItem('token');
        window.location.reload();
    }
//

// return (
//         <>
//             <div className='container-fluid profile-container' onClick={() => {
//                 setDotClick(false)
//                 setUploadOptions(false)
//             }}>
//                 <div className='header'>
//                     <div className='section-1'>
//                         <div className='profile-image-box'>
//                             <div
//                                 className='profile-image'
//                                 style={data.user.profilePicture ? { backgroundImage: `url(${data.user.profilePicture})` } : { backgroundImage: `url(${DefaultProfile})` }}
//                             ></div>
//                             <div className='camera-icon' onClick={handleCameraClick}>
//                                 {profileLoading ? (
//                                     <Loading />
//                                 ) : (
//                                     <IoCameraOutline style={{ fontSize: '20px' }} />
//                                 )}
//                             </div>
//                             <input
//                                 type='file'
//                                 ref={fileInputRef}
//                                 style={{ display: 'none' }}
//                                 accept="image/*"
//                                 onChange={handleFileChange}
//                                 disabled={profileLoading} // Disable file input when loading
//                             />
//                         </div>
//                         <p className='bio' onClick={toggleBio}>
//                             {showFullBio ? data.user.bio : truncatedBio}
//                         </p>
//                         <h5 className='connections' onClick={() => openModal(4)}>{data.user.connections.length} Links</h5>
//                     </div>
//                     <div className='section-2'>
//                         <BsThreeDotsVertical
//                             className='three-dot'
//                             onClick={(e) => {
//                                 e.stopPropagation(); // Prevent the click event from propagating
//                                 setDotClick((prev) => !prev); // Toggle the state
//                             }}
//                         />
//                         {dotClick && (
//                             <div
//                                 className="logout"
//                                 onClick={handleLogout}
//                             >
//                                 Logout
//                             </div>
//                         )}
//                         <div className='profile-details'>
//                             <h4 style={{ fontSize: '30px', fontWeight: '600' }}>{data.user.name}</h4>
//                             <h5 style={{ marginTop: '20px' }} className='detail'>{data.user.email}</h5>
//                             <h5 className='detail'>{data.user.enrollmentNumber}</h5>
//                             <h5 className='detail'>{data.user.branch}</h5>
//                             <h5 className='detail'>{data.user.semester}</h5>
//                             <button className='edit-btn' disabled={profileLoading} onClick={() => openModal(1)}>
//                                 {profileLoading ? 'Updating...' : 'Edit Profile'}
//                             </button>
//                             {
//                                 activeModal === 1 &&
//                                 <Modal closeModal={closeModal}>
//                                     <EditModal closeModal={closeModal} user={data.user} />
//                                 </Modal>
//                             }
//                         </div>
//                     </div>
//                 </div>

//                 <div className="post-section">
//                     <div className="sections" onClick={() => setPostType('image')} style={postType === 'image' ? { borderBottom: '2px solid #000' } : {}}>
//                         <h3>GALLERY</h3>
//                     </div>
//                     <div className="sections" onClick={() => setPostType('text')} style={postType === 'text' ? { borderBottom: '2px solid #000' } : {}}>
//                         <h3>THOUGHTS</h3>
//                     </div>
//                 </div>
//                 <div className="post-container">
//                     {postType === 'image' ? <ImagePost posts={posts} user={data.user} /> : <TextPost posts={posts} user={data.user} />}
//                 </div>
//                 <div className="upload-post" onClick={(e) => {
//                     e.stopPropagation(); // Prevent the click event from propagating
//                     setUploadOptions((prev) => !prev); // Toggle the state
//                 }}><IoMdAdd /></div>
//                 {
//                     uploadOptions && (
//                         <div className='upload-options'>
//                             <div onClick={() => openModal(2)}><IoIosCamera /> upload image</div>
//                             <div onClick={() => openModal(3)}> <IoIosText />write a thought...</div>
//                         </div>
//                     )
//                 }
//                 {
//                     activeModal === 2 &&
//                     <Modal closeModal={closeModal}>
//                         <ImageUpload closeModal={closeModal} user={data.user} />
//                     </Modal>
//                 }
//                 {
//                     activeModal === 3 &&
//                     <Modal closeModal={closeModal}>
//                         <TextUpload closeModal={closeModal} user={data.user} />
//                     </Modal>
//                 }

//                 {
//                     activeModal === 4 &&
//                     <Modal closeModal={closeModal}>
//                         <ConnectionDisplayModal closeModal={closeModal} user={data.user} />
//                     </Modal>
//                 }
//             </div >
//         </>
//     );
// };


//





   return (
  <div style={{
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0f23 0%, #1e1b4b 100%)',
    color: '#e0e7ff',
    fontFamily: "'Segoe UI', sans-serif",
    padding: '20px 0'
  }}>
    <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }} onClick={() => {
      setDotClick(false);
      setUploadOptions(false);
    }}>

      {/* Floating Upload Button */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setUploadOptions(prev => !prev);
        }}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 15px 35px rgba(102,126,234,0.6)',
          zIndex: 999,
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <IoMdAdd size={32} color="white" />
      </div>

      {/* Upload Options */}
      {uploadOptions && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '30px',
          background: 'rgba(30, 27, 75, 0.95)',
          backdropFilter: 'blur(16px)',
          borderRadius: '20px',
          padding: '16px 0',
          minWidth: '220px',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          border: '1px solid rgba(167,139,250,0.3)',
          zIndex: 998
        }}>
          <div onClick={() => { openModal(2); setUploadOptions(false); }}
            style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', transition: '0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(167,139,250,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <IoIosCamera size={24} color="#a78bfa" /> <span style={{ fontWeight: '600' }}>Upload Image</span>
          </div>
          <div onClick={() => { openModal(3); setUploadOptions(false); }}
            style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', transition: '0.3s' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(167,139,250,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <IoIosText size={24} color="#a78bfa" /> <span style={{ fontWeight: '600' }}>Write a Thought</span>
          </div>
        </div>
      )}

      {/* Header Card */}
      <div style={{
        background: 'rgba(30, 27, 75, 0.7)',
        backdropFilter: 'blur(20px)',
        borderRadius: '32px',
        padding: '40px',
        marginBottom: '30px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
        border: '1px solid rgba(167,139,250,0.2)',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>

          {/* Left - Profile Pic + Bio */}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <div style={{
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                backgroundImage: data.user.profilePicture ? `url(${data.user.profilePicture})` : `url(${DefaultProfile})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                border: '8px solid rgba(167,139,250,0.4)',
                boxShadow: '0 20px 50px rgba(102,126,234,0.6)'
              }}></div>
              
              <div
                onClick={handleCameraClick}
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '10px',
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 10px 25px rgba(102,126,234,0.5)'
                }}
              >
                {profileLoading ? <div style={{width:20,height:20,border:'3px solid white',borderTopColor:'transparent',borderRadius:'50%',animation:'spin 1s linear infinite'}}></div> : <IoCameraOutline size={24} color="white" />}
              </div>
              <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleFileChange} />
            </div>

            <div style={{ marginTop: '24px' }}>
              <p
                onClick={toggleBio}
                style={{
                  fontSize: '17px',
                  lineHeight: '1.7',
                  color: '#cbd5e1',
                  background: 'rgba(167,139,250,0.1)',
                  padding: '18px 24px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  border: '1px dashed rgba(167,139,250,0.3)',
                  maxWidth: '500px',
                  margin: '0 auto'
                }}
              >
                {showFullBio ? data.user.bio : truncatedBio}
                {data.user.bio.length > BIO_CHAR_LIMIT && (
                  <span style={{ color: '#a78bfa', fontWeight: '600', marginLeft: '8px' }}>
                    {showFullBio ? 'Show Less' : 'Read More'}
                  </span>
                )}
              </p>

              <p
                onClick={() => openModal(4)}
                style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  color: '#a78bfa',
                  margin: '20px 0',
                  cursor: 'pointer'
                }}
              >
                {data.user.connections.length} Links
              </p>
            </div>
          </div>

          {/* Right - Details */}
          <div style={{ flex: 1 }}>
            <div style={{ position: 'absolute', top: 20, right: 20 }}>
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
                  minWidth: '160px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  border: '1px solid rgba(167,139,250,0.3)'
                }}>
                  <div onClick={handleLogout} style={{
                    padding: '14px 20px',
                    color: '#fca5a5',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <MdLogout size={20} /> Logout
                  </div>
                </div>
              )}
            </div>

            <h1 style={{
              fontSize: '42px',
              fontWeight: '800',
              margin: '0 0 12px',
              background: 'linear-gradient(to right, #c4b5fd, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {data.user.name}
            </h1>

            <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <p style={{ color: '#94a3b8' }}><strong>Email:</strong> {data.user.email}</p>
              <p style={{ color: '#94a3b8' }}><strong>Enrollment:</strong> {data.user.enrollmentNumber}</p>
              <p style={{ color: '#94a3b8' }}><strong>Branch:</strong> {data.user.branch}</p>
              <p style={{ color: '#94a3b8' }}><strong>Semester:</strong> {data.user.semester}</p>
            </div>

            <button
              onClick={() => openModal(1)}
              style={{
                marginTop: '30px',
                padding: '14px 40px',
                borderRadius: '50px',
                border: 'none',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                fontSize: '18px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(102,126,234,0.5)'
              }}
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        background: 'rgba(30, 27, 75, 0.6)',
        backdropFilter: 'blur(16px)',
        borderRadius: '24px',
        padding: '24px',
        marginBottom: '20px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
        border: '1px solid rgba(167,139,250,0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '50px', marginBottom: '20px' }}>
          <button
            onClick={() => setPostType('image')}
            style={{
              padding: '16px 50px',
              borderRadius: '50px',
              border: 'none',
              fontSize: '20px',
              fontWeight: '700',
              background: postType === 'image' ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'transparent',
              color: 'white',
              cursor: 'pointer',
              boxShadow: postType === 'image' ? '0 12px 30px rgba(102,126,234,0.4)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            GALLERY
          </button>
          <button
            onClick={() => setPostType('text')}
            style={{
              padding: '16px 50px',
              borderRadius: '50px',
              border: 'none',
              fontSize: '20px',
              fontWeight: '700',
              background: postType === 'text' ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'transparent',
              color: 'white',
              cursor: 'pointer',
              boxShadow: postType === 'text' ? '0 12px 30px rgba(102,126,234,0.4)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            THOUGHTS
          </button>
        </div>

        <div style={{
          minHeight: '500px',
          background: 'rgba(15, 15, 35, 0.4)',
          borderRadius: '20px',
          padding: '24px',
          backdropFilter: 'blur(8px)'
        }}>
          {postType === 'image' ? (
            <ImagePost posts={posts} user={data.user} />
          ) : (
            <TextPost posts={posts} user={data.user} />
          )}
        </div>
      </div>
    </div>

    {/* Modals */}
    {activeModal === 1 && (
      <Modal closeModal={closeModal}>
        <EditModal closeModal={closeModal} user={data.user} />
      </Modal>
    )}
    {activeModal === 2 && (
      <Modal closeModal={closeModal}>
        <ImageUpload closeModal={closeModal} user={data.user} />
      </Modal>
    )}
   {/* Text Upload - Direct render (Modal ke andar nahi!) */}
{activeModal === 3 && (
  <TextUpload 
    closeModal={closeModal} 
    user={data.user} 
  />
)}
    {activeModal === 4 && (
      <Modal closeModal={closeModal}>
        <ConnectionDisplayModal closeModal={closeModal} user={data.user} />
      </Modal>
    )}
  </div>
);
};

export default ProfilePage;