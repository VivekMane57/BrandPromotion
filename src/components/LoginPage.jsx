// import React, { useState } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';

// const LoginPage = () => {
//   const { role } = useParams(); // client/promoter/admin
//   const navigate = useNavigate();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // For demo, just alert and redirect
//     alert(`Logged in as ${role}: ${email}`);
//     navigate(`/${role}`);
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6">
//       <h1 className="text-3xl font-bold mb-6 capitalize">{role} Login</h1>

//       <form
//         onSubmit={handleLogin}
//         className="bg-white text-purple-700 p-6 rounded shadow max-w-sm w-full"
//       >
//         <label className="block mb-2 font-semibold">Email</label>
//         <input
//           type="email"
//           className="w-full p-2 mb-4 border border-purple-300 rounded"
//           value={email}
//           onChange={e => setEmail(e.target.value)}
//           required
//         />

//         <label className="block mb-2 font-semibold">Password</label>
//         <input
//           type="password"
//           className="w-full p-2 mb-6 border border-purple-300 rounded"
//           value={password}
//           onChange={e => setPassword(e.target.value)}
//           required
//         />

//         <button
//           type="submit"
//           className="w-full bg-purple-700 text-white py-2 rounded hover:bg-purple-800"
//         >
//           Login
//         </button>
//       </form>

//       <p className="mt-4 text-white">
//         Don't have an account?{' '}
//         <Link
//           to={`/register/${role}`}
//           className="underline hover:text-purple-300"
//         >
//           Register here
//         </Link>
//       </p>
//     </div>
//   );
// };

// export default LoginPage;
// import React, { useState } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const LoginPage = () => {
//   const { role } = useParams();
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Call login from AuthContext to update global user state
//     login(role);
//     alert(`Logged in as ${role}: ${email}`);
//     navigate(`/${role}`); // Redirect to dashboard
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6">
//       <h1 className="text-3xl font-bold mb-6 capitalize">{role} Login</h1>

//       <form
//         onSubmit={handleLogin}
//         className="bg-white text-purple-700 p-6 rounded shadow max-w-sm w-full"
//       >
//         <label className="block mb-2 font-semibold">Email</label>
//         <input
//           type="email"
//           className="w-full p-2 mb-4 border border-purple-300 rounded"
//           value={email}
//           onChange={e => setEmail(e.target.value)}
//           required
//         />

//         <label className="block mb-2 font-semibold">Password</label>
//         <input
//           type="password"
//           className="w-full p-2 mb-6 border border-purple-300 rounded"
//           value={password}
//           onChange={e => setPassword(e.target.value)}
//           required
//         />

//         <button
//           type="submit"
//           className="w-full bg-purple-700 text-white py-2 rounded hover:bg-purple-800"
//         >
//           Login
//         </button>
//       </form>

//       <p className="mt-4 text-white">
//         Don't have an account?{' '}
//         <Link to={`/register/${role}`} className="underline hover:text-purple-300">
//           Register here
//         </Link>
//       </p>
//     </div>
//   );
// };

// export default LoginPage;

// import React, { useState } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext.jsx';

// const LoginPage = () => {
//   const { role } = useParams();
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Example: You can validate credentials here via API call.
//     // For now, mock login and store name as email prefix
//     const name = email.split('@')[0];
//     login(role, name);
//     alert(`Logged in as ${role}: ${email}`);
//     navigate(`/${role}`);
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6">
//       <h1 className="text-3xl font-bold mb-6 capitalize">{role} Login</h1>

//       <form
//         onSubmit={handleLogin}
//         className="bg-white text-purple-700 p-6 rounded shadow max-w-sm w-full"
//       >
//         <label className="block mb-2 font-semibold">Email</label>
//         <input
//           type="email"
//           className="w-full p-2 mb-4 border border-purple-300 rounded"
//           value={email}
//           onChange={e => setEmail(e.target.value)}
//           required
//           autoComplete="email"
//         />

//         <label className="block mb-2 font-semibold">Password</label>
//         <input
//           type="password"
//           className="w-full p-2 mb-6 border border-purple-300 rounded"
//           value={password}
//           onChange={e => setPassword(e.target.value)}
//           required
//           autoComplete="current-password"
//         />

//         <button
//           type="submit"
//           className="w-full bg-purple-700 text-white py-2 rounded hover:bg-purple-800"
//         >
//           Login
//         </button>
//       </form>

//       <p className="mt-4 text-white">
//         Don't have an account?{' '}
//         <Link to={`/register/${role}`} className="underline hover:text-purple-300">
//           Register here
//         </Link>
//       </p>
//     </div>
//   );
// src/components/LoginPage.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { role } = useParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await login(formData.email, formData.password, role);
    if (res.success) {
      if (role === 'admin') navigate('/admin-console');
      else if (role === 'client') navigate('/brand-dashboard');
      else if (role === 'promoter') navigate('/creator-dashboard');
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Login as {role}</h2>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="p-2 border w-full"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="p-2 border w-full"
          onChange={handleChange}
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;