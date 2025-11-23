// // Semesters.js
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { getSemesters } from '../../redux/features/notes/noteAction';
// import { FaFolder } from "react-icons/fa";
// import { useParams, useNavigate } from 'react-router-dom'; // Import useParams and useNavigate
// import { toast } from 'react-toastify'; // Import toast for notifications
// import FloatingUploadButton from './FloatingUploadButton';

// const Semesters = () => {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const { courseId } = useParams(); // Extract courseId from route parameters

//     const { loading, error, semesters } = useSelector((state) => state.note);

//     // Dispatch the action to fetch semesters for the selected course
//     useEffect(() => {
//         if (courseId) {
//             dispatch(getSemesters({ course: courseId }));
//         } else {
//             toast.error('No course selected');
//             navigate('/notes'); // Redirect back if no course is selected
//         }
//     }, [dispatch, courseId, navigate]);

//     // Handle error via toast notifications
//     useEffect(() => {
//         if (error) {
//             toast.error(`Error loading semesters: ${error}`); // Show toast on error
//         }
//     }, [error]);

//     // Handle click on semester folder
//     const handleFolderClick = (semester) => {
//         navigate(`/notes/courses/${encodeURIComponent(courseId)}/semesters/${encodeURIComponent(semester)}/subjects`);
//     };

//     return (
//         <>
//             <button className='note-back-btn' onClick={() => navigate(-1)}>← Back</button> {/* Back button */}
//             <section className='note-section' style={loading ? { cursor: 'wait' } : { cursor: 'default' }}>
//                 <div className='notes-row'>
//                     {loading && <p>Loading semesters...</p>}
//                     {semesters && semesters.length > 0 ? (
//                         semesters.map((semester, index) => (
//                             <div
//                                 key={index}
//                                 className='notes-folder'
//                                 onClick={() => handleFolderClick(semester)} // Changed to onClick
//                                 style={{ userSelect: 'none' }}
//                             >
//                                 <FaFolder style={{ color: '#2b3467', fontSize: '80px', cursor: 'pointer' }} />
//                                 <h5>{semester}</h5> {/* Display semester name */}
//                             </div>
//                         ))
//                     ) : (
//                         !loading && <p>No Semesters available</p>
//                     )}
//                 </div>
//             </section>
//             <FloatingUploadButton />
//         </>
//     );
// };

// export default Semesters;

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getSemesters } from '../../redux/features/notes/noteAction';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiArrowLeft } from "react-icons/fi";
import FloatingUploadButton from './FloatingUploadButton';

const Semesters = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { courseId } = useParams();

    const { loading, error, semesters } = useSelector((state) => state.note);

    useEffect(() => {
        if (courseId) {
            dispatch(getSemesters({ course: decodeURIComponent(courseId) }));
        } else {
            toast.error('No course selected');
            navigate('/notes');
        }
    }, [dispatch, courseId, navigate]);

    useEffect(() => {
        if (error) toast.error(`Error: ${error}`);
    }, [error]);

   const handleFolderClick = (semester) => {
    navigate(`/notes/courses/${encodeURIComponent(courseId)}/semesters/${encodeURIComponent(semester)}/subjects`);
};

    const toRoman = (num) => {
        const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
        return roman[num - 1] || num;
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'radial-gradient(circle at top left, #1a0033 0%, #0a001a 50%, #000000 100%)',
            color: '#e0e7ff',
            fontFamily: "'Orbitron', 'Montserrat', sans-serif",
            padding: '40px 20px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Background Grid */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: `
                    linear-gradient(rgba(138, 43, 226, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(138, 43, 226, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
                animation: 'gridMove 20s linear infinite',
                pointerEvents: 'none'
            }}></div>

            {/* Floating Back Button */}
            <div
                onClick={() => navigate(-1)}
                style={{
                    position: 'fixed',
                    top: '30px',
                    left: '30px',
                    width: '60px',
                    height: '60px',
                    background: 'rgba(138, 43, 226, 0.3)',
                    backdropFilter: 'blur(12px)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 0 30px rgba(138, 43, 226, 0.6)',
                    border: '2px solid rgba(138, 43, 226, 0.5)',
                    zIndex: 1000,
                    transition: 'all 0.4s'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.2)';
                    e.currentTarget.style.boxShadow = '0 0 50px rgba(138, 43, 226, 0.9)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 0 30px rgba(138, 43, 226, 0.6)';
                }}
            >
                <FiArrowLeft size={30} color="#c4b5fd" />
            </div>

            {/* Header */}
            <div style={{ textAlign: 'center', margin: '50px 0 80px', position: 'relative', zIndex: 10 }}>
                <h1 style={{
                    fontSize: '60px',
                    fontWeight: '900',
                    background: 'linear-gradient(90deg, #8a2be2, #c4b5fd, #ff00ff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    margin: '0 0 20px',
                    letterSpacing: '4px',
                    textShadow: '0 0 30px rgba(138, 43, 226, 0.7)'
                }}>
                    {decodeURIComponent(courseId).toUpperCase()}
                </h1>
                <p style={{
                    fontSize: '22px',
                    color: '#94a3b8',
                    fontWeight: '500',
                    letterSpacing: '2px'
                }}>
                    SELECT YOUR SEMESTER
                </p>
            </div>

            {/* Loading State */}
            {loading && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '50px',
                    maxWidth: '1200px',
                    margin: '0 auto',
                    perspective: '1000px'
                }}>
                    {[1,2,3,4,5,6,7,8].map(i => (
                        <div key={i} style={{
                            height: '280px',
                            borderRadius: '30px',
                            background: 'rgba(138, 43, 226, 0.1)',
                            backdropFilter: 'blur(10px)',
                            animation: 'float 6s infinite ease-in-out',
                            animationDelay: `${i * 0.3}s`
                        }}></div>
                    ))}
                </div>
            )}

            {/* Semesters Grid */}
            {!loading && semesters && semesters.length > 0 && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '60px',
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '0 30px',
                    perspective: '1200px'
                }}>
                    {semesters.map((semester, index) => {
                        const semNum = parseInt(semester.match(/\d+/)?.[0] || index + 1);
                        return (
                            <div
                                key={semester}
                                onClick={() => handleFolderClick(semester)}
                                style={{
                                    background: 'linear-gradient(135deg, #1a0033 0%, #2a0066 100%)',
                                    padding: '50px 30px',
                                    borderRadius: '34px',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    boxShadow: '0 30px 60px rgba(138, 43, 226, 0.4), inset 0 0 30px rgba(138, 43, 226, 0.2)',
                                    border: '2px solid rgba(138, 43, 226, 0.6)',
                                    position: 'relative',
                                    transform: 'translateZ(0) rotateX(8deg)',
                                    transition: 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                    overflow: 'hidden'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-30px) translateZ(80px) rotateX(0deg) scale(1.08)';
                                    e.currentTarget.style.boxShadow = '0 60px 100px rgba(138, 43, 226, 0.8), inset 0 0 50px rgba(138, 43, 226, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateZ(0) rotateX(8deg) scale(1)';
                                    e.currentTarget.style.boxShadow = '0 30px 60px rgba(138, 43, 226, 0.4), inset 0 0 30px rgba(138, 43, 226, 0.2)';
                                }}
                            >
                                {/* Neon Glow Border */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0, left: 0, right: 0, bottom: 0,
                                    borderRadius: '34px',
                                    padding: '3px',
                                    background: 'linear-gradient(45deg, #8a2be2, #ff00ff, #00ffff, #8a2be2)',
                                    backgroundSize: '300%',
                                    animation: 'borderGlow 8s linear infinite',
                                    mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                                    maskComposite: 'exclude',
                                    WebkitMaskComposite: 'xor'
                                }}></div>

                                {/* Folder Icon */}
                                <div style={{
                                    fontSize: '100px',
                                    color: '#c4b5fd',
                                    marginBottom: '20px',
                                    filter: 'drop-shadow(0 0 30px rgba(138, 43, 226, 0.8))'
                                }}>
                                    Folder
                                </div>

                                <h2 style={{
                                    fontSize: '42px',
                                    fontWeight: '900',
                                    color: '#c4b5fd',
                                    margin: '0 0 10px',
                                    letterSpacing: '4px',
                                    textShadow: '0 0 20px rgba(138, 43, 226, 0.9)'
                                }}>
                                    SEM {toRoman(semNum)}
                                </h2>

                                <p style={{
                                    fontSize: '18px',
                                    color: '#94a3b8',
                                    margin: '0',
                                    fontWeight: '500'
                                }}>
                                    {semester}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Empty State */}
            {!loading && (!semesters || semesters.length === 0) && (
                <div style={{ textAlign: 'center', padding: '120px 20px' }}>
                    <div style={{ fontSize: '120px', color: '#64748b', marginBottom: '30px' }}>Folder</div>
                    <h2 style={{ fontSize: '36px', color: '#94a3b8' }}>No Semesters Found</h2>
                    <p style={{ fontSize: '18px', color: '#64748b' }}>Semesters will appear here once added</p>
                </div>
            )}

            <FloatingUploadButton />

            {/* Animations */}
            <style jsx>{`
                @keyframes gridMove {
                    0% { transform: translate(0, 0); }
                    100% { transform: translate(50px, 50px); }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotateX(8deg); }
                    50% { transform: translateY(-20px) rotateX(8deg); }
                }
                @keyframes borderGlow {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 300% 50%; }
                }
            `}</style>
        </div>
    );
};

export default Semesters;