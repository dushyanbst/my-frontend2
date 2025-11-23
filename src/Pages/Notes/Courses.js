// // Notes.js
// import React, { useEffect } from 'react';
// import '../../styles/notes.css';
// import { useDispatch, useSelector } from 'react-redux';
// import { getCourses } from '../../redux/features/notes/noteAction';
// import { FaFolder } from "react-icons/fa";
// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';
// import FloatingUploadButton from './FloatingUploadButton';

// const Courses = () => {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const { loading, error, courses } = useSelector((state) => state.note);

//     // Fetch courses on component mount
//     useEffect(() => {
//         dispatch(getCourses());
//     }, [dispatch]);

//     // Handling error states
//     useEffect(() => {
//         if (error) {
//             toast.error(`Error loading courses: ${error}`);
//         }
//     }, [error]);

//     // Handle click on course folder
//     const handleFolderClick = (course) => {
//         // Navigate to the parameterized route with courseId
//         navigate(`/notes/courses/${encodeURIComponent(course)}/semesters`);
//     };

//     return (
//         <>
//             <section className='note-section' style={loading ? { cursor: 'wait' } : { cursor: 'default' }}>
//                 <div className='notes-row'>
//                     {loading && <p>Loading courses...</p>}
//                     {courses && courses.length > 0 ? (
//                         courses.map((course, index) => (
//                             <div
//                                 key={index}
//                                 className='notes-folder'
//                                 onClick={() => handleFolderClick(course)} // Changed to onClick
//                                 style={{ userSelect: 'none' }}
//                             >
//                                 <FaFolder style={{ color: '#2b3467', fontSize: '80px', cursor: 'pointer' }} />
//                                 <h5>{course}</h5> {/* Display course name */}
//                             </div>
//                         ))
//                     ) : (
//                         !loading && <p>No courses available</p>
//                     )}
//                 </div>
//                 <FloatingUploadButton />
//             </section>
//         </>
//     );
// };

// export default Courses;
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCourses } from '../../redux/features/notes/noteAction';
import { FaFolderOpen } from "react-icons/fa";
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import FloatingUploadButton from './FloatingUploadButton';

const Courses = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, courses } = useSelector((state) => state.note);

    useEffect(() => {
        dispatch(getCourses());
    }, [dispatch]);

    useEffect(() => {
        if (error) toast.error(`Error: ${error}`);
    }, [error]);

    const handleFolderClick = (course) => {
        navigate(`/notes/courses/${encodeURIComponent(course)}/semesters`);
    };

    // Unique gradient for each course (cycle through 6 colors)
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    ];

    return (
        <div style={{
            minHeight: '100vh',
            background: 'radial-gradient(circle at 50% 50%, #0f0f23 0%, #0a0a1a 100%)',
            color: '#e0e7ff',
            fontFamily: "'Poppins', 'Segoe UI', sans-serif",
            padding: '40px 20px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Floating Particles Background */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: `radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
                                  radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
                                  radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%)`,
                pointerEvents: 'none',
                animation: 'float 20s infinite linear'
            }}></div>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: 10 }}>
                <h1 style={{
                    fontSize: '52px',
                    fontWeight: '800',
                    background: 'linear-gradient(90deg, #c4b5fd, #8b5cf6, #ec4899)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    margin: '0 0 16px',
                    letterSpacing: '-1px'
                }}>
                    Notes Library
                </h1>
                <p style={{ fontSize: '20px', color: '#94a3b8', fontWeight: '500' }}>
                    Choose your course to explore semester-wise notes
                </p>
            </div>

            {/* Loading State */}
            {loading && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '32px',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {[1,2,3,4,5,6].map(i => (
                        <div key={i} style={{
                            height: '220px',
                            borderRadius: '24px',
                            background: 'rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(10px)',
                            animation: 'pulse 2s infinite ease-in-out',
                            animationDelay: `${i * 0.1}s`
                        }}></div>
                    ))}
                </div>
            )}

            {/* Courses Grid */}
            {!loading && courses && courses.length > 0 && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '40px',
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '0 20px'
                }}>
                    {courses.map((course, index) => (
                        <div
                            key={course}
                            onClick={() => handleFolderClick(course)}
                            style={{
                                background: gradients[index % gradients.length],
                                padding: '40px 30px',
                                borderRadius: '32px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                position: 'relative',
                                overflow: 'hidden',
                                transform: 'translateY(0)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-20px) scale(1.05)';
                                e.currentTarget.style.boxShadow = '0 40px 80px rgba(139,92,246,0.6)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
                            }}
                        >
                            {/* Shine Effect */}
                            <div style={{
                                position: 'absolute',
                                top: '-50%',
                                left: '-50%',
                                width: '200%',
                                height: '200%',
                                background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
                                transform: 'translateX(-100%)',
                                transition: 'transform 0.6s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(100%)'}
                            ></div>

                            <FaFolderOpen size={90} color="white" style={{ marginBottom: '20px', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))' }} />
                            
                            <h3 style={{
                                fontSize: '26px',
                                fontWeight: '700',
                                color: 'white',
                                margin: '0',
                                textShadow: '0 4px 10px rgba(0,0,0,0.5)',
                                letterSpacing: '1px'
                            }}>
                                {course}
                            </h3>
                            
                            <p style={{
                                margin: '12px 0 0',
                                color: 'rgba(255,255,255,0.9)',
                                fontSize: '16px',
                                fontWeight: '500'
                            }}>
                                Click to explore
                            </p>
                        </div>
                    ))}
                </div>
            )}

            {/* Empty State */}
            {!loading && (!courses || courses.length === 0) && (
                <div style={{
                    textAlign: 'center',
                    padding: '100px 20px',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    <FaFolderOpen size={100} color="#64748b" style={{ marginBottom: '30px' }} />
                    <h2 style={{ fontSize: '32px', color: '#94a3b8', margin: '0 0 16px' }}>
                        No Courses Found
                    </h2>
                    <p style={{ fontSize: '18px', color: '#64748b' }}>
                        Courses will appear here once uploaded by admins
                    </p>
                </div>
            )}

            {/* Floating Upload Button */}
            <FloatingUploadButton />

            {/* Custom Styles */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 0.6; }
                    50% { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default Courses;