// // import React, { useEffect, useState } from "react";
// // import API from "../../Services/API";
// // import "./AdminPanel.css";
// // import { MdDone } from "react-icons/md";
// // import { RxCross2 } from "react-icons/rx";
// // import { toast } from "react-toastify";
// // import { useNavigate } from "react-router-dom";

// // const AdminPanel = () => {
// //   const [userData, setUserData] = useState([]);
// //   const navigate = useNavigate();
// //   useEffect(() => {
// //     const token = localStorage.getItem("token");
// //     if (!token) {
// //       return navigate("/");
// //     }

// //     const fetchData = async () => {
// //       try {
// //         const res = await API.get("/admin/pending-for-approval");
// //         console.log(res.data);
// //         setUserData(res.data.unapprovedUser);
// //       } catch (error) {
// //         console.error("Error fetching data:", error);
// //       }
// //     };

// //     fetchData();
// //   }, []);

// //   const approveUser = async (id, email) => {
// //     if (window.confirm(`Do you want to approve with ${email}?`)) {
// //       try {
// //         toast.success("user approved successfully");
// //         setUserData(userData.filter((user) => user._id !== id));
// //         const res = await API.post("/admin/approve-user", { id, email });
// //       } catch (error) {
// //         console.error("Error approving user:", error);
// //       }
// //     }
// //   };

// //   const rejectUser = async (id, email) => {
// //     if (window.confirm(`Do you want to reject with ${email}?`)) {
// //       try {
// //         toast.success("user rejected successfully");
// //         setUserData(userData.filter((user) => user._id !== id));
// //         const res = await API.post("/admin/reject-user", { id, email });
// //       } catch (error) {
// //         console.error("Error approving user:", error);
// //       }
// //     }
// //   };

// //   return (
// //     <>
// //       <h3 className="heading">List of Unapproved Users</h3>
// //       <table className="users-table">
// //         <thead>
// //           <tr className="schema">
// //             <th className="table-heading">SN</th>
// //             <th className="table-heading" style={{ paddingLeft: "0px" }}>
// //               Email
// //             </th>
// //             <th className="table-heading">Enrollment</th>
// //             <th className="table-heading">Mobile</th>
// //             <th className="table-heading">Name</th>
// //             <th className="table-heading">Role</th>
// //             <th className="table-heading">Semester</th>
// //             <th className="table-heading">Username</th>
// //             <th className="table-heading">Id</th>
// //             <th className="table-heading">Actions</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {userData.map((data, index) => (
// //             <tr key={data._id} className="user-row-data">
// //               <td>{index + 1}</td>
// //               <td>{data.email}</td>
// //               <td>{data.enrollmentNumber}</td>
// //               <td>{data.mobile}</td>
// //               <td>{data.name}</td>
// //               <td>{data.role}</td>
// //               <td>{data.semester}</td>
// //               <td>{data.username}</td>
// //               <td>{data._id}</td>
// //               <td>
// //                 <div className="button-group">
// //                   <button
// //                     className="admin-btn"
// //                     onClick={() => approveUser(data._id, data.email)}
// //                     style={{
// //                       backgroundColor: "rgb(89, 236, 59)",
// //                       color: "black",
// //                     }}
// //                   >
// //                     <MdDone />
// //                   </button>
// //                   <button
// //                     className="admin-btn"
// //                     onClick={() => rejectUser(data._id, data.email)}
// //                     style={{
// //                       backgroundColor: "rgb(245, 67, 67)",
// //                       color: "white",
// //                     }}
// //                   >
// //                     <RxCross2 />
// //                   </button>
// //                 </div>
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </>
// //   );
// // };

// // export default AdminPanel;
// import React, { useEffect, useState } from "react";
// import API from "../../Services/API";
// import "./AdminPanel.css";
// import { MdDone } from "react-icons/md";
// import { RxCross2 } from "react-icons/rx";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const AdminPanel = () => {
//   const [userData, setUserData] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Hardcoded admin login check
//     const admin = localStorage.getItem("admin");
//     if (!admin) return navigate("/");

//     // Fetch unapproved users from backend
//     const fetchData = async () => {
//       try {
//         const res = await API.get("/admin/pending-for-approval");
//         setUserData(res.data.unapprovedUser);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   const approveUser = async (id, email) => {
//     if (window.confirm(`Do you want to approve ${email}?`)) {
//       try {
//         toast.success("User approved successfully");
//         setUserData(userData.filter((user) => user._id !== id));
//         await API.post("/admin/approve-user", { id, email });
//       } catch (error) {
//         console.error("Error approving user:", error);
//       }
//     }
//   };

//   const rejectUser = async (id, email) => {
//     if (window.confirm(`Do you want to reject ${email}?`)) {
//       try {
//         toast.success("User rejected successfully");
//         setUserData(userData.filter((user) => user._id !== id));
//         await API.post("/admin/reject-user", { id, email });
//       } catch (error) {
//         console.error("Error rejecting user:", error);
//       }
//     }
//   };

//   return (
//     <>
//       <h3 className="heading">List of Unapproved Users</h3>
//       <table className="users-table">
//         <thead>
//           <tr className="schema">
//             <th>SN</th>
//             <th>Email</th>
//             <th>Enrollment</th>
//             <th>Mobile</th>
//             <th>Name</th>
//             <th>Role</th>
//             <th>Semester</th>
//             <th>Username</th>
//             <th>Id</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {userData.map((data, index) => (
//             <tr key={data._id}>
//               <td>{index + 1}</td>
//               <td>{data.email}</td>
//               <td>{data.enrollmentNumber}</td>
//               <td>{data.mobile}</td>
//               <td>{data.name}</td>
//               <td>{data.role}</td>
//               <td>{data.semester}</td>
//               <td>{data.username}</td>
//               <td>{data._id}</td>
//               <td>
//                 <div className="button-group">
//                   <button
//                     className="admin-btn"
//                     onClick={() => approveUser(data._id, data.email)}
//                     style={{ backgroundColor: "rgb(89, 236, 59)", color: "black" }}
//                   >
//                     <MdDone />
//                   </button>

//                   <button
//                     className="admin-btn"
//                     onClick={() => rejectUser(data._id, data.email)}
//                     style={{ backgroundColor: "rgb(245, 67, 67)", color: "white" }}
//                   >
//                     <RxCross2 />
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </>
//   );
// };

// export default AdminPanel;

import React, { useEffect, useState } from "react";
import API from "../../Services/API";
import { MdDone, MdClose } from "react-icons/md";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) return navigate("/");

    const fetchData = async () => {
      try {
        const res = await API.get("/admin/pending-for-approval");
        setUserData(res.data.unapprovedUser || []);
      } catch (error) {
        toast.error("Failed to fetch users");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const approveUser = async (id, email, name) => {
    if (window.confirm(`Approve ${name} (${email})?`)) {
      try {
        await API.post("/admin/approve-user", { id, email });
        toast.success(`${name} approved!`);
        setUserData(prev => prev.filter(user => user._id !== id));
      } catch (error) {
        toast.error("Approval failed");
      }
    }
  };

  const rejectUser = async (id, email, name) => {
    if (window.confirm(`Reject ${name} (${email})?`)) {
      try {
        await API.post("/admin/reject-user", { id, email });
        toast.success(`${name} rejected`);
        setUserData(prev => prev.filter(user => user._id !== id));
      } catch (error) {
        toast.error("Rejection failed");
      }
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3a 100%)',
      color: '#e0e7ff',
      fontFamily: "'Segoe UI', sans-serif",
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: '800',
            background: 'linear-gradient(to right, #c4b5fd, #a78bfa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0 0 16px'
          }}>
            Admin Dashboard
          </h1>
          <p style={{ fontSize: '20px', color: '#94a3b8' }}>
            Manage Pending User Approvals
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '24px',
            padding: '40px'
          }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{
                height: '200px',
                background: 'rgba(167,139,250,0.1)',
                borderRadius: '20px',
                backdropFilter: 'blur(10px)',
                animation: 'pulse 1.5s infinite'
              }}></div>
            ))}
          </div>
        )}

        {/* No Users */}
        {!loading && userData.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '100px 20px',
            background: 'rgba(30, 27, 75, 0.4)',
            borderRadius: '32px',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(167,139,250,0.2)'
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
              <MdDone size={60} color="white" />
            </div>
            <h2 style={{ fontSize: '32px', margin: '0 0 16px', color: '#a78bfa' }}>
              All Clear!
            </h2>
            <p style={{ fontSize: '18px', color: '#94a3b8' }}>
              No pending approvals at the moment
            </p>
          </div>
        )}

        {/* Users Grid */}
        {!loading && userData.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
            gap: '28px'
          }}>
            {userData.map((user, index) => (
              <div
                key={user._id}
                style={{
                  background: 'rgba(30, 27, 75, 0.7)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '24px',
                  padding: '28px',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
                  border: '1px solid rgba(167,139,250,0.3)',
                  transition: 'all 0.4s',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {/* Glow Border Effect */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, height: '4px',
                  background: 'linear-gradient(90deg, #a78bfa, #667eea)',
                  borderRadius: '24px 24px 0 0'
                }}></div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div>
                    <h3 style={{
                      fontSize: '24px',
                      fontWeight: '700',
                      margin: '0 0 8px',
                      color: '#c4b5fd'
                    }}>
                      {user.name}
                    </h3>
                    <p style={{ color: '#94a3b8', margin: '4px 0' }}>
                      @{user.username || 'user'}
                    </p>
                  </div>
                  <div style={{
                    background: '#1e293b',
                    padding: '8px 16px',
                    borderRadius: '50px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#a78bfa'
                  }}>
                    #{index + 1}
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  margin: '20px 0',
                  fontSize: '15px'
                }}>
                  <div>
                    <p style={{ color: '#64748b', margin: '0 0 4px' }}>Email</p>
                    <p style={{ color: '#e0e7ff', fontWeight: '600' }}>{user.email}</p>
                  </div>
                  <div>
                    <p style={{ color: '#64748b', margin: '0 0 4px' }}>Enrollment</p>
                    <p style={{ color: '#e0e7ff', fontWeight: '600' }}>{user.enrollmentNumber}</p>
                  </div>
                  <div>
                    <p style={{ color: '#64748b', margin: '0 0 4px' }}>Mobile</p>
                    <p style={{ color: '#e0e7ff', fontWeight: '600' }}>{user.mobile || '—'}</p>
                  </div>
                  <div>
                    <p style={{ color: '#64748b', margin: '0 0 4px' }}>Branch • Semester</p>
                    <p style={{ color: '#e0e7ff', fontWeight: '600' }}>
                      {user.branch} • {user.semester}
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: '24px', display: 'flex', gap: '16px' }}>
                  <button
                    onClick={() => approveUser(user._id, user.email, user.name)}
                    style={{
                      flex: 1,
                      padding: '16px',
                      borderRadius: '16px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      color: 'white',
                      fontWeight: '700',
                      fontSize: '16px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      boxShadow: '0 10px 25px rgba(16,185,129,0.4)',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    <MdDone size={22} /> Approve
                  </button>

                  <button
                    onClick={() => rejectUser(user._id, user.email, user.name)}
                    style={{
                      flex: 1,
                      padding: '16px',
                      borderRadius: '16px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      color: 'white',
                      fontWeight: '700',
                      fontSize: '16px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      boxShadow: '0 10px 25px rgba(239,68,68,0.4)',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    <MdClose size={22} /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pulse Animation */}
      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

export default AdminPanel;