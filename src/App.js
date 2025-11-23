// // App.js
// import { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import PublicRoute from "./Components/Routes/PublicRoutes";
// import ProtectedRoute from "./Components/Routes/ProtectedRoutes";
// //Pages
// import HomePage from "./Pages/HomePage";
// import InvalidRoute from "./Pages/InvalidRoute";
// //  Pages/Auth
// import Login from "./Pages/Auth/Login";
// import Registration from "./Pages/Auth/Registration";
// import OtpVerification from "./Pages/Auth/OtpVerification";
// import ForgotPassword from "./Pages/Auth/ForgotPassword";
// //  Pages/Notes
// import Courses from "./Pages/Notes/Courses";
// import Semesters from "./Pages/Notes/Semesters";
// import Subjects from "./Pages/Notes/Subjects";
// import NotesList from "./Pages/Notes/NotesList";
// import ProfilePage from "./Pages/Profile/ProfilePage";
// import AdminLogin from "./Pages/Admin/AdminLogin";
// import AdminPanel from "./Pages/Admin/AdminPanel";
// import UserProfile from "./Pages/OtherProfile/UserProfile.js";
// import Connection from "./Pages/Connect/Connection.js";
// import TextFeed from "./Pages/LiveFeed/TextFeed.js";
// import Chat from "./Pages/Chat/Chat";
// import JobsPage from './Pages/jobs/jobspages.js';
// function App() {

// // const [currentUser, setCurrentUser] = useState(null);

// //   // Load currentUser from localStorage safely
// //   useEffect(() => {
// //     const userData = localStorage
// //     if (userData && userData !== "undefined") {
// //       try {
// //         setCurrentUser(JSON.parse(userData));
// //       } catch (e) {
// //         console.error("Error parsing user from localStorage:", e);
// //         setCurrentUser(null);
// //       }
// //     }
// //   }, []);

// // console.log(localStorage)
// // const [currentUser, setCurrentUser] = useState(null);

// // useEffect(() => {
// //   const userData = localStorage;
// //   if (userData && userData !== "undefined") {
// //     setCurrentUser(userData);
// //   }
// // }, []);

// // console.log("Current User in App:", currentUser);
// const [currentUser, setCurrentUser] = useState(null);
// useEffect(() => {
//   const userData = localStorage.getItem("user");
//   if (userData && userData !== "undefined") {
//     try {
//       const user = JSON.parse(userData);
//       setCurrentUser(user); // ye correctly state update karega
//     } catch (e) {
//       console.error("Error parsing user from localStorage:", e);
//       setCurrentUser(null);
//     }
//   }
// }, []);

// // Alag useEffect me log karo jab state update ho jaye
// useEffect(() => {
//   console.log("Current User after state update: app.js", currentUser);
// }, [currentUser]);


//   return (
//     <>
//    <Route path="/jobs" element={<JobsPage />} />

//       <ToastContainer />
//       <Router>
//         <Routes>
//           {/* Public routes like Login/Register */}

//           <Route path="/jobs"
//            element={
//           <PublicRoute>
//                <JobsPage />
//               </PublicRoute>
          
//   }/>
//           <Route
//             path="/"
//             element={
//               <PublicRoute>
//                 <Login />
//               </PublicRoute>
//             }
//           />
//           <Route
//             path="/register"
//             element={
//               <PublicRoute>
//                 <Registration />
//               </PublicRoute>
//             }
//           />
//           <Route
//             path="/register/otp/otp-verification"
//             element={
//               <PublicRoute>
//                 <OtpVerification />
//               </PublicRoute>
//             }
//           />
//           <Route
//             path="/reset-password"
//             element={
//               <PublicRoute>
//                 <ForgotPassword />
//               </PublicRoute>
//             }
//           />
//           {/* Protected routes like Home */}
//           <Route
//             path="/feed"
//             element={
//               <ProtectedRoute>
//                 <HomePage />
//               </ProtectedRoute>
//             }
//           />
//           {/* Parameterized Routes for Notes */}
//           <Route
//             path="/notes/courses"
//             element={
//               <ProtectedRoute>
//                 <Courses />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/user/live-feed"
//             element={
//               <ProtectedRoute>
//                 <TextFeed />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/user/connections"
//             element={
//               <ProtectedRoute>
//                 <Connection />
//               </ProtectedRoute>
//             }
//           />
//             <Route
//             path="/:userid/chat"
//             element={
//               <ProtectedRoute>
//                 {currentUser ? <Chat currentUser={currentUser} /> : <div>Loading...</div>}
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/notes/courses/:courseId/semesters"
//             element={
//               <ProtectedRoute>
//                 <Semesters />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/notes/courses/:courseId/semesters/:semesterId/subjects"
//             element={
//               <ProtectedRoute>
//                 <Subjects />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/notes/courses/:courseId/semesters/:semesterId/subjects/:subjectId/notes"
//             element={
//               <ProtectedRoute>
//                 <NotesList />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/profile/:profileId"
//             element={
//               <ProtectedRoute>
//                 <ProfilePage />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/:userId"
//             element={
//               <ProtectedRoute>
//                 <UserProfile />
//               </ProtectedRoute>
//             }
//           />
//           <Route path="/admin/login" element={<AdminLogin />} />
//           <Route path="/admin/adminpanel" element={<AdminPanel />} />
//           {/* Catch-all Route */}
//           <Route path="*" element={<InvalidRoute />} />
//         </Routes>
//       </Router>
//     </>
//   );
// }

// export default App;

// // import { useState, useEffect } from "react";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import { ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css";
// // import PublicRoute from "./Components/Routes/PublicRoutes";
// // import ProtectedRoute from "./Components/Routes/ProtectedRoutes";

// // // Pages
// // import HomePage from "./Pages/HomePage";
// // import InvalidRoute from "./Pages/InvalidRoute";
// // import Login from "./Pages/Auth/Login";
// // import Registration from "./Pages/Auth/Registration";
// // import OtpVerification from "./Pages/Auth/OtpVerification";
// // import ForgotPassword from "./Pages/Auth/ForgotPassword";
// // import Courses from "./Pages/Notes/Courses";
// // import Semesters from "./Pages/Notes/Semesters";
// // import Subjects from "./Pages/Notes/Subjects";
// // import NotesList from "./Pages/Notes/NotesList";
// // import ProfilePage from "./Pages/Profile/ProfilePage";
// // import UserProfile from "./Pages/OtherProfile/UserProfile";
// // import Connection from "./Pages/Connect/Connection";
// // import TextFeed from "./Pages/LiveFeed/TextFeed";
// // import AdminLogin from "./Pages/Admin/AdminLogin";
// // import AdminPanel from "./Pages/Admin/AdminPanel";
// // import Chat from "./Pages/Chat/Chat";

// // function App() {
// //   const [currentUser, setCurrentUser] = useState(null);

// //   // Load currentUser from localStorage safely
// //   useEffect(() => {
// //     const userData = localStorage.getItem("user");
// //     if (userData && userData !== "undefined") {
// //       try {
// //         setCurrentUser(JSON.parse(userData));
// //       } catch (e) {
// //         console.error("Error parsing user from localStorage:", e);
// //         setCurrentUser(null);
// //       }
// //     }
// //   }, []);

// //   return (
// //     <>
// //       <ToastContainer />
// //       <Router>
// //         <Routes>
// //           {/* Public Routes */}
// //           <Route
// //             path="/"
// //             element={
// //               <PublicRoute>
// //                 <Login />
// //               </PublicRoute>
// //             }
// //           />
// //           <Route
// //             path="/register"
// //             element={
// //               <PublicRoute>
// //                 <Registration />
// //               </PublicRoute>
// //             }
// //           />
// //           <Route
// //             path="/register/otp/otp-verification"
// //             element={
// //               <PublicRoute>
// //                 <OtpVerification />
// //               </PublicRoute>
// //             }
// //           />
// //           <Route
// //             path="/reset-password"
// //             element={
// //               <PublicRoute>
// //                 <ForgotPassword />
// //               </PublicRoute>
// //             }
// //           />

// //           {/* Protected Routes */}
// //           <Route
// //             path="/feed"
// //             element={
// //               <ProtectedRoute>
// //                 <HomePage />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/notes/courses"
// //             element={
// //               <ProtectedRoute>
// //                 <Courses />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/notes/courses/:courseId/semesters"
// //             element={
// //               <ProtectedRoute>
// //                 <Semesters />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/notes/courses/:courseId/semesters/:semesterId/subjects"
// //             element={
// //               <ProtectedRoute>
// //                 <Subjects />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/notes/courses/:courseId/semesters/:semesterId/subjects/:subjectId/notes"
// //             element={
// //               <ProtectedRoute>
// //                 <NotesList />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/user/live-feed"
// //             element={
// //               <ProtectedRoute>
// //                 <TextFeed />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/user/connections"
// //             element={
// //               <ProtectedRoute>
// //                 <Connection />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/profile/:profileId"
// //             element={
// //               <ProtectedRoute>
// //                 <ProfilePage />
// //               </ProtectedRoute>
// //             }
// //           />
// //           <Route
// //             path="/:userId"
// //             element={
// //               <ProtectedRoute>
// //                 <UserProfile />
// //               </ProtectedRoute>
// //             }
// //           />

// //           {/* Chat Route */}
// //           <Route
// //             path="/:userid/chat"
// //             element={
// //               <ProtectedRoute>
// //                 {currentUser ? <Chat currentUser={currentUser} /> : <div>Loading...</div>}
// //               </ProtectedRoute>
// //             }
// //           />

// //           {/* Admin Routes */}
// //           <Route path="/admin/login" element={<AdminLogin />} />
// //           <Route path="/admin/adminpanel" element={<AdminPanel />} />

// //           {/* Catch-all */}
// //           <Route path="*" element={<InvalidRoute />} />
// //         </Routes>
// //       </Router>
// //     </>
// //   );
// // }

// // export default App;

// src/App.js
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PublicRoute from "./Components/Routes/PublicRoutes";
import ProtectedRoute from "./Components/Routes/ProtectedRoutes";

// Pages Import
import HomePage from "./Pages/HomePage";
import InvalidRoute from "./Pages/InvalidRoute";
import Login from "./Pages/Auth/Login";
import Registration from "./Pages/Auth/Registration";
import OtpVerification from "./Pages/Auth/OtpVerification";
import ForgotPassword from "./Pages/Auth/ForgotPassword";
import Courses from "./Pages/Notes/Courses";
import Semesters from "./Pages/Notes/Semesters";
import Subjects from "./Pages/Notes/Subjects";
import NotesList from "./Pages/Notes/NotesList";
import ProfilePage from "./Pages/Profile/ProfilePage";
import UserProfile from "./Pages/OtherProfile/UserProfile.js";
import Connection from "./Pages/Connect/Connection.js";
import TextFeed from "./Pages/LiveFeed/TextFeed.js";
import Chat from "./Pages/Chat/Chat";
import AdminLogin from "./Pages/Admin/AdminLogin";
import AdminPanel from "./Pages/Admin/AdminPanel";

// JOBS PAGE IMPORT
import JobsPage from './Pages/jobs/jobspages.js';   // ← yeh line upar add kar de

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData && userData !== "undefined") {
      try {
        setCurrentUser(JSON.parse(userData));
      } catch (e) {
        console.error("Error parsing user:", e);
      }
    }
  }, []);

  useEffect(() => {
    console.log("Current User:", currentUser);
  }, [currentUser]);

  return (
    <>
      <ToastContainer />
      <Router>
        <Routes>

          {/* YE SABSE UPAR LIKH DE — JOBS PAGE PUBLIC HAI */}
          <Route path="/jobs" element={<JobsPage />} />

          {/* BAaki sab routes neeche — order matter karta hai */}
          <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Registration /></PublicRoute>} />
          <Route path="/register/otp/otp-verification" element={<PublicRoute><OtpVerification /></PublicRoute>} />
          <Route path="/reset-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

          {/* Protected Routes */}
          <Route path="/feed" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
          <Route path="/notes/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
          <Route path="/user/live-feed" element={<ProtectedRoute><TextFeed /></ProtectedRoute>} />
          <Route path="/user/connections" element={<ProtectedRoute><Connection /></ProtectedRoute>} />
          
          <Route path="/:userid/chat" element={
            <ProtectedRoute>
              {currentUser ? <Chat currentUser={currentUser} /> : <div>Loading...</div>}
            </ProtectedRoute>
          } />

          <Route path="/notes/courses/:courseId/semesters" element={<ProtectedRoute><Semesters /></ProtectedRoute>} />
          <Route path="/notes/courses/:courseId/semesters/:semesterId/subjects" element={<ProtectedRoute><Subjects /></ProtectedRoute>} />
          <Route path="/notes/courses/:courseId/semesters/:semesterId/subjects/:subjectId/notes" element={<ProtectedRoute><NotesList /></ProtectedRoute>} />

          <Route path="/profile/:profileId" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/:userId" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/adminpanel" element={<AdminPanel />} />

          {/* Catch All */}
          <Route path="*" element={<InvalidRoute />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;