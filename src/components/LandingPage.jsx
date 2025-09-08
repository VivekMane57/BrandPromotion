// import React, { useState, useEffect, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { ThemeContext } from '../context/ThemeContext.jsx';
// import { Sun, Moon } from 'lucide-react';

// // Fonts array for cycling
// const fonts = [
//   'Arial, sans-serif',
//   '"Courier New", Courier, monospace',
//   '"Lucida Console", Monaco, monospace',
//   '"Times New Roman", Times, serif',
//   '"Georgia", serif',
//   '"Comic Sans MS", cursive, sans-serif',
//   '"Brush Script MT", cursive',
// ];

// // Typing effect hook
// function useTypingEffect(text, speed = 120) {
//   const [displayedText, setDisplayedText] = useState('');
//   useEffect(() => {
//     let currentIndex = 0;
//     const interval = setInterval(() => {
//       setDisplayedText(text.slice(0, currentIndex + 1));
//       currentIndex++;
//       if (currentIndex === text.length) clearInterval(interval);
//     }, speed);
//     return () => clearInterval(interval);
//   }, [text, speed]);
//   return displayedText;
// }

// const LandingPage = () => {
//   const [role, setRole] = useState(null);
//   const [currentFontIndex, setCurrentFontIndex] = useState(0);
//   const [animationPaused, setAnimationPaused] = useState(false);
//   const [mounted, setMounted] = useState(false); // Fix hydration issue
//   const navigate = useNavigate();
//   const { darkMode, toggleDarkMode } = useContext(ThemeContext);

//   const typedTagline = useTypingEffect('Start your influencer marketing journey today!');

//   // Cycle fonts every 3.5s (only on client)
//   useEffect(() => {
//     setMounted(true); // Mark mounted on client
//     const interval = setInterval(() => {
//       setCurrentFontIndex((prev) => (prev + 1) % fonts.length);
//     }, 3500);
//     return () => clearInterval(interval);
//   }, []);

//   const roles = ['client', 'promoter', 'admin'];

//   const handleLoginClick = () => {
//     if (!role) {
//       alert('Please select a role first');
//       return;
//     }
//     navigate(`/login/${role}`);
//   };

//   if (!mounted) {
//     // Render minimal content on server and initial hydration
//     return null;
//   }

//   return (
//     <div
//       className={`min-h-screen flex flex-col items-center justify-center relative overflow-hidden p-6
//         bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white
//         ${darkMode ? 'dark' : ''} transition-opacity duration-1000`}
//     >
//       {/* Animated background bubbles */}
//       <div className="absolute inset-0 -z-10">
//         {[...Array(8)].map((_, i) => (
//           <span
//             key={i}
//             role="button"
//             aria-label="Toggle bubble animation"
//             tabIndex={0}
//             onClick={() => setAnimationPaused((paused) => !paused)}
//             onKeyDown={(e) => {
//               if (e.key === 'Enter' || e.key === ' ') setAnimationPaused((paused) => !paused);
//             }}
//             className={`bubble absolute rounded-full opacity-30 bg-white ${
//               animationPaused ? 'animate-none' : i % 2 === 0 ? 'animate-bubble1' : 'animate-bubble2'
//             }`}
//             style={{
//               width: `${40 + i * 10}px`,
//               height: `${40 + i * 10}px`,
//               left: `${i * 12 + 5}%`,
//               bottom: `-${40 + i * 10}px`,
//               animationDelay: `${i * 3}s`,
//               animationDuration: `${15 + i * 5}s`,
//               cursor: 'pointer',
//             }}
//           />
//         ))}
//       </div>

//       <h1
//         key={currentFontIndex}
//         className="text-5xl sm:text-6xl font-extrabold mb-6 transition-opacity duration-1000 select-none"
//         style={{ fontFamily: fonts[currentFontIndex] }}
//       >
//         Welcome to PromoLink AI
//       </h1>

//       <p className="mb-10 text-xl italic tracking-wide max-w-lg text-white/90 min-h-[3rem] select-none">
//         {typedTagline}
//         <span className="border-r-2 border-white animate-pulse ml-1" />
//       </p>

//       <div className="flex flex-wrap justify-center space-x-4 space-y-4 sm:space-y-0 mb-10">
//         {roles.map((r) => (
//           <button
//             key={r}
//             onClick={() => setRole(r)}
//             className={`min-w-[130px] px-6 py-3 rounded-lg border-2 border-white font-semibold transition
//               focus:outline-none focus:ring-4 focus:ring-white/50
//               ${role === r ? 'bg-white text-indigo-700 shadow-lg' : 'hover:bg-white hover:text-indigo-700'}
//             `}
//             aria-pressed={role === r}
//           >
//             {r.charAt(0).toUpperCase() + r.slice(1)}
//           </button>
//         ))}
//       </div>

//       <button
//         onClick={handleLoginClick}
//         className="px-12 py-3 rounded-full bg-white text-indigo-700 font-extrabold shadow-xl hover:bg-gray-100 transition
//           focus:outline-none focus:ring-4 focus:ring-white/60"
//       >
//         Login
//       </button>

//       {/* Dark Mode Toggle */}
//       <button
//         onClick={toggleDarkMode}
//         className="mt-12 flex items-center space-x-2 bg-white bg-opacity-20 px-5 py-2 rounded-full hover:bg-opacity-40 transition
//           focus:outline-none focus:ring-2 focus:ring-white"
//         aria-label="Toggle dark mode"
//       >
//         {darkMode ? <Sun size={22} /> : <Moon size={22} />}
//         <span className="font-semibold select-none">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
//       </button>

//       {/* Bubble animations CSS */}
//       <style>
//         {`
//           @keyframes bubble1 {
//             0% { transform: translateY(0) scale(1); opacity: 0.3; }
//             50% { transform: translateY(-150px) scale(1.2); opacity: 0.6; }
//             100% { transform: translateY(0) scale(1); opacity: 0.3; }
//           }
//           @keyframes bubble2 {
//             0% { transform: translateY(0) scale(1); opacity: 0.3; }
//             50% { transform: translateY(-200px) scale(1.1); opacity: 0.5; }
//             100% { transform: translateY(0) scale(1); opacity: 0.3; }
//           }
//           .animate-bubble1 {
//             animation-name: bubble1;
//             animation-timing-function: ease-in-out;
//             animation-iteration-count: infinite;
//             animation-direction: alternate;
//           }
//           .animate-bubble2 {
//             animation-name: bubble2;
//             animation-timing-function: ease-in-out;
//             animation-iteration-count: infinite;
//             animation-direction: alternate;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default LandingPage;



// // src/components/LandingPage.jsx
// // import React, { useState, useContext } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import { ThemeContext } from '../context/ThemeContext.jsx'; // Make sure this path is correct
// // import { Sun, Moon } from 'lucide-react';

// // const LandingPage = () => {
// //   const [role, setRole] = useState(null);
// //   const navigate = useNavigate();
// //   const { darkMode, toggleDarkMode } = useContext(ThemeContext);

// //   const handleLoginClick = () => {
// //     if (!role) {
// //       alert('Please select a role first');
// //       return;
// //     }
// //     // Navigate to login page with role in the URL param
// //     navigate(`/login/${role}`);
// //   };

// //   return (
// //     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6">
// //       <h1 className="text-4xl font-bold mb-6">Welcome to PromoLink AI</h1>
// //       <p className="mb-6 text-lg max-w-md text-center">
// //         Choose your role to login and start your influencer marketing journey.
// //       </p>

// //       <div className="flex space-x-4 mb-6">
// //         {['client', 'promoter', 'admin'].map(r => (
// //           <button
// //             key={r}
// //             onClick={() => setRole(r)}
// //             className={`px-6 py-3 rounded border-2 border-white font-semibold transition ${
// //               role === r ? 'bg-white text-indigo-700' : 'hover:bg-white hover:text-indigo-700'
// //             }`}
// //           >
// //             {r.charAt(0).toUpperCase() + r.slice(1)}
// //           </button>
// //         ))}
// //       </div>

// //       <button
// //         onClick={handleLoginClick}
// //         className="px-8 py-3 rounded bg-white text-indigo-700 font-bold shadow hover:bg-gray-100"
// //       >
// //         Login
// //       </button>

// //       {/* Dark Mode Toggle */}
// //       <button
// //         onClick={toggleDarkMode}
// //         className="mt-12 flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded hover:bg-opacity-40 transition"
// //         aria-label="Toggle dark mode"
// //       >
// //         {darkMode ? <Sun size={20} /> : <Moon size={20} />}
// //         <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
// //       </button>
// //     </div>
// //   );
// // };

// // export default LandingPage;
// import React, { useState, useEffect, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { ThemeContext } from '../context/ThemeContext.jsx';
// import { Sun, Moon, User, Users, ShieldCheck, Star } from 'lucide-react';

// // Fonts array for cycling
// const fonts = [
//   'Arial, sans-serif',
//   '"Courier New", Courier, monospace',
//   '"Lucida Console", Monaco, monospace',
//   '"Times New Roman", Times, serif',
//   '"Georgia", serif',
//   '"Comic Sans MS", cursive, sans-serif',
//   '"Brush Script MT", cursive',
// ];

// // Typing effect hook
// function useTypingEffect(text, speed = 120) {
//   const [displayedText, setDisplayedText] = useState('');
//   useEffect(() => {
//     let currentIndex = 0;
//     const interval = setInterval(() => {
//       setDisplayedText(text.slice(0, currentIndex + 1));
//       currentIndex++;
//       if (currentIndex === text.length) clearInterval(interval);
//     }, speed);
//     return () => clearInterval(interval);
//   }, [text, speed]);
//   return displayedText;
// }

// const roleIcons = {
//   client: <User size={18} />,
//   promoter: <Users size={18} />,
//   admin: <ShieldCheck size={18} />,
// };

// const LandingPage = () => {
//   const [role, setRole] = useState(null);
//   const [currentFontIndex, setCurrentFontIndex] = useState(0);
//   const [animationPaused, setAnimationPaused] = useState(false);
//   const [mounted, setMounted] = useState(false);
//   const navigate = useNavigate();
//   const { darkMode, toggleDarkMode } = useContext(ThemeContext);

//   const typedTagline = useTypingEffect('Start your influencer marketing journey today!');

//   useEffect(() => {
//     setMounted(true);
//     const interval = setInterval(() => {
//       setCurrentFontIndex((prev) => (prev + 1) % fonts.length);
//     }, 3500);
//     return () => clearInterval(interval);
//   }, []);

//   const roles = ['client', 'promoter', 'admin'];

//   const handleLoginClick = () => {
//     if (!role) {
//       alert('Please select a role first');
//       return;
//     }
//     navigate(`/login/${role}`);
//   };

//   if (!mounted) {
//     return null;
//   }

//   return (
//     <div
//       className={`min-h-screen flex flex-col items-center justify-center relative overflow-hidden p-6
//         bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white
//         ${darkMode ? 'dark' : ''} transition-opacity duration-1000 select-none`}
//     >
//       {/* Floating star cluster background */}
//       <div className="absolute inset-0 -z-20 flex flex-wrap justify-center items-center opacity-10 pointer-events-none">
//         {[...Array(20)].map((_, i) => (
//           <Star
//             key={i}
//             className="text-yellow-300"
//             size={8 + Math.floor(Math.random() * 8)}
//             style={{
//               margin: '8px',
//               animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite alternate`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Animated background bubbles */}
//       <div className="absolute inset-0 -z-10">
//         {[...Array(8)].map((_, i) => (
//           <span
//             key={i}
//             role="button"
//             aria-label="Toggle bubble animation"
//             tabIndex={0}
//             onClick={() => setAnimationPaused((paused) => !paused)}
//             onKeyDown={(e) => {
//               if (e.key === 'Enter' || e.key === ' ') setAnimationPaused((paused) => !paused);
//             }}
//             className={`bubble absolute rounded-full opacity-30 bg-white cursor-pointer
//               ${animationPaused ? 'animate-none' : i % 2 === 0 ? 'animate-bubble1' : 'animate-bubble2'}`}
//             style={{
//               width: `${40 + i * 10}px`,
//               height: `${40 + i * 10}px`,
//               left: `${i * 12 + 5}%`,
//               bottom: `-${40 + i * 10}px`,
//               animationDelay: `${i * 3}s`,
//               animationDuration: `${15 + i * 5}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Heading with cycling fonts */}
//       <h1
//         key={currentFontIndex}
//         className="text-5xl sm:text-6xl font-extrabold mb-6 transition-opacity duration-1000"
//         style={{ fontFamily: fonts[currentFontIndex] }}
//       >
//         Welcome to PromoLink AI
//       </h1>

//       {/* Animated tagline with fancy underline */}
//       <p className="mb-10 text-xl italic tracking-wide max-w-lg text-white/90 min-h-[3rem] relative">
//         <span className="relative z-10">{typedTagline}</span>
//         <span
//           aria-hidden="true"
//           className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded animate-pulse"
//           style={{ opacity: 0.4 }}
//         />
//       </p>

//       {/* Role selection buttons */}
//       <div className="flex flex-wrap justify-center gap-6 mb-10">
//         {roles.map((r) => (
//           <button
//             key={r}
//             onClick={() => setRole(r)}
//             className={`flex items-center space-x-2 min-w-[130px] px-6 py-3 rounded-lg border-2 border-white font-semibold transition
//               focus:outline-none focus:ring-4 focus:ring-white/50
//               ${role === r ? 'bg-white text-indigo-700 shadow-lg' : 'hover:bg-white hover:text-indigo-700'}
//             `}
//             aria-pressed={role === r}
//             type="button"
//           >
//             {roleIcons[r]}
//             <span>{r.charAt(0).toUpperCase() + r.slice(1)}</span>
//           </button>
//         ))}
//       </div>

//       {/* Login button */}
//       <button
//         onClick={handleLoginClick}
//         className="px-12 py-3 rounded-full bg-white text-indigo-700 font-extrabold shadow-xl hover:bg-gray-100 transition
//           focus:outline-none focus:ring-4 focus:ring-white/60"
//         type="button"
//       >
//         Login
//       </button>

//       {/* Dark Mode Toggle */}
//       <button
//         onClick={toggleDarkMode}
//         className="mt-12 flex items-center space-x-2 bg-white bg-opacity-20 px-5 py-2 rounded-full hover:bg-opacity-40 transition
//           focus:outline-none focus:ring-2 focus:ring-white"
//         aria-label="Toggle dark mode"
//         type="button"
//       >
//         {darkMode ? <Sun size={22} /> : <Moon size={22} />}
//         <span className="font-semibold select-none">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
//       </button>

//       {/* Bubble animations CSS */}
//       <style>
//         {`
//           @keyframes bubble1 {
//             0% { transform: translateY(0) scale(1); opacity: 0.3; }
//             50% { transform: translateY(-150px) scale(1.2); opacity: 0.6; }
//             100% { transform: translateY(0) scale(1); opacity: 0.3; }
//           }
//           @keyframes bubble2 {
//             0% { transform: translateY(0) scale(1); opacity: 0.3; }
//             50% { transform: translateY(-200px) scale(1.1); opacity: 0.5; }
//             100% { transform: translateY(0) scale(1); opacity: 0.3; }
//           }
//           .animate-bubble1 {
//             animation-name: bubble1;
//             animation-timing-function: ease-in-out;
//             animation-iteration-count: infinite;
//             animation-direction: alternate;
//           }
//           .animate-bubble2 {
//             animation-name: bubble2;
//             animation-timing-function: ease-in-out;
//             animation-iteration-count: infinite;
//             animation-direction: alternate;
//           }

//           @keyframes twinkle {
//             0%, 100% { opacity: 1; }
//             50% { opacity: 0.3; }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// import React, { useState, useEffect, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { ThemeContext } from '../context/ThemeContext.jsx';
// import { Sun, Moon } from 'lucide-react';

// // Fonts array for cycling
// const fonts = [
//   'Arial, sans-serif',
//   '"Courier New", Courier, monospace',
//   '"Lucida Console", Monaco, monospace',
//   '"Times New Roman", Times, serif',
//   '"Georgia", serif',
//   '"Comic Sans MS", cursive, sans-serif',
//   '"Brush Script MT", cursive',
// ];

// // Typing effect hook
// function useTypingEffect(text, speed = 120) {
//   const [displayedText, setDisplayedText] = useState('');
//   useEffect(() => {
//     let currentIndex = 0;
//     const interval = setInterval(() => {
//       setDisplayedText(text.slice(0, currentIndex + 1));
//       currentIndex++;
//       if (currentIndex === text.length) clearInterval(interval);
//     }, speed);
//     return () => clearInterval(interval);
//   }, [text, speed]);
//   return displayedText;
// }

// const LandingPage = () => {
//   const [role, setRole] = useState(null);
//   const [currentFontIndex, setCurrentFontIndex] = useState(0);
//   const [animationPaused, setAnimationPaused] = useState(false);
//   const [mounted, setMounted] = useState(false); // Fix hydration issue
//   const navigate = useNavigate();
//   const { darkMode, toggleDarkMode } = useContext(ThemeContext);

//   const typedTagline = useTypingEffect('Start your influencer marketing journey today!');

//   // Cycle fonts every 3.5s (only on client)
//   useEffect(() => {
//     setMounted(true); // Mark mounted on client
//     const interval = setInterval(() => {
//       setCurrentFontIndex((prev) => (prev + 1) % fonts.length);
//     }, 3500);
//     return () => clearInterval(interval);
//   }, []);

//   const roles = ['client', 'promoter', 'admin'];

//   const handleLoginClick = () => {
//     if (!role) {
//       alert('Please select a role first');
//       return;
//     }
//     navigate(`/login/${role}`);
//   };

//   if (!mounted) {
//     // Render minimal content on server and initial hydration
//     return null;
//   }

//   return (
//     <div
//       className={`min-h-screen flex flex-col items-center justify-center relative overflow-hidden p-6
//         bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white
//         ${darkMode ? 'dark' : ''} transition-opacity duration-1000`}
//     >
//       {/* Animated background bubbles */}
//       <div className="absolute inset-0 -z-10">
//         {[...Array(8)].map((_, i) => (


//           <span
//             key={i}
//             role="button"
//             aria-label="Toggle bubble animation"
//             tabIndex={0}
//             onClick={() => setAnimationPaused((paused) => !paused)}
//             onKeyDown={(e) => {
//               if (e.key === 'Enter' || e.key === ' ') setAnimationPaused((paused) => !paused);
//             }}
//             className={`bubble absolute rounded-full opacity-30 bg-white ${
//               animationPaused ? 'animate-none' : i % 2 === 0 ? 'animate-bubble1' : 'animate-bubble2'
//             }`}
//             style={{
//               width: `${40 + i * 10}px`,
//               height: `${40 + i * 10}px`,
//               left: `${i * 12 + 5}%`,
//               bottom: `-${40 + i * 10}px`,
//               animationDelay: `${i * 3}s`,
//               animationDuration: `${15 + i * 5}s`,
//               cursor: 'pointer',
//             }}
//           />
//         ))}
//       </div>

//       <h1
//         key={currentFontIndex}
//         className="text-5xl sm:text-6xl font-extrabold mb-6 transition-opacity duration-1000 select-none"
//         style={{ fontFamily: fonts[currentFontIndex] }}
//       >
//         Welcome to PromoLink AI
//       </h1>

//       <p className="mb-10 text-xl italic tracking-wide max-w-lg text-white/90 min-h-[3rem] select-none">
//         {typedTagline}
//         <span className="border-r-2 border-white animate-pulse ml-1" />
//       </p>

//       {/* About Section */}
//       <section className="max-w-3xl text-center px-6 py-6 bg-white bg-opacity-20 rounded-lg shadow-lg mb-10">
//         <h2 className="text-3xl font-semibold mb-4 text-white">About PromoLink AI</h2>
//         <p className="text-white/90 leading-relaxed">
//           PromoLink AI is an AI-powered platform that helps brands discover, analyze, and collaborate with the most suitable promoters — influencers, celebrities, and entrepreneurs — to drive smarter and more effective marketing campaigns.
//         </p>
//       </section>

//       <div className="flex flex-wrap justify-center space-x-4 space-y-4 sm:space-y-0 mb-10">
//         {roles.map((r) => (
//           <button
//             key={r}
//             onClick={() => setRole(r)}
//             className={`min-w-[130px] px-6 py-3 rounded-lg border-2 border-white font-semibold transition
//               focus:outline-none focus:ring-4 focus:ring-white/50
//               ${role === r ? 'bg-white text-indigo-700 shadow-lg' : 'hover:bg-white hover:text-indigo-700'}`}
//             aria-pressed={role === r}
//           >
//             {r.charAt(0).toUpperCase() + r.slice(1)}
//           </button>
//         ))}
//       </div>

//       <button
//         onClick={handleLoginClick}
//         className="px-12 py-3 rounded-full bg-white text-indigo-700 font-extrabold shadow-xl hover:bg-gray-100 transition
//           focus:outline-none focus:ring-4 focus:ring-white/60"
//       >
//         Login
//       </button>

//       {/* Dark Mode Toggle */}
//       <button
//         onClick={toggleDarkMode}
//         className="mt-12 flex items-center space-x-2 bg-white bg-opacity-20 px-5 py-2 rounded-full hover:bg-opacity-40 transition
//           focus:outline-none focus:ring-2 focus:ring-white"
//         aria-label="Toggle dark mode"
//       >
//         {darkMode ? <Sun size={22} /> : <Moon size={22} />}
//         <span className="font-semibold select-none">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
//       </button>

//       {/* Bubble animations CSS */}
//       <style>
//         {`
//           @keyframes bubble1 {
//             0% { transform: translateY(0) scale(1); opacity: 0.3; }
//             50% { transform: translateY(-150px) scale(1.2); opacity: 0.6; }
//             100% { transform: translateY(0) scale(1); opacity: 0.3; }
//           }
//           @keyframes bubble2 {
//             0% { transform: translateY(0) scale(1); opacity: 0.3; }
//             50% { transform: translateY(-200px) scale(1.1); opacity: 0.5; }
//             100% { transform: translateY(0) scale(1); opacity: 0.3; }
//           }
//           .animate-bubble1 {
//             animation-name: bubble1;
//             animation-timing-function: ease-in-out;
//             animation-iteration-count: infinite;
//             animation-direction: alternate;
//           }
//           .animate-bubble2 {
//             animation-name: bubble2;
//             animation-timing-function: ease-in-out;
//             animation-iteration-count: infinite;
//             animation-direction: alternate;
//           }
//         `}
//       </style>
//     </div>
//   );
// };
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { CheckCircle, Brain, BarChart2 } from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();
  const [billing, setBilling] = useState("monthly");

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const plans = [
    {
      name: "Starter",
      price: { monthly: "₹0", yearly: "₹0" },
      features: ["Basic Discovery", "Email Support", "3 Campaigns"]
    },
    {
      name: "Pro",
      price: { monthly: "₹999", yearly: "₹9999" },
      features: ["AI Matching", "Analytics", "Unlimited Campaigns"]
    },
    {
      name: "Enterprise",
      price: { monthly: "Custom", yearly: "Custom" },
      features: ["Manager", "API Access", "Custom Reports"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-700 text-white px-4 pb-20">
      <style>{`
        @keyframes fadeColorCycle {
          0% { color: #ffffff; }
          25% { color: #ff80ab; }
          50% { color: #ffd54f; }
          75% { color: #80d8ff; }
          100% { color: #ffffff; }
        }
        .animated-heading {
          animation: fadeColorCycle 6s infinite ease-in-out;
        }
      `}</style>

      {/* HERO */}
      <div className="text-center pt-20" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl mx-auto animated-heading">
          Empowering Indian Brands with AI-Driven Influence
        </h1>
        <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto">
          PromoLink AI helps brands discover, connect, and collaborate with verified creators.
        </p>
      </div>

      {/* WHY PROMOLINK */}
      <div className="text-center my-12" data-aos="fade-up">
        <h2 className="text-3xl font-semibold mb-4">🔥 Why PromoLink AI?</h2>
        <p className="text-white/80 mb-8 max-w-2xl mx-auto">
          Smarter influencer marketing for all business sizes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-pink-500 rounded-xl p-6">
            <div className="flex items-center gap-3 text-white font-bold">
              <CheckCircle /> Verified Profiles
            </div>
            <p className="mt-2 text-white/90 text-sm">Vetted influencers with real engagement.</p>
          </div>
          <div className="bg-purple-500 rounded-xl p-6">
            <div className="flex items-center gap-3 text-white font-bold">
              <Brain /> AI Matching
            </div>
            <p className="mt-2 text-white/90 text-sm">Smart recommendations by campaign needs.</p>
          </div>
          <div className="bg-indigo-500 rounded-xl p-6">
            <div className="flex items-center gap-3 text-white font-bold">
              <BarChart2 /> Insights
            </div>
            <p className="mt-2 text-white/90 text-sm">Track reach and engagement in real time.</p>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="bg-white text-gray-800 py-12 rounded-2xl shadow-xl mx-auto max-w-6xl px-6 mt-12" data-aos="fade-up">
        <h3 className="text-2xl font-semibold text-center mb-6">🌟 What Our Users Say</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-sm">
            “PromoLink helped us 2x our ROI on influencer campaigns.”
            <br /><span className="font-bold">— Riya, D2C Brand</span>
          </blockquote>
          <blockquote className="border-l-4 border-purple-500 pl-4 italic text-sm">
            “The AI suggestions saved us hours.”
            <br /><span className="font-bold">— Vivek, Founder</span>
          </blockquote>
          <blockquote className="border-l-4 border-pink-500 pl-4 italic text-sm">
            “This is the best way to get recurring brand deals.”
            <br /><span className="font-bold">— Sagar, Creator</span>
          </blockquote>
        </div>
      </div>

      {/* PRICING PLANS */}
      <div className="py-16" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-center mb-6">💸 Simple, Transparent Pricing</h2>
        <div className="text-center mb-8">
          <button
            onClick={() => setBilling("monthly")}
            className={`px-4 py-2 rounded-l ${billing === "monthly" ? "bg-green-600" : "bg-gray-600"}`}
          >Monthly</button>
          <button
            onClick={() => setBilling("yearly")}
            className={`px-4 py-2 rounded-r ${billing === "yearly" ? "bg-green-600" : "bg-gray-600"}`}
          >Yearly</button>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-white text-gray-900 p-6 rounded-xl shadow-lg text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:border-2 hover:border-purple-500"
            >
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-2xl font-extrabold my-4 text-purple-700">{plan.price[billing]}</p>
              <ul className="text-sm space-y-2 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-gray-700">✅ {f}</li>
                ))}
              </ul>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded shadow-md transition">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* EMAIL FORM */}
      <div className="text-center mt-16" data-aos="fade-up">
        <h3 className="text-2xl font-semibold mb-4">📩 Join Our Community</h3>
        <p className="text-white/80 mb-4">Get the latest updates and campaign tips.</p>
        <form
          action="https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse"
          method="POST"
          target="_blank"
          className="flex flex-col md:flex-row justify-center items-center gap-4"
        >
          <input
            type="email"
            name="entry.YOUR_ENTRY_ID"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-lg text-gray-800 w-72"
            required
          />
          <button type="submit" className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg">
            Subscribe
          </button>
        </form>
      </div>

      {/* CTA */}
      <div className="mt-20 text-center" data-aos="fade-up">
        <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="mb-6 text-white/80">Choose your role to enter your dashboard.</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/client")}
            className="bg-blue-700 px-5 py-2 rounded shadow-md text-white"
          >
             Dashboard
          </button>
          <button
            onClick={() => navigate("/promoter")}
            className="bg-fuchsia-700 px-5 py-2 rounded shadow-md text-white"
          >
            Promoter Dashboard
          </button>
          <button
            onClick={() => navigate("/admin")}
            className="bg-slate-900 px-5 py-2 rounded shadow-md text-white"
          >
            Admin Dashboard
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-sm text-white/60 mt-16">
        Made in India 🇮🇳 | © 2025 PromoLink AI
      </footer>
    </div>
  );
};

export default LandingPage;
