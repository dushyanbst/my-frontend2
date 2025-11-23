// import React, { useState } from 'react';
// import { Modal } from 'react-bootstrap';
// import UploadNotes from './UploadNotes'; // The component containing the upload form
// import { IoIosAdd } from "react-icons/io";

// const FloatingUploadButton = () => {
//     const [show, setShow] = useState(false);

//     const handleShow = () => setShow(true);
//     const handleClose = () => setShow(false);

//     return (
//         <>
//             {/* Floating Plus Button */}
//             <button
//                 style={{
//                     position: 'fixed',
//                     bottom: '6%',
//                     right: '3%',
//                     borderRadius: '50%',
//                     backgroundColor: '#2B3467',
//                     color: 'white',
//                     border: 'none',
//                     width: '60px',
//                     height: '60px',
//                     fontSize: '40px',
//                     cursor: 'pointer',
//                     zIndex: 1000
//                 }}
//                 onClick={handleShow}
//             >
//                 <IoIosAdd />
//             </button>

//             {/* Modal for Upload Note */}
//             <Modal show={show} onHide={handleClose}>
//                 <Modal.Header closeButton>
//                     <Modal.Title>Upload Notes</Modal.Title>
//                 </Modal.Header>
//                 <Modal.Body>
//                     <UploadNotes closeModal={handleClose} />
//                 </Modal.Body>
//             </Modal>
//         </>
//     );
// };

// export default FloatingUploadButton;

import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import UploadNotes from './UploadNotes';
import { IoIosAdd } from "react-icons/io";

const FloatingUploadButton = () => {
    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    return (
        <>
            {/* Futuristic Floating Upload Button */}
            <div
                style={{
                    position: 'fixed',
                    bottom: '40px',
                    right: '40px',
                    zIndex: 9999,
                    cursor: 'pointer'
                }}
                onClick={handleShow}
            >
                {/* Outer Glow Ring */}
                <div style={{
                    position: 'absolute',
                    inset: '-20px',
                    borderRadius: '50%',
                    background: 'conic-gradient(from 0deg, #8b5cf6, #ec4899, #06b6d4, #8b5cf6)',
                    filter: 'blur(20px)',
                    opacity: 0.7,
                    animation: 'rotate 8s linear infinite',
                    pointerEvents: 'none'
                }}></div>

                {/* Pulse Ring */}
                <div style={{
                    position: 'absolute',
                    inset: '-10px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)',
                    animation: 'pulse 2s infinite'
                }}></div>

                {/* Main Button */}
                <button
                    style={{
                        position: 'relative',
                        width: '70px',
                        height: '70px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #1e1b4b 0%, #2a1a5e 100%)',
                        border: '3px solid rgba(139,92,246,0.8)',
                        boxShadow: 
                            '0 0 40px rgba(139,92,246,0.6), ' +
                            'inset 0 0 20px rgba(139,92,246,0.3)',
                        color: 'white',
                        fontSize: '36px',
                        cursor: 'pointer',
                        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        backdropFilter: 'blur(10px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-10px) scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 0 60px rgba(139,92,246,0.9), inset 0 0 30px rgba(139,92,246,0.5)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = '0 0 40px rgba(139,92,246,0.6), inset 0 0 20px rgba(139,92,246,0.3)';
                    }}
                >
                    <IoIosAdd />
                    
                    {/* Ripple Effect on Click */}
                    <span style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        background: 'radial-gradient(circle, transparent 30%, rgba(139,92,246,0.3) 70%)',
                        borderRadius: '50%',
                        transform: 'scale(0)',
                        animation: show ? 'ripple 0.6s ease-out' : 'none'
                    }}></span>
                </button>
            </div>

            {/* Premium Modal */}
            <Modal 
                show={show} 
                onHide={handleClose}
                centered
                backdrop="static"
                keyboard={false}
                contentClassName="border-0"
                dialogClassName="modal-90w"
                style={{ zIndex: 10000 }}
            >
                <Modal.Header 
                    closeButton
                    style={{
                        background: 'linear-gradient(135deg, #1e1b4b, #2a1a5e)',
                        borderBottom: '1px solid rgba(139,92,246,0.3)',
                        color: '#c4b5fd'
                    }}
                >
                    <Modal.Title style={{ fontWeight: '700', fontSize: '24px' }}>
                        Upload New Notes
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body
                    style={{
                        background: 'rgba(15, 15, 35, 0.95)',
                        backdropFilter: 'blur(20px)',
                        color: '#e0e7ff',
                        padding: '32px',
                        borderRadius: '0 0 16px 16px'
                    }}
                >
                    <UploadNotes closeModal={handleClose} />
                </Modal.Body>
            </Modal>

            {/* CSS Animations */}
            <style jsx>{`
                @keyframes rotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes pulse {
                    0% { transform: scale(0.8); opacity: 0.5; }
                    50% { transform: scale(1.1); opacity: 0.3; }
                    100% { transform: scale(1.4); opacity: 0; }
                }
                @keyframes ripple {
                    0% { transform: scale(0); opacity: 1; }
                    100% { transform: scale(4); opacity: 0; }
                }
            `}</style>
        </>
    );
};

export default FloatingUploadButton;