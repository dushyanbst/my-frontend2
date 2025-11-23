import React, { useEffect, useState } from "react";
import Loading from "../../Components/Loading";
import Lottie from "lottie-react";
import phoneAnimation from "../../assets/images/PhoneAnimation.json";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../../redux/features/login/authAction";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  console.log("Login component rendered");

  const dispatch = useDispatch();
  const { loading, token, error } = useSelector((state) => state.auth);
  console.log("Auth state:", { loading, token, error });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === "") {
      toast.error("Email, Username or Enrollment is required", {
        position: "bottom-right",
        className: "foo-bar",
      });
    } else if (!password) {
      toast.error("Password is required", {
        position: "bottom-right",
        className: "foo-bar",
      });
    } else {
      // dispatch(loginUser({ email, password }));
      // console.log("Login form submitted with:", { email, password });

   dispatch(loginUser({ email, password }))
  .unwrap()
  .then((res) => {
    console.log("Login response:", res);
    // Save user info to localStorage
    localStorage.setItem("user", JSON.stringify({
      _id: res._id,
      name: res.name,
      username: res.username,
      email: res.email,
      role: res.role
    }));
    // Save token separately
    // localStorage.setItem("token", res.token);
    
   // localStorage.setItem("token", res.token); // already kar rahe ho
// localStorage.setItem("user", JSON.stringify({
//   _id: res._id,
//   name: res.name,
//   email: res.email,
//   username: res.username,
//   role: res.role
// }));

    navigate("/feed");
  })
  .catch((err) => {
    console.error("Login failed:", err);
    toast.error(err);
  });


    }
  };

  useEffect(() => {
     console.log("Login token:", token);
     console.log("hello");
    if (token) {
     const hello= localStorage.setItem("user", JSON.stringify(token.user));
     console.log("Saved user to localStorage:", hello);
      navigate("/feed");
    }

    if (error) {
      console.log(error);
      toast.error(error, {
        position: "bottom-right",
        className: "foo-bar",
      });
    }
  }, [token, error, navigate]);
//   console.log("just before use effect")
//   useEffect(() => {
//   console.log("Login auth state: unde the useeffect", { token, error });

//   if (token && token.user) {
//     // Save user safely
//     console.log("Login successful, saving user to localStorage:", token.user);
//     localStorage.setItem("user", JSON.stringify(token.user));
    
//     navigate("/feed"); // ya chat ke liye redirect
//     console.log("User saved to localStorage");
//     console.log("Saved user to localStorage:", token.user);
//   }

//   if (error) {
//     console.log("Login error:", error);
//     toast.error(error);
//   }
// }, [token, error, navigate]);


   return (
//     <div className="h-screen w-full 2xl:px-24 flex items-center bg-white">
//       {loading ? (
//         <Loading />
//       ) : (
//         <div className="md:h-4/5  w-full px-10 flex md:flex-row md:gap-0 gap-2 flex-col-reverse">
//           <div className="md:w-1/2 h-full flex flex-col justify-center items-center">
//             <div className="w-[80%] mx-auto">
//               <Lottie animationData={phoneAnimation} />
//             </div>
//             <h1 className="text-4xl font-bold">Campus Link</h1>
//             <p className="font-extrabold text-xl text-slate-900">
//               Join Us Today
//             </p>
//           </div>
//           <div className="h-full w-1/2 border-l-[1px] border-zinc-200 flex flex-col justify-center items-center gap-3">
//             <form
//               onSubmit={handleSubmit}
//               className="h-4/5 w-1/2 rounded-sm border-zinc-200 border-[1px] flex flex-col items-center justify-center gap-5"
//             >
//               <input
//                 type="text"
//                 className="bg-zinc-100 border-zinc-400 border-[1px] outline-none w-4/5 h-8 rounded-md md:text-sm text-xs text-gray-800 pl-2 font-sans"
//                 placeholder="Enter Email"
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//               <input
//                 type="text"
//                 className="bg-zinc-100 border-zinc-400 border-[1px] outline-none w-4/5 h-8 rounded-md text-sm text-gray-800 pl-2  font-sans"
//                 placeholder="Enter Password hello"
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//               <button
//                 type="submit"
//                 className="w-4/5 h-8 rounded-md text-sm bg-slate-800 text-white hover:bg-slate-700 active:scale-95"
//               >
//                 Log in
//               </button>
//               <div className="w-4/5 flex items-center justify-center">
//                 <div className="bg-zinc-300 h-[1px] w-[43%]"></div>
//                 <p className="p-3 font-sans text-zinc-400 text-xs">OR</p>
//                 <div className="bg-zinc-300 h-[1px] w-[43%]"></div>
//               </div>
//               <a
//                 href="/reset-password"
//                 className="text-sky-600 font-serif text-xs"
//               >
//                 Forgot Password?
//               </a>
//             </form>
//             <div className="w-1/2 h-[10%] border-[1px] border-zinc-300 rounded-sm flex items-center justify-center">
//               <p className="font-sans text-sm">
//                 Don't have an account?{" "}
//                 <a href="/register" className="text-sky-600">
//                   Sign up
//                 </a>
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };
//import React, { useState } from 'react';




    <>
      {/* Inline CSS - bas copy paste kar do */}
      <style jsx>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
        .container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(0,0,0,0.2);
          max-width: 1100px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 768px) {
          .card { grid-template-columns: 1fr; }
          .left { order: 2; padding: 40px 20px !important; }
        }
        .left {
          background: #f8fafc;
          padding: 60px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .illustration {
          position: relative;
          width: 280px;
          height: 280px;
          margin-bottom: 30px;
        }
        .books-stack {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
        }
        .book {
          width: 160px;
          height: 44px;
          background: #ff6b6b;
          margin: 6px 0;
          border-radius: 6px;
          box-shadow: 0 6px 12px rgba(0,0,0,0.1);
        }
        .book:nth-child(1) { background: #4ecdc4; transform: rotate(-6deg); }
        .book:nth-child(2) { background: #45b7d1; transform: rotate(4deg); }
        .book:nth-child(3) { background: #f9ca24; transform: rotate(-3deg); }
        .apple {
          position: absolute;
          width: 46px; height: 46px;
          background: #e74c3c;
          border-radius: 50%;
          top: -10px; left: 40px;
        }
        .apple::before {
          content: '';
          position: absolute;
          width: 14px; height: 18px;
          background: #27ae60;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          top: -8px; left: 16px;
          transform: rotate(-30deg);
        }
        .leaf { 
          position: absolute; 
          width: 56px; height: 56px; 
          background: #1dd1a1; 
          border-radius: 0 100% 0 100%; 
          transform: rotate(45deg);
        }
        .leaf:nth-child(1) { top: 60px; left: 10px; }
        .leaf:nth-child(2) { top: 90px; right: 20px; transform: rotate(120deg); }
        .floating {
          position: absolute;
          font-size: 36px;
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .pencil { top: 20px; right: 30px; animation-delay: 0s; }
        .note { top: 180px; right: 10px; animation-delay: 2s; }
        .diploma { bottom: 40px; right: 40px; animation-delay: 4s; transform: rotate(-15deg); }

        .right {
          padding: 60px 50px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: white;
        }
        .form-title {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #1e293b;
        }
        .form-subtitle {
          color: #64748b;
          margin-bottom: 40px;
        }
        input {
          width: 100%;
          padding: 14px 16px;
          margin-bottom: 16px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          font-size: 16px;
          background: #f8fafc;
          transition: all 0.3s;
        }
        input:focus {
          outline: none;
          border-color: #667eea;
          background: white;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
        }
        .login-btn {
          width: 100%;
          padding: 14px;
          background: #1e293b;
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }
        .login-btn:hover {
          background: #0f172a;
          transform: translateY(-2px);
        }
        .or {
          display: flex;
          align-items: center;
          margin: 24px 0;
          color: #94a3b8;
        }
        .or::before, .or::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e2e8f0;
          margin: 0 16Publishing;
        }
        .link { color: #667eea; text-decoration: none; font-weight: 500; }
        .signup-box {
          text-align: center;
          padding: 20px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #f8fafc;
          margin-top: 20px;
        }
      `}</style>

      <div className="container">
        <div className="card">
          {/* Left Side - Illustration */}
          <div className="left">
            <div className="illustration">
              <div className="apple"></div>
              <div className="leaf"></div>
              <div className="leaf"></div>
              <div className="books-stack">
                <div className="book"></div>
                <div className="book"></div>
                <div className="book"></div>
              </div>
              <div className="floating pencil">Pencil</div>
              <div className="floating note">Note</div>
              <div className="floating diploma">Diploma</div>
            </div>
            <h1 style={{ fontSize: '42px', fontWeight: '800', color: '#1e293b' }}>Campus Link</h1>
            <p style={{ fontSize: '22px', fontWeight: '600', color: '#475569', marginTop: '10px' }}>
              Join the Community Today
            </p>
          </div>

          {/* Right Side - Login Form */}
          <div className="right">
            <h2 className="form-title">Login to Continue</h2>
            <p className="form-subtitle">Welcome back! Please enter your details</p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="login-btn">
                {loading ? "Logging in..." : "Log In"}
              </button>

              <div className="or">OR</div>

              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <a href="/reset-password" className="link">Forgot Password?</a>
              </div>

              <div className="signup-box">
                Don't have an account?{' '}
                <a href="/register" className="link" style={{ fontWeight: '600' }}>
                  Sign Up
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
//export default Login;
