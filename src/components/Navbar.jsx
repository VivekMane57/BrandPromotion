// import React, { useState, useContext } from 'react';
// import { NavLink } from 'react-router-dom';
// import {
//   Users,
//   User,
//   Settings,
//   Sun,
//   Moon,
//   Menu,
//   X,
// } from 'lucide-react';
// import { AuthContext } from '../context/AuthContext.jsx';

// const Navbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const { user, logout, toggleDarkMode, darkMode } = useContext(AuthContext);

//   const navItems = [
//     { to: '/client', label: 'Client', icon: <Users size={20} /> },
//     { to: '/promoter', label: 'Promoter', icon: <User size={20} /> },
//     { to: '/admin', label: 'Admin', icon: <Settings size={20} /> },
//   ];

//   return (
//     <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         <div className="text-2xl font-extrabold tracking-tight select-none cursor-pointer">
//           PromoLink AI
//         </div>

//         {/* Desktop menu */}
//         <div className="hidden md:flex space-x-8 items-center">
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
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               {icon}
//               <span>{label}</span>
//             </NavLink>
//           ))}

//           {/* Dark mode toggle */}
//           <button
//             onClick={toggleDarkMode}
//             aria-label="Toggle Dark Mode"
//             className="p-2 rounded hover:bg-white hover:bg-opacity-20 transition"
//           >
//             {darkMode ? <Sun size={20} /> : <Moon size={20} />}
//           </button>

//           {/* Auth buttons */}
//           {user ? (
//             <button
//               onClick={logout}
//               className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
//             >
//               Logout
//             </button>
//           ) : (
//             <NavLink
//               to="/"
//               className="px-4 py-2 bg-green-600 rounded hover:bg-green-700 transition"
//             >
//               Login
//             </NavLink>
//           )}
//         </div>

//         {/* Mobile menu toggle */}
//         <button
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           className="md:hidden p-2 rounded hover:bg-white hover:bg-opacity-20 transition"
//           aria-label="Toggle Menu"
//         >
//           {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>

//       {/* Mobile menu */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-indigo-700 px-4 py-4 space-y-2">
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
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               {icon}
//               <span>{label}</span>
//             </NavLink>
//           ))}

//           <button
//             onClick={toggleDarkMode}
//             aria-label="Toggle Dark Mode"
//             className="w-full text-left px-3 py-2 rounded hover:bg-white hover:bg-opacity-20 flex items-center space-x-2"
//           >
//             {darkMode ? <Sun size={20} /> : <Moon size={20} />}
//             <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
//           </button>

//           {user ? (
//             <button
//               onClick={() => {
//                 logout();
//                 setMobileMenuOpen(false);
//               }}
//               className="w-full text-left px-3 py-2 bg-red-600 rounded hover:bg-red-700 transition"
//             >
//               Logout
//             </button>
//           ) : (
//             <NavLink
//               to="/"
//               className="w-full block px-3 py-2 bg-green-600 rounded hover:bg-green-700 transition"
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               Login
//             </NavLink>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { Users, User, Settings, Sun, Moon, Menu, X } from 'lucide-react';
import { AuthContext } from '../context/AuthContext.jsx';
import { ThemeContext } from '../context/ThemeContext.jsx';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);

  const navItems = [
    { to: '/brand-dashboard', label: 'Brand Dashboard', icon: <Users size={20} /> },
    { to: '/creator-dashboard', label: 'Creator Dashboard', icon: <User size={20} /> },
    { to: '/admin-console', label: 'Admin Console', icon: <Settings size={20} /> },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-extrabold tracking-tight select-none cursor-pointer">
          PromoLink AI
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? 'bg-white bg-opacity-20 font-semibold shadow-lg'
                    : 'hover:bg-white hover:bg-opacity-10'
                }`
              }
              end
              onClick={() => setMobileMenuOpen(false)}
            >
              {icon}
              <span>{label}</span>
            </NavLink>
          ))}

          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
            className="p-2 rounded hover:bg-white hover:bg-opacity-20 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Logout / Login */}
          {user ? (
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/"
              className="px-4 py-2 bg-green-600 rounded hover:bg-green-700 transition"
            >
              Login
            </NavLink>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded hover:bg-white hover:bg-opacity-20 transition"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-indigo-700 px-4 py-4 space-y-2">
          {navItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? 'bg-white bg-opacity-20 font-semibold shadow-lg'
                    : 'hover:bg-white hover:bg-opacity-10'
                }`
              }
              end
              onClick={() => setMobileMenuOpen(false)}
            >
              {icon}
              <span>{label}</span>
            </NavLink>
          ))}

          <button
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
            className="w-full text-left px-3 py-2 rounded hover:bg-white hover:bg-opacity-20 flex items-center space-x-2"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {user ? (
            <button
              onClick={() => {
                logout();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 bg-red-600 rounded hover:bg-red-700 transition"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/"
              className="w-full block px-3 py-2 bg-green-600 rounded hover:bg-green-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
