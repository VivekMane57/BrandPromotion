// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';

// import campaignRoutes from './routes/campaigns.js';
// import requestRoutes from './routes/requests.js';

// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect('mongodb://localhost:27017/brandpromotion')
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error(err));

// // API routes
// app.use('/api/campaigns', campaignRoutes);
// app.use('/api/requests', requestRoutes);

// export default app;
// import express from 'express';
// import cors from 'cors';
// import mongoose from 'mongoose';

// import { MONGO_URI } from './config.js';

// // Import routes
// import promotersRoutes from './routes/promoters.js';
// import promoterProfileRoutes from './routes/promoterProfile.js';
// import promoterRequestsRoutes from './routes/requests.js';   // you named requests.js here
// import earningsRoutes from './routes/earnings.js';
// import campaignsRoutes from './routes/campaigns.js';
// import usersRoutes from './routes/users.js';
// import adminRoutes from './routes/admin.js';
// import authRoutes from './routes/auth.js';

// const app = express();

// app.use(cors());
// app.use(express.json());

// mongoose.connect(MONGO_URI)
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

// // Register API routes
// app.use('/api/promoters', promotersRoutes);
// app.use('/api/promoterProfiles', promoterProfileRoutes);
// app.use('/api/requests', promoterRequestsRoutes);
// app.use('/api/earnings', earningsRoutes);
// app.use('/api/campaigns', campaignsRoutes);
// app.use('/api/users', usersRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api/auth', authRoutes);

// app.get('/', (req, res) => {
//   res.send('PromoLink AI Backend API is running');
// });

// export default app;
// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import dotenv from 'dotenv';

// import authRoutes from './routes/auth.js';
// import campaignRoutes from './routes/campaigns.js';
// import promoterRoutes from './routes/promoters.js';
// import requestRoutes from './routes/requests.js';
// import userRoutes from './routes/users.js';
// import promoterProfileRoutes from './routes/promoterProfile.js';
// import earningRoutes from './routes/earnings.js';
// import promoterRequestRoutes from './routes/promoterRequests.js';

// dotenv.config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Connect to MongoDB
// const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/brandpromotion';
// mongoose.connect(mongoURI)
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => {
//     console.error('MongoDB connection error:', err);
//     process.exit(1);
//   });

// // API routes
// app.use('/api/auth', authRoutes);
// app.use('/api/campaigns', campaignRoutes);
// app.use('/api/promoters', promoterRoutes);
// app.use('/api/requests', requestRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/promoter-profile', promoterProfileRoutes);
// app.use('/api/earnings', earningRoutes);
// app.use('/api/promoter-requests', promoterRequestRoutes);

// // Health check
// app.get('/api/health', (req, res) => {
//   res.json({ status: 'ok' });
// });

// // 404 for unknown routes
// app.use((req, res) => {
//   res.status(404).json({ error: 'API route not found' });
// });

// // Global error handler (optional)
// app.use((err, req, res, next) => {
//   console.error('Global error:', err);
//   res.status(500).json({ error: 'Server error' });
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


// backend/app.js
// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import dotenv from 'dotenv';

// import authRoutes            from './routes/auth.js';
// import campaignRoutes        from './routes/campaigns.js';
// import promoterRoutes        from './routes/promoters.js';
// import requestRoutes         from './routes/requests.js';
// import userRoutes            from './routes/users.js';
// import promoterProfileRoutes from './routes/promoterProfile.js';
// import earningRoutes         from './routes/earnings.js';
// import promoterRequestsRoutes from './routes/promoterRequests.js';

// dotenv.config();

// const app = express();

// // --- Middleware ---
// app.use(cors());
// app.use(express.json());

// // --- MongoDB Connection ---
// const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/brandpromotion';
// mongoose
//   .connect(mongoURI, {
//     useNewUrlParser:    true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log('✅ MongoDB connected'))
//   .catch(err => {
//     console.error('❌ MongoDB connection error:', err);
//     process.exit(1);
//   });

// // --- Public & Client Routes ---
// app.use('/api/auth',            authRoutes);
// app.use('/api/campaigns',       campaignRoutes);
// app.use('/api/promoters',       promoterRoutes);
// app.use('/api/requests',        requestRoutes);
// app.use('/api/users',           userRoutes);
// app.use('/api/promoter-profile', promoterProfileRoutes);
// app.use('/api/earnings',        earningRoutes);

// // --- Promoter‐Only Routes ---
// app.use('/api/promoter/requests', promoterRequestsRoutes);

// // --- Health Check ---
// app.get('/api/health', (req, res) => {
//   res.json({ status: 'ok' });
// });

// // --- 404 Handler ---
// app.use((req, res) => {
//   res.status(404).json({ error: 'Route not found' });
// });

// // --- Global Error Handler ---
// app.use((err, req, res, next) => {
//   console.error('💥 Server error:', err);
//   res.status(500).json({ error: 'Server error' });
// });

// // --- Start Server ---
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';        // login/:role
import RegisterPage from './pages/RegisterPage';  // register/:role

import BrandDashboard from './pages/BrandDashboard';
import CreatorDashboard from './pages/CreatorDashboard';
import AdminConsole from './pages/AdminConsole';

// Optional: protected route wrapper
const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user || (role && user.role !== role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login/:role" element={<LoginPage />} />
          <Route path="/register/:role" element={<RegisterPage />} />

          {/* Dashboards with optional protection */}
          <Route
            path="/client"
            element={
              <ProtectedRoute role="brand">
                <BrandDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/promoter"
            element={
              <ProtectedRoute role="promoter">
                <CreatorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminConsole />
              </ProtectedRoute>
            }
          />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
