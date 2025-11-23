import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../../redux/features/profile/profileAction';
import { toast } from 'react-toastify';

const EditModal = ({ closeModal, user }) => {
    // State to manage form values
    const [formData, setFormData] = useState({
        bio: user.bio || '',
        branch: user.branch || '',
        semester: user.semester || '',
        city: user.city || '',
        userId: user._id,
    });
    const dispatch = useDispatch();
    const { success, loading, error } = useSelector((state) => state.profile);
    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const saveInformation = () => {
        dispatch(updateProfile({ ...formData }));
        setTimeout(() => {
            closeModal();
            window.location.reload();
        }, 4000)
    }

    useEffect(() => {
        if (success) {
            toast.success('Profile Updated Successfully')
        }
        if (error) toast.error(error);
    }, [success, error])


//     return (
//         <div style={{ height: '100%', width: '600px', display: 'flex', flexDirection: 'column', padding: '20px' }}>
//             {/* -----------------------------HEADER--------------------------- */}
//             <div style={{ borderBottom: '1px solid #9c9999', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                 <h3 style={{ border: 'none', padding: '0', fontSize: '18px', fontFamily: 'opensans-bold' }}>Edit Profile</h3>
//                 <motion.div
//                     whileHover={{ rotate: '180deg', scale: '1.3' }}

//                     transition={{ duration: 0.3 }}
//                 >
//                     <IoMdClose fontSize={25} color='red' onClick={closeModal} style={{ cursor: 'pointer' }} />
//                 </motion.div>
//             </div>
//             {/* ------------------------------BODY--------------------------------- */}
//             <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', alignContent: 'center' }}>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="name" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Name: </label>
//                     <input type="text" value={user.name} disabled style={{ width: '250px', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }} />
//                 </div>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="bio" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Bio: </label>
//                     <textarea
//                         name="bio"
//                         value={formData.bio}
//                         onChange={handleInputChange}
//                         style={{
//                             outline: 'none',
//                             fontSize: '15px',
//                             whiteSpace: 'pre-wrap',
//                             resize: 'none',
//                             height: '48px',
//                             width: '250px',
//                             paddingLeft: '10px',
//                             fontFamily: 'opensans-regular',
//                             fontSize: '13px',
//                         }}
//                         spellCheck='false'
//                     />
//                 </div>

//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="email" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Email: </label>
//                     <input type="text" value={user.email} disabled style={{ width: '250px', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }} />
//                 </div>

//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="enrollmentNumber" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Enrollment Number: </label>
//                     <input type="text" value={user.enrollmentNumber} disabled style={{ width: '250px', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }} />
//                 </div>

//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="mobile" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Mobile: </label>
//                     <input type="text" value={user.mobile} disabled style={{ width: '250px', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }} />
//                 </div>

//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="role" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Role: </label>
//                     <input type="text" value={user.role} disabled style={{ width: '250px', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }} />
//                 </div>

//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="branch" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Branch: </label>
//                     <input

//                         type="text"
//                         name="branch"
//                         value={formData.branch}
//                         onChange={handleInputChange}
//                         style={{ outline: 'none', width: '250px', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }}
//                     />
//                 </div>

//                 {/* Semester dropdown */}
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="semester" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>Semester: </label>
//                     <select
//                         name="semester"
//                         value={formData.semester}
//                         onChange={handleInputChange}
//                         style={{ width: '250px', height: '28px', outline: 'none', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }}
//                     >
//                         {[...Array(10)].map((_, i) => (
//                             <option key={i + 1} value={`Semester-${i + 1}`}>
//                                 Semester-{i + 1}
//                             </option>
//                         ))}
//                     </select>
//                 </div>

//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
//                     <label htmlFor="city" style={{ color: '#000', width: '100px', fontFamily: 'opensans-semibold', fontSize: '15px' }}>City: </label>
//                     <input
//                         type="text"
//                         name="city"
//                         value={formData.city}
//                         onChange={handleInputChange}
//                         style={{ width: '250px', outline: 'none', paddingLeft: '10px', fontFamily: 'opensans-regular', fontSize: '13px' }}
//                     />
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '40px' }}>
//                     <button onClick={saveInformation} style={{ width: '80px', height: '35px', border: '1px solid #c9c9c9', color: '#fff', background: '#2B3467', borderRadius: '40px' }}>{loading ? 'Updating...' : 'Save'}</button>
//                     <button style={{ width: '80px', height: '35px', border: '1px solid #c9c9c9', background: 'transparent', borderRadius: '40px', }} onClick={closeModal}>Cancle</button>
//                 </div>
//             </div>
//         </div >
//     );
// };
return (

 //  return (
  <div
    style={{
      width: '620px',
      maxWidth: '95vw',
      height: '90vh',
      background: 'linear-gradient(145deg, #1e1b4b 0%, #2d1b69 100%)',
      borderRadius: '28px',
      overflow: 'hidden',
      boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column',
      color: '#e0e7ff',
      fontFamily: "'Segoe UI', sans-serif",
    }}
  >
    {/* HEADER */}
    <div
      style={{
        padding: '24px 32px',
        background: 'rgba(167, 139, 250, 0.15)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(167, 139, 250, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <h2
        style={{
          fontSize: '26px',
          fontWeight: '800',
          background: 'linear-gradient(to right, #a78bfa, #c4b5fd)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: 0,
        }}
      >
        Edit Profile
      </h2>

      <motion.div
        whileHover={{ scale: 1.2, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
        style={{ cursor: 'pointer' }}
        onClick={closeModal}
      >
        <IoMdClose size={32} color="#f87171" />
      </motion.div>
    </div>

    {/* BODY - Scrollable */}
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
      }}
    >
      {/* Name (Disabled) */}
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#a78bfa' }}>
          Name 
        </label>
        <input
          type="text"
          value={user.name || ''}
          disabled
          style={{
            width: '100%',
            padding: '14px 18px',
            borderRadius: '16px',
            border: 'none',
            background: 'rgba(255,255,255,0.1)',
            color: '#cbd5e1',
            fontSize: '16px',
            backdropFilter: 'blur(8px)',
          }}
        />
      </div>

      {/* Bio */}
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#a78bfa' }}>
          Bio
        </label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleInputChange}
          placeholder="Tell us about yourself..."
          style={{
            width: '100%',
            padding: '14px 18px',
            borderRadius: '16px',
            border: '2px solid transparent',
            background: 'rgba(255,255,255,0.08)',
            color: '#e0e7ff',
            fontSize: '16px',
            resize: 'none',
            height: '100px',
            outline: 'none',
            transition: 'all 0.3s',
            backdropFilter: 'blur(8px)',
          }}
          onFocus={(e) => (e.target.style.borderColor = '#a78bfa')}
          onBlur={(e) => (e.target.style.borderColor = 'transparent')}
        />
      </div>

      {/* Disabled Fields */}
      {[
        { label: 'Email', value: user.email },
        { label: 'Enrollment No.', value: user.enrollmentNumber },
        { label: 'Mobile', value: user.mobile },
        { label: 'Role', value: user.role },
      ].map((item) => (
        <div key={item.label}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#a78bfa' }}>
            {item.label}
          </label>
          <input
            type="text"
            value={item.value || ''}
            disabled
            style={{
              width: '100%',
              padding: '14px 18px',
              borderRadius: '16px',
              border: 'none',
              background: 'rgba(255,255,255,0.1)',
              color: '#cbd5e1',
              fontSize: '16px',
              backdropFilter: 'blur(8px)',
            }}
          />
        </div>
      ))}

      {/* Branch */}
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#a78bfa' }}>
          Branch
        </label>
        <input
          type="text"
          name="branch"
          value={formData.branch}
          onChange={handleInputChange}
          placeholder="e.g. Computer Science"
          style={{
            width: '100%',
            padding: '14px 18px',
            borderRadius: '16px',
            border: '2px solid transparent',
            background: 'rgba(255,255,255,0.08)',
            color: '#e0e7ff',
            fontSize: '16px',
            outline: 'none',
            transition: 'all 0.3s',
          }}
          onFocus={(e) => (e.target.style.borderColor = '#a78bfa')}
          onBlur={(e) => (e.target.style.borderColor = 'transparent')}
        />
      </div>

      {/* Semester */}
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#a78bfa' }}>
          Semester
        </label>
        <select
          name="semester"
          value={formData.semester}
          onChange={handleInputChange}
          style={{
            width: '100%',
            padding: '14px 18px',
            borderRadius: '16px',
            border: '2px solid transparent',
            background: 'rgba(255,255,255,0.08)',
            color: '#e0e7ff',
            fontSize: '16px',
            outline: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s',
          }}
          onFocus={(e) => (e.target.style.borderColor = '#a78bfa')}
        >
          <option value="" disabled>
            Select Semester
          </option>
          {[...Array(10)].map((_, i) => (
            <option key={i + 1} value={`Semester-${i + 1}`}>
              Semester {i + 1}
            </option>
          ))}
        </select>
      </div>

      {/* City */}
      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#a78bfa' }}>
          City
        </label>
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleInputChange}
          placeholder="e.g. Mumbai"
          style={{
            width: '100%',
            padding: '14px 18px',
            borderRadius: '16px',
            border: '2px solid transparent',
            background: 'rgba(255,255,255,0.08)',
            color: '#e0e7ff',
            fontSize: '16px',
            outline: 'none',
            transition: 'all 0.3s',
          }}
          onFocus={(e) => (e.target.style.borderColor = '#a78bfa')}
          onBlur={(e) => (e.target.style.borderColor = 'transparent')}
        />
      </div>
    </div>

    {/* FOOTER */}
    <div
      style={{
        padding: '24px 32px',
        background: 'rgba(30, 27, 75, 0.6)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(167,139,250,0.2)',
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
      }}
    >
      <button
        onClick={saveInformation}
        disabled={loading}
        style={{
          padding: '14px 40px',
          borderRadius: '50px',
          border: 'none',
          background: loading ? '#64748b' : 'linear-gradient(135deg, #667eea, #764ba2)',
          color: 'white',
          fontSize: '17px',
          fontWeight: '700',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 10px 30px rgba(102,126,234,0.4)',
          transition: 'all 0.3s',
          minWidth: '140px',
        }}
      >
        {loading ? 'Saving...' : 'Save Changes'}
      </button>

      <button
        onClick={closeModal}
        style={{
          padding: '14px 40px',
          borderRadius: '50px',
          border: '2px solid #f87171',
          background: 'transparent',
          color: '#f87171',
          fontSize: '17px',
          fontWeight: '700',
          cursor: 'pointer',
          transition: 'all 0.3s',
          minWidth: '140px',
        }}
        onMouseEnter={(e) => (e.target.style.background = 'rgba(248,113,113,0.1)')}
        onMouseLeave={(e) => (e.target.style.background = 'transparent')}
      >
        Cancel
      </button>
    </div>
  </div>
);
}
export default EditModal;