// import React, { useEffect, useState } from 'react'
// import './TextUpload.css'
// import { RxCross2 } from 'react-icons/rx';
// import { GrPowerReset } from "react-icons/gr";
// import DefaultProfile from '../../assets/images/default_profile.jpg'
// import { toast } from 'react-toastify';
// import API from '../../Services/API';
// const TextUpload = ({ closeModal, user }) => {
//     const [value, setValue] = useState('')
//     const uploadPost = async () => {
//         if (!value)
//             return toast.error('Please write something...')
//         try {
//             const formData = new FormData()
//             formData.append('content', value)
//             const res = await API.post('/post', formData, {
//                 headers: { 'Content-Type': 'multipart/form-data' }
//             });
//             toast.success('Post uploaded successfully')
//             window.location.reload()
//             closeModal();
//         }
//         catch (error) {
//             console.log('Error uploading post: ', error)
//             toast.error('Failed to upload post!')
//         }
//     }
//     return (
//         <div className='upload-text-modal'>
//             <RxCross2 className='t-cross' onClick={() => closeModal()} />
//             <div className="t-user-header">
//                 <div className="t-user-profile" style={user.profilePicture ? { backgroundImage: `url(${user.profilePicture})` } : { backgroundImage: `url(${DefaultProfile})` }}></div>
//                 <p>{user.name}</p>
//             </div>
//             <div className="t-write">
//                 <textarea placeholder='write your thoughts...' value={value} onChange={(e) => setValue(e.target.value)}></textarea>
//                 <GrPowerReset className='t-reset' onClick={() => setValue('')}
//                 />
//             </div>
//             <button className='action-btn' onClick={() => uploadPost()}>Post</button>
//             <button className="action-btn" onClick={() => closeModal()}>Cancel</button>
//         </div>
//     )
// }

// export default TextUpload

import React, { useState } from 'react';
import { toast } from 'react-toastify';
import API from '../../Services/API';
import DefaultProfile from '../../assets/images/default_profile.jpg';

const TextUpload = ({ closeModal, user }) => {
    const [value, setValue] = useState('');
    const maxLength = 280;
    const remaining = maxLength - value.length;

    const uploadPost = async () => {
        if (!value.trim()) {
            toast.error('Please write something...');
            return;
        }

        try {
            const formData = new FormData();
            formData.append('content', value.trim()); // ← fixed: value() → value

            await API.post('/post', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast.success('Thought posted successfully!');
            closeModal();
        } catch (error) {
            console.log('Error:', error);
            toast.error('Failed to post. Try again!');
        }
    };

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 10, 35, 0.95)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '20px',
        }}>
            <div style={{
                background: 'rgba(30, 27, 75, 0.92)',
                backdropFilter: 'blur(20px)',
                borderRadius: '32px',
                width: '100%',
                maxWidth: '620px',
                maxHeight: '90vh',
                overflowY: 'auto',
                border: '2px solid rgba(139, 92, 246, 0.4)',
                boxShadow: '0 30px 80px rgba(139, 92, 246, 0.4)',
                position: 'relative',
            }}>
                {/* Close Button */}
                <button
                    onClick={closeModal}
                    style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        background: 'rgba(239, 68, 68, 0.2)',
                        border: '2px solid rgba(239, 68, 68, 0.5)',
                        color: '#fca5a5',
                        fontSize: '20px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                        transition: '0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.4)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
                >
                    X
                </button>

                {/* Header */}
                <div style={{ padding: '32px 40px 16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        backgroundImage: user.profilePicture ? `url(${user.profilePicture})` : `url(${DefaultProfile})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        border: '4px solid rgba(139, 92, 246, 0.6)',
                        flexShrink: 0
                    }}></div>
                    <div>
                        <h3 style={{ margin: 0, fontSize: '22px', fontWeight: '700', color: '#c4b5fd' }}>
                            {user.name}
                        </h3>
                        <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '14px' }}>
                            @{user.username || 'user'}
                        </p>
                    </div>
                </div>

                {/* Textarea */}
                <div style={{ padding: '0 40px 24px' }}>
                    <textarea
                        placeholder="What's on your mind today?"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        maxLength={maxLength}
                        style={{
                            width: '100%',
                            minHeight: '220px',
                            maxHeight: '400px',
                            padding: '20px',
                            background: 'rgba(15, 15, 35, 0.8)',
                            border: '2px solid transparent',
                            borderRadius: '24px',
                            color: '#e0e7ff',
                            fontSize: '19px',
                            lineHeight: '1.6',
                            fontFamily: 'inherit',
                            resize: 'none',
                            outline: 'none',
                            transition: 'border 0.4s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                        onBlur={(e) => e.target.style.borderColor = 'transparent'}
                    />

                    <div style={{
                        marginTop: '16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        color: remaining < 50 ? '#ef4444' : '#94a3b8',
                        fontSize: '15px'
                    }}>
                        <span>Be yourself</span>
                        <span style={{ fontWeight: '600' }}>{remaining} / {maxLength}</span>
                    </div>
                </div>

                {/* Buttons */}
                <div style={{ padding: '0 40px 40px', display: 'flex', gap: '16px' }}>
                    <button
                        onClick={uploadPost}
                        disabled={!value.trim()} // ← fixed: value() → value.trim()
                        style={{
                            flex: 1,
                            padding: '18px',
                            border: 'none',
                            borderRadius: '20px',
                            fontSize: '18px',
                            fontWeight: '700',
                            background: value.trim() 
                                ? 'linear-gradient(135deg, #8b5cf6, #ec4899)' 
                                : 'rgba(139, 92, 246, 0.2)',
                            color: 'white',
                            cursor: value.trim() ? 'pointer' : 'not-allowed',
                            boxShadow: value.trim() ? '0 15px 35px rgba(139,92,246,0.5)' : 'none',
                            transition: 'all 0.4s'
                        }}
                    >
                        Post Thought
                    </button>

                    <button
                        onClick={closeModal}
                        style={{
                            padding: '18px 32px',
                            border: '2px solid rgba(139,92,246,0.4)',
                            borderRadius: '20px',
                            background: 'transparent',
                            color: '#94a3b8',
                            fontWeight: '600',
                            cursor: 'pointer'
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TextUpload;
