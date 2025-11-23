// // NotesList.js
// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { getNotesBySubject } from '../../redux/features/notes/noteAction';
// import { useParams, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import NoteFile from '../../Components/NoteFile'; // Adjust the import path as needed
// import FloatingUploadButton from './FloatingUploadButton';

// const NotesList = () => {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const { courseId, semesterId, subjectId } = useParams(); // Extract parameters from URL

//     const { loading, error, notes } = useSelector((state) => state.note);

//     // Fetch notes on component mount
//     useEffect(() => {
//         if (courseId && semesterId && subjectId) {
//             dispatch(getNotesBySubject({ course: courseId, semester: semesterId, subject: subjectId }));
//         } else {
//             toast.error('Course, Semester, or Subject not selected');
//             navigate('/notes');
//         }
//     }, [dispatch, courseId, semesterId, subjectId, navigate]);

//     // Handle errors
//     useEffect(() => {
//         if (error) {
//             toast.error(`Error loading notes: ${error}`);
//         }
//     }, [error]);

//     return (
//         <>
//             <button className='note-back-btn' onClick={() => navigate(-1)}>← Back</button> {/* Back button */}
//             <section className='note-section' style={loading ? { cursor: 'wait' } : { cursor: 'default' }}>
//                 <div className='notes-row'>
//                     {loading && <p>Loading notes...</p>}
//                     {notes && notes.length > 0 ? (
//                         notes.map((note) => (
//                             <NoteFile key={note._id} note={note} />
//                         ))
//                     ) : (
//                         !loading && <p>No Notes available</p>
//                     )}
//                 </div>
//             </section>
//             <FloatingUploadButton />
//         </>
//     );
// };

// export default NotesList;
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getNotesBySubject } from '../../redux/features/notes/noteAction';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiFileText, FiDownload, FiUser, FiArrowLeft } from "react-icons/fi";
import { FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileImage } from "react-icons/fa";
import FloatingUploadButton from './FloatingUploadButton';

const NotesList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { courseId, semesterId, subjectId } = useParams();

    const { loading, error, notes } = useSelector((state) => state.note);

    useEffect(() => {
        if (courseId && semesterId && subjectId) {
            dispatch(getNotesBySubject({
                course: decodeURIComponent(courseId),
                semester: decodeURIComponent(semesterId),
                subject: decodeURIComponent(subjectId)
            }));
        } else {
            toast.error('Invalid URL parameters');
            navigate('/notes');
        }
    }, [dispatch, courseId, semesterId, subjectId, navigate]);

    useEffect(() => {
        if (error) toast.error(`Error: ${error}`);
    }, [error]);

    const getFileIcon = (fileType) => {
        if (fileType.includes('pdf')) return <FaFilePdf size={40} color="#ef4444" />;
        if (fileType.includes('word') || fileType.includes('doc')) return <FaFileWord size={40} color="#2563eb" />;
        if (fileType.includes('powerpoint') || fileType.includes('ppt')) return <FaFilePowerpoint size={40} color="#f97316" />;
        if (fileType.includes('image')) return <FaFileImage size={40} color="#10b981" />;
        return <FiFileText size={40} color="#a78bfa" />;
    };

    const formatFileSize = (bytes) => {
        if (!bytes) return '—';
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0e1a 0%, #1e1b4b 100%)',
            color: '#e0e7ff',
            fontFamily: "'Poppins', 'Segoe UI', sans-serif",
            padding: '30px 20px'
        }}>
            {/* Floating Back Button */}
            <div
                onClick={() => navigate(-1)}
                style={{
                    position: 'fixed',
                    top: '25px',
                    left: '25px',
                    width: '56px',
                    height: '56px',
                    background: 'rgba(167,139,250,0.15)',
                    backdropFilter: 'blur(12px)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 15px 35px rgba(167,139,250,0.3)',
                    border: '1px solid rgba(167,139,250,0.4)',
                    zIndex: 1000,
                    transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <FiArrowLeft size={28} color="#a78bfa" />
            </div>

            {/* Header */}
            <div style={{ textAlign: 'center', margin: '40px 0 60px' }}>
                <h1 style={{
                    fontSize: '48px',
                    fontWeight: '800',
                    background: 'linear-gradient(90deg, #fbbf24, #f59e0b, #f97316)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    margin: '0 0 16px'
                }}>
                    {decodeURIComponent(subjectId).replace(/-/g, ' ')}
                </h1>
                <p style={{ fontSize: '20px', color: '#94a3b8' }}>
                    {decodeURIComponent(courseId)} • {decodeURIComponent(semesterId)}
                </p>
            </div>

            {/* Loading State */}
            {loading && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '28px',
                    maxWidth: '1400px',
                    margin: '0 auto'
                }}>
                    {[1,2,3,4,5,6].map(i => (
                        <div key={i} style={{
                            height: '240px',
                            borderRadius: '24px',
                            background: 'rgba(167,139,250,0.08)',
                            backdropFilter: 'blur(10px)',
                            animation: 'pulse 1.8s infinite',
                            animationDelay: `${i * 0.1}s`
                        }}></div>
                    ))}
                </div>
            )}

            {/* Notes Grid */}
            {!loading && notes && notes.length > 0 && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                    gap: '32px',
                    maxWidth: '1400px',
                    margin: '0 auto',
                    padding: '0 20px'
                }}>
                    {notes.map((note) => (
                        <div
                            key={note._id}
                            style={{
                                background: 'rgba(30, 27, 75, 0.7)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '28px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                                border: '1px solid rgba(251,191,36,0.2)',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-12px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            {/* File Icon Header */}
                            <div style={{
                                padding: '32px 24px 20px',
                                textAlign: 'center',
                                background: 'linear-gradient(135deg, rgba(251,191,36,0.1), rgba(239,68,68,0.05))'
                            }}>
                                {getFileIcon(note.fileType || note.fileUrl)}
                            </div>

                            {/* Content */}
                            <div style={{ padding: '24px' }}>
                                <h3 style={{
                                    fontSize: '20px',
                                    fontWeight: '700',
                                    margin: '0 0 12px',
                                    color: '#fbbf24',
                                    textShadow: '0 2px 8px rgba(251,191,36,0.3)'
                                }}>
                                    {note.title || 'Untitled Note'}
                                </h3>

                                {note.description && (
                                    <p style={{
                                        color: '#cbd5e1',
                                        fontSize: '15px',
                                        lineHeight: '1.6',
                                        margin: '12px 0',
                                        opacity: 0.9
                                    }}>
                                        {note.description.length > 80 
                                            ? note.description.substring(0, 80) + '...' 
                                            : note.description}
                                    </p>
                                )}

                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginTop: '20px',
                                    paddingTop: '16px',
                                    borderTop: '1px dashed rgba(251,191,36,0.3)'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8' }}>
                                        <FiUser size={18} />
                                        <span style={{ fontSize: '14px' }}>{note.uploadedBy?.name || 'Unknown'}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b' }}>
                                            <FiDownload size={18} />
                                            <span style={{ fontSize: '14px' }}>{note.downloads || 0}</span>
                                        </div>
                                        <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                                            {formatFileSize(note.fileSize)}
                                        </span>
                                    </div>
                                </div>

                                {/* Download Button */}
                                <a
                                    href={note.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'block',
                                        marginTop: '20px',
                                        padding: '14px',
                                        background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                                        color: 'white',
                                        textAlign: 'center',
                                        borderRadius: '16px',
                                        fontWeight: '700',
                                        textDecoration: 'none',
                                        boxShadow: '0 10px 25px rgba(251,158,11,0.4)',
                                        transition: 'all 0.3s'
                                    }}
                                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                                >
                                    Download Note
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Empty State */}
            {!loading && (!notes || notes.length === 0) && (
                <div style={{
                    textAlign: 'center',
                    padding: '120px 20px',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    <FiFileText size={100} color="#64748b" style={{ marginBottom: '30px' }} />
                    <h2 style={{ fontSize: '32px', color: '#94a3b8', margin: '0 0 16px' }}>
                        No Notes Available
                    </h2>
                    <p style={{ fontSize: '18px', color: '#64748b' }}>
                        Notes will appear here once uploaded by contributors
                    </p>
                </div>
            )}

            <FloatingUploadButton />

            {/* Animations */}
            <style jsx>{`
                @keyframes pulse {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default NotesList;