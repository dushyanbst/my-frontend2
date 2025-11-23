// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { uploadNote } from '../../redux/features/notes/noteAction';
// import { toast } from 'react-toastify';

// const UploadNotes = ({ closeModal }) => {
//     const dispatch = useDispatch();
//     const { loading } = useSelector((state) => state.note);

//     const [noteData, setNoteData] = useState({
//         course: '',
//         semester: '',
//         subject: '',
//         title: '',
//     });
//     const [file, setFile] = useState(null);

//     const handleChange = (e) => {
//         setNoteData({ ...noteData, [e.target.name]: e.target.value });
//     };

//     const handleFileChange = (e) => {
//         setFile(e.target.files[0]);
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (!file) {
//             toast.alert('Please select a file!');
//             return;
//         }
//         dispatch(uploadNote({ noteData, file })).then((result) => {
//             if (result.meta.requestStatus === 'fulfilled') {
//                 closeModal();  // Close modal on successful upload
//                 toast.success('Notes uploaded successfully')
//             }
//         });
//     };
//     // useEffect(() => {
//     //     if (success)
//     //         toast.success('Notes was successfully uploaded')
//     //     if (error)
//     //         toast.error(error)
//     // }, [success, error])
//     return (
//         <div>
//             <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} >
//                 <div className='note-upload-box'>
//                     <label>Course:</label>
//                     <input
//                         type="text"
//                         name="course"
//                         value={noteData.course}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div >

//                 <div className='note-upload-box'>
//                     <label>Semester:</label>
//                     <input
//                         type="text"
//                         name="semester"
//                         value={noteData.semester}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 <div className='note-upload-box'>
//                     <label>Subject:</label>
//                     <input
//                         type="text"
//                         name="subject"
//                         value={noteData.subject}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 <div className='note-upload-box'>
//                     <label>Title:</label>
//                     <input
//                         type="text"
//                         name="title"
//                         value={noteData.title}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 <div className='note-upload-box'>
//                     <label>File:</label>
//                     <input
//                         type="file"
//                         accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png"
//                         onChange={handleFileChange}
//                         required
//                     />
//                 </div>

//                 <button type="submit" disabled={loading} style={{ border: 'none', backgroundColor: '#2B3467', color: 'white', fontSize: '18px', borderRadius: '5px' }}>
//                     {loading ? 'Uploading...' : 'Upload Note'}
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default UploadNotes;
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uploadNote } from '../../redux/features/notes/noteAction';
import { toast } from 'react-toastify';
import { FiUploadCloud, FiX, FiFileText, FiImage, FiFile } from "react-icons/fi";

const UploadNotes = ({ closeModal }) => {
    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.note);

    const [noteData, setNoteData] = useState({
        course: '',
        semester: '',
        subject: '',
        title: '',
    });
    const [file, setFile] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    const handleChange = (e) => {
        setNoteData({ ...noteData, [e.target.name]: e.target.value });
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const removeFile = () => setFile(null);

    const getFileIcon = () => {
        if (!file) return <FiFile size={48} />;
        if (file.type.includes('image')) return <FiImage size={48} color="#10b981" />;
        if (file.type.includes('pdf')) return <FiFileText size={48} color="#ef4444" />;
        return <FiFile size={48} color="#8b5cf6" />;
    };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!file) {
            toast.error('Please select a file!');
            return;
        }
        if (!noteData.course || !noteData.semester || !noteData.subject || !noteData.title) {
            toast.error('Please fill all fields');
            return;
        }

        dispatch(uploadNote({ noteData, file })).then((result) => {
            if (result.meta.requestStatus === 'fulfilled') {
                toast.success('Notes uploaded successfully!');
                closeModal();
            }
        });
    };

    return (
        <div style={{
            padding: '20px 10px',
            fontFamily: "'Poppins', sans-serif"
        }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                {/* Input Fields */}
              { /*{course, semester, subject, title} */}
                {['course', 'semester', 'subject', 'title'].map((field) => (
                    <div key={field} style={{ position: 'relative' }}>
                        <input
                            type="text"
                            name={field}
                            value={noteData[field]}
                            onChange={handleChange}
                            placeholder=" "
                            required
                            style={{
                                width: '100%',
                                padding: '16px 20px',
                                background: 'rgba(30, 27, 75, 0.6)',
                                border: '2px solid transparent',
                                borderRadius: '16px',
                                color: '#e0e7ff',
                                fontSize: '16px',
                                outline: 'none',
                                transition: 'all 0.4s',
                                backdropFilter: 'blur(10px)'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                            onBlur={(e) => e.target.style.borderColor = 'transparent'}
                        />
                        <label style={{
                            position: 'absolute',
                            left: '20px',
                            top: noteData[field] ? '-10px' : '16px',
                            background: noteData[field] ? 'linear-gradient(135deg, #1e1b4b, #2a1a5e)' : 'transparent',
                            padding: '0 8px',
                            color: noteData[field] ? '#8b5cf6' : '#64748b',
                            fontSize: noteData[field] ? '14px' : '16px',
                            transition: 'all 0.4s',
                            pointerEvents: 'none'
                        }}>
                            {field.charAt(0).toUpperCase() + field.slice(1)}
                        </label>
                    </div>
                ))}

                {/* File Upload Area */}
                <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    style={{
                        border: dragActive ? '3px dashed #8b5cf6' : '2px dashed rgba(139,92,246,0.4)',
                        borderRadius: '20px',
                        background: dragActive ? 'rgba(139,92,246,0.1)' : 'rgba(30, 27, 75, 0.5)',
                        padding: file ? '20px' : '60px 20px',
                        textAlign: 'center',
                        transition: 'all 0.4s',
                        position: 'relative',
                        cursor: 'pointer'
                    }}
                >
                    {file ? (
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ marginBottom: '16px', color: '#8b5cf6' }}>
                                {getFileIcon()}
                            </div>
                            <p style={{ color: '#e0e7ff', fontWeight: '600', margin: '8px 0' }}>
                                {file.name}
                            </p>
                            <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                                {formatFileSize(file.size)}
                            </p>
                            <button
                                type="button"
                                onClick={removeFile}
                                style={{
                                    marginTop: '12px',
                                    background: 'rgba(239,68,68,0.2)',
                                    border: '1px solid #ef4444',
                                    color: '#fca5a5',
                                    padding: '8px 16px',
                                    borderRadius: '12px',
                                    cursor: 'pointer'
                                }}
                            >
                                <FiX /> Remove
                            </button>
                        </div>
                    ) : (
                        <>
                            <FiUploadCloud size={60} color="#8b5cf6" style={{ marginBottom: '16px' }} />
                            <p style={{ color: '#e0e7ff', fontSize: '18px', margin: '0 0 8px' }}>
                                Drag & drop your file here
                            </p>
                            <p style={{ color: '#64748b', fontSize: '14px' }}>or</p>
                            <label style={{
                                display: 'inline-block',
                                marginTop: '16px',
                                padding: '12px 32px',
                                background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                                color: 'white',
                                borderRadius: '50px',
                                cursor: 'pointer',
                                fontWeight: '600'
                            }}>
                                Choose File
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png"
                                    onChange={handleFileChange}
                                    style={{ display: 'none' }}
                                    required={!file}
                                />
                            </label>
                        </>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading || !file}
                    style={{
                        padding: '18px',
                        border: 'none',
                        borderRadius: '20px',
                        background: loading || !file 
                            ? 'rgba(139,92,246,0.3)' 
                            : 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                        color: 'white',
                        fontSize: '18px',
                        fontWeight: '700',
                        cursor: loading || !file ? 'not-allowed' : 'pointer',
                        boxShadow: loading || !file 
                            ? 'none' 
                            : '0 15px 35px rgba(139,92,246,0.5)',
                        transition: 'all 0.4s',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {loading ? (
                        <span>Uploading... <span style={{ animation: 'pulse 1.5s infinite' }}>.</span></span>
                    ) : (
                        <>Upload Note</>
                    )}
                    {/* Glow effect */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)',
                        transform: 'translateX(-100%)',
                        animation: loading ? 'none' : 'shine 3s infinite'
                    }}></div>
                </button>
            </form>

            {/* Animations */}
            <style jsx>{`
                @keyframes pulse {
                    0%, 100% { opacity: 0.6; }
                    50% { opacity: 1 }
                }
                @keyframes shine {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};

export default UploadNotes;
 