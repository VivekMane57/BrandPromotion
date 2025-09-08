// import React, { useState } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';

// const RegisterPage = () => {
//   const { role } = useParams(); // client/promoter/admin
//   const navigate = useNavigate();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const handleRegister = (e) => {
//     e.preventDefault();
//     // For demo, just alert and navigate to login
//     alert(`Registered as ${role}: ${email}`);
//     navigate(`/login/${role}`);
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6">
//       <h1 className="text-3xl font-bold mb-6 capitalize">{role} Registration</h1>

//       <form
//         onSubmit={handleRegister}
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
//           Register
//         </button>
//       </form>

//       <p className="mt-4 text-white">
//         Already have an account?{' '}
//         <Link
//           to={`/login/${role}`}
//           className="underline hover:text-purple-300"
//         >
//           Login here
//         </Link>
//       </p>
//     </div>
//   );
// };

// src/components/RegisterPage.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const { role } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role })
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('Registered successfully! Redirecting...');
        setTimeout(() => navigate(`/login/${role}`), 1500);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Something went wrong');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Register as {role}</h2>
      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-500">{success}</p>}
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <input
          name="name"
          type="text"
          placeholder="Name"
          className="p-2 border w-full"
          onChange={handleChange}
          required
        />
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
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;