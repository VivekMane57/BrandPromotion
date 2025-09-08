// import React, { useContext } from 'react';
// import { NavLink } from 'react-router-dom';
// import { Users, User, Settings, Moon, Sun } from 'lucide-react';
// import { AuthContext } from '../context/AuthContext.jsx';

// const Navbar = () => {
//   const { user, logout, darkMode, toggleDarkMode } = useContext(AuthContext);

//   const navItems = [
//     { to: '/client', label: 'Client', icon: <Users size={20} /> },
//     { to: '/promoter', label: 'Promoter', icon: <User size={20} /> },
//     { to: '/admin', label: 'Admin', icon: <Settings size={20} /> },
//   ];

//   return (
//     <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md sticky top-0 z-40">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         <div className="text-2xl font-extrabold tracking-tight cursor-pointer select-none">
//           PromoLink AI
//         </div>
//         <div className="flex space-x-8 items-center">
//           {navItems.map(({ to, label, icon }) => (
//             <NavLink
//               key={to}
//               to={to}
//               className={({ isActive }) =>
//                 `flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
//                   isActive
//                     ? 'bg-white bg-opacity-20 font-semibold shadow-lg'
//                     : 'hover:bg-white hover:bg-opacity-10'
//                 }`
//               }
//               end
//             >
//               {icon}
//               <span>{label}</span>
//             </NavLink>
//           ))}

//           {/* Dark mode toggle */}
//           <button
//             onClick={toggleDarkMode}
//             className="ml-4 p-2 rounded-md hover:bg-white hover:bg-opacity-20 transition"
//             aria-label="Toggle Dark Mode"
//           >
//             {darkMode ? <Sun size={20} /> : <Moon size={20} />}
//           </button>

//           {/* User info and logout */}
//           {user ? (
//             <div className="flex items-center space-x-2 ml-6">
//               <span>Hello, {user.name}</span>
//               <button
//                 onClick={logout}
//                 className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
//               >
//                 Logout
//               </button>
//             </div>
//           ) : (
//             <NavLink
//               to="/login"
//               className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
//             >
//               Login
//             </NavLink>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useContext } from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
// import { Users, User, Settings, Moon, Sun } from 'lucide-react';
// import { AuthContext } from '../context/AuthContext.jsx';

// const Navbar = () => {
//   const { user, logout, darkMode, toggleDarkMode } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const navItems = [
//     { to: '/client', label: 'Client', icon: <Users size={20} /> },
//     { to: '/promoter', label: 'Promoter', icon: <User size={20} /> },
//     { to: '/admin', label: 'Admin', icon: <Settings size={20} /> },
//   ];

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   return (
//     <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md sticky top-0 z-40">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         <div className="text-2xl font-extrabold tracking-tight select-none cursor-pointer">
//           PromoLink AI
//         </div>
//         <div className="flex space-x-8 items-center">
//           {user &&
//             navItems.map(({ to, label, icon }) => (
//               <NavLink
//                 key={to}
//                 to={to}
//                 className={({ isActive }) =>
//                   `flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
//                     isActive
//                       ? 'bg-white bg-opacity-20 font-semibold shadow-lg'
//                       : 'hover:bg-white hover:bg-opacity-10'
//                   }`
//                 }
//               >
//                 {icon}
//                 <span>{label}</span>
//               </NavLink>
//             ))}

//           {/* Dark mode toggle */}
//           <button
//             onClick={toggleDarkMode}
//             className="ml-4 p-2 rounded-md hover:bg-white hover:bg-opacity-20 transition"
//             aria-label="Toggle Dark Mode"
//           >
//             {darkMode ? <Sun size={20} /> : <Moon size={20} />}
//           </button>

//           {/* User greeting and logout */}
//           {user ? (
//             <div className="flex items-center space-x-2 ml-6">
//               <span>Hello, {user.name || 'User'}</span>
//               <button
//                 onClick={handleLogout}
//                 className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
//               >
//                 Logout
//               </button>
//             </div>
//           ) : (
//             <NavLink
//               to="/"
//               className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
//             >
//               Login
//             </NavLink>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };
/ src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
      <h1 className="text-2xl font-bold">PromoLink AI</h1>
      <div className="flex gap-4 items-center">
        <Link to="/brand-dashboard">Brand Dashboard</Link>
        <Link to="/creator-dashboard">Creator Dashboard</Link>
        <Link to="/admin-console">Admin Console</Link>
        {user ? (
          <button onClick={logout} className="bg-white text-black px-3 py-1 rounded">Logout</button>
        ) : (
          <Link to="/login/client" className="bg-green-600 px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
