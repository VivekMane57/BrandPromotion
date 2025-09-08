// import React, { useContext } from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// import LandingPage from './components/LandingPage.jsx';
// import LoginPage from './components/LoginPage.jsx';
// import RegisterPage from './components/RegisterPage.jsx'; // Import RegisterPage
// import ClientPanel from './components/ClientPanel.jsx';
// import PromoterPanel from './components/PromoterPanel.jsx';
// import AdminPanel from './components/AdminPanel.jsx';
// import Navbar from './components/Navbar.jsx';

// import { AuthContext, AuthProvider } from './context/AuthContext.jsx';

// function ProtectedRoute({ children, allowedRoles }) {
//   const { user } = useContext(AuthContext);

//   if (!user) return <Navigate to="/" replace />;
//   if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

//   return children;
// }

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<LandingPage />} />

//           {/* Login & Register routes */}
//           <Route path="/login/:role" element={<LoginPage />} />
//           <Route path="/register/:role" element={<RegisterPage />} />

//           {/* Protected routes */}
//           <Route
//             path="/client"
//             element={
//               <ProtectedRoute allowedRoles={['client']}>
//                 <ClientPanel />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/promoter"
//             element={
//               <ProtectedRoute allowedRoles={['promoter']}>
//                 <PromoterPanel />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin"
//             element={
//               <ProtectedRoute allowedRoles={['admin']}>
//                 <AdminPanel />
//               </ProtectedRoute>
//             }
//           />

//           <Route path="*" element={<div className="p-6">Page Not Found</div>} />
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// export default App;
// import React, { useContext } from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// import LandingPage from './components/LandingPage.jsx';
// import LoginPage from './components/LoginPage.jsx';
// import RegisterPage from './components/RegisterPage.jsx';
// import ClientPanel from './components/ClientPanel.jsx';
// import PromoterPanel from './components/PromoterPanel.jsx';
// import AdminPanel from './components/AdminPanel.jsx';
// import Navbar from './components/Navbar.jsx';

// import { AuthContext, AuthProvider } from './context/AuthContext.jsx';

// function ProtectedRoute({ children, allowedRoles }) {
//   const { user } = useContext(AuthContext);

//   if (!user) return <Navigate to="/" replace />;
//   if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

//   return children;
// }

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<LandingPage />} />

//           <Route path="/login/:role" element={<LoginPage />} />
//           <Route path="/register/:role" element={<RegisterPage />} />

//           <Route
//             path="/client"
//             element={
//               <ProtectedRoute allowedRoles={['client']}>
//                 <ClientPanel />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/promoter"
//             element={
//               <ProtectedRoute allowedRoles={['promoter']}>
//                 <PromoterPanel />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin"
//             element={
//               <ProtectedRoute allowedRoles={['admin']}>
//                 <AdminPanel />
//               </ProtectedRoute>
//             }
//           />

//           <Route path="*" element={<div className="p-6">Page Not Found</div>} />
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// export default App;

// import React, { useContext } from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// import LandingPage from './components/LandingPage.jsx';
// import LoginPage from './components/LoginPage.jsx';
// import RegisterPage from './components/RegisterPage.jsx';
// import ClientPanel from './components/ClientPanel.jsx';
// import PromoterPanel from './components/PromoterPanel.jsx';
// import AdminPanel from './components/AdminPanel.jsx';
// import Navbar from './components/Navbar.jsx';

// import { AuthContext, AuthProvider } from './context/AuthContext.jsx';

// function ProtectedRoute({ children, allowedRoles }) {
//   const { user } = useContext(AuthContext);

//   if (!user) return <Navigate to="/" replace />;
//   if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

//   return children;
// }

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<LandingPage />} />

//           {/* Auth Routes */}
//           <Route path="/login/:role" element={<LoginPage />} />
//           <Route path="/register/:role" element={<RegisterPage />} />

//           {/* Protected Routes */}
//           <Route
//             path="/client"
//             element={
//               <ProtectedRoute allowedRoles={['client']}>
//                 <ClientPanel />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/promoter"
//             element={
//               <ProtectedRoute allowedRoles={['promoter']}>
//                 <PromoterPanel />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin"
//             element={
//               <ProtectedRoute allowedRoles={['admin']}>
//                 <AdminPanel />
//               </ProtectedRoute>
//             }
//           />

//           <Route path="*" element={<div className="p-6">Page Not Found</div>} />
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }
// src/App.jsx
// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import LandingPage       from './components/LandingPage.jsx';
import LoginPage         from './components/LoginPage.jsx';
import RegisterPage      from './components/RegisterPage.jsx';
import BrandDashboard    from './components/BrandDashboard.jsx';
import CreatorDashboard  from './components/CreatorDashboard.jsx';
import AdminConsole      from './components/AdminConsole.jsx';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public */}
          <Route path="/"                   element={<LandingPage />} />
          <Route path="/login/:role"        element={<LoginPage />} />
          <Route path="/register/:role"     element={<RegisterPage />} />

          {/* Brand (client) dashboard */}
          <Route
            path="/brand-dashboard"
            element={
              <ProtectedRoute allowedRoles={['client']}>
                <BrandDashboard />
              </ProtectedRoute>
            }
          />

          {/* ← Add your Creator (promoter) dashboard here */}
          <Route
            path="/creator-dashboard"
            element={
              <ProtectedRoute allowedRoles={['promoter']}>
                <CreatorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin console */}
          <Route
            path="/admin-console"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminConsole />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<div>Page Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
