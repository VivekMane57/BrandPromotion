// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {
//   Bell,
//   DollarSign,
//   User,
//   Eye,
//   Loader2,
//   Check,
//   X,
// } from 'lucide-react';

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Promoter Panel</h1>
//       <nav>
//         <a href="/" className="hover:underline text-lg font-semibold">Home</a>
//       </nav>
//     </div>
//   </header>
// );

// const Footer = () => (
//   <footer className="bg-gray-50 p-6 mt-12 text-center text-gray-500 text-sm border-t">
//     © 2025 PromoLink AI. All rights reserved.
//   </footer>
// );

// const PromoterPanel = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [requests, setRequests] = useState([]);
//   const [earnings, setEarnings] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Load data from backend
//   useEffect(() => {
//     setLoading(true);
//     Promise.all([
//       axios.get('http://localhost:5000/api/promoter/requests'),
//       axios.get('http://localhost:5000/api/promoter/earnings'),
//       axios.get('http://localhost:5000/api/promoter/profile'),
//     ])
//       .then(([reqRes, earnRes, profileRes]) => {
//         setRequests(reqRes.data);
//         setEarnings(earnRes.data);
//         setProfile(profileRes.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoter data');
//         setLoading(false);
//       });
//   }, []);

//   // Accept or reject request with confirmation modal pattern could be added here
//   const acceptRequest = (id) => {
//     // Call backend API to update status (not implemented)
//     setRequests(requests.map(r => r.id === id ? { ...r, status: 'accepted' } : r));
//   };
//   const rejectRequest = (id) => {
//     setRequests(requests.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex justify-center items-center h-64">
//           <Loader2 size={48} className="animate-spin text-indigo-600" />
//           <span className="ml-3 text-lg font-semibold">Loading promoter data...</span>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex flex-col items-center justify-center h-64 text-center">
//           <p className="text-red-600 text-lg font-semibold">{error}</p>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Header />

//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-6">Promoter Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['dashboard', 'requests', 'earnings', 'profile'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded font-semibold ${
//                 activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'
//               }`}
//             >
//               {tab.charAt(0).toUpperCase() + tab.slice(1)}
//             </button>
//           ))}
//         </nav>

//         {/* Dashboard */}
//         {activeTab === 'dashboard' && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="p-6 bg-white rounded shadow text-center">
//               <DollarSign className="mx-auto mb-2 text-green-600" size={48} />
//               <p className="text-3xl font-bold">${earnings.reduce((acc, cur) => acc + cur.amount, 0)}</p>
//               <p className="text-lg font-semibold">Total Earnings</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <Bell className="mx-auto mb-2 text-yellow-600" size={48} />
//               <p className="text-3xl font-bold">{requests.filter(r => r.status === 'pending').length}</p>
//               <p className="text-lg font-semibold">Pending Requests</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <User className="mx-auto mb-2 text-indigo-600" size={48} />
//               <p className="text-3xl font-bold">{profile?.followers?.toLocaleString() || 0}</p>
//               <p className="text-lg font-semibold">Followers</p>
//             </div>
//           </div>
//         )}

//         {/* Requests */}
//         {activeTab === 'requests' && (
//           <>
//             {requests.length === 0 ? (
//               <p>No campaign requests.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {requests.map(req => (
//                   <li key={req.id} className="p-6 bg-white rounded shadow flex justify-between items-center">
//                     <div>
//                       <p className="font-bold text-indigo-600">{req.brand}</p>
//                       <p>{req.campaign}</p>
//                       <p>Status: <span className={`font-semibold px-2 py-1 rounded ${req.status === 'pending' ? 'bg-yellow-300 text-yellow-800' : req.status === 'accepted' ? 'bg-green-300 text-green-800' : 'bg-red-300 text-red-800'}`}>{req.status}</span></p>
//                     </div>
//                     {req.status === 'pending' && (
//                       <div className="flex space-x-4">
//                         <button
//                           onClick={() => acceptRequest(req.id)}
//                           className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-1"
//                         >
//                           <Check size={16} /> <span>Accept</span>
//                         </button>
//                         <button
//                           onClick={() => rejectRequest(req.id)}
//                           className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center space-x-1"
//                         >
//                           <X size={16} /> <span>Reject</span>
//                         </button>
//                       </div>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Earnings */}
//         {activeTab === 'earnings' && (
//           <>
//             {earnings.length === 0 ? (
//               <p>No earnings data.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {earnings.map(e => (
//                   <li key={e.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
//                     <p>{e.brand}</p>
//                     <p>${e.amount}</p>
//                     <p>{new Date(e.date).toLocaleDateString()}</p>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Profile */}
//         {activeTab === 'profile' && profile && (
//           <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
//             <h2 className="text-2xl font-bold mb-4">Profile</h2>
//             <p><strong>Name:</strong> {profile.name}</p>
//             <p><strong>Email:</strong> {profile.email}</p>
//             <p><strong>Followers:</strong> {profile.followers?.toLocaleString()}</p>
//             <p><strong>Industry:</strong> {profile.industry}</p>
//             <p><strong>Bio:</strong> {profile.bio}</p>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default PromoterPanel;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {
//   Bell,
//   DollarSign,
//   User,
//   Eye,
//   Loader2,
//   Check,
//   X,
// } from 'lucide-react';

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Promoter Panel</h1>
//       <nav>
//         <a href="/" className="hover:underline text-lg font-semibold">Home</a>
//       </nav>
//     </div>
//   </header>
// );

// const Footer = () => (
//   <footer className="bg-gray-50 p-6 mt-12 text-center text-gray-500 text-sm border-t">
//     © 2025 PromoLink AI. All rights reserved.
//   </footer>
// );

// const PromoterPanel = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [requests, setRequests] = useState([]);
//   const [earnings, setEarnings] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     Promise.all([
//       axios.get('http://localhost:5000/api/promoter/requests'),
//       axios.get('http://localhost:5000/api/promoter/earnings'),
//       axios.get('http://localhost:5000/api/promoter/profile'),
//     ])
//       .then(([reqRes, earnRes, profileRes]) => {
//         setRequests(reqRes.data);
//         setEarnings(earnRes.data);
//         setProfile(profileRes.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoter data');
//         setLoading(false);
//       });
//   }, []);

//   const acceptRequest = (id) => {
//     setRequests(requests.map(r => r.id === id ? { ...r, status: 'accepted' } : r));
//   };
//   const rejectRequest = (id) => {
//     setRequests(requests.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex justify-center items-center h-64">
//           <Loader2 size={48} className="animate-spin text-indigo-600" />
//           <span className="ml-3 text-lg font-semibold">Loading promoter data...</span>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex flex-col items-center justify-center h-64 text-center">
//           <p className="text-red-600 text-lg font-semibold">{error}</p>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Header />
//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-6">Promoter Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['dashboard', 'requests', 'earnings', 'profile'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded font-semibold ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//             >
//               {tab.charAt(0).toUpperCase() + tab.slice(1)}
//             </button>
//           ))}
//         </nav>

//         {/* Dashboard */}
//         {activeTab === 'dashboard' && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="p-6 bg-white rounded shadow text-center">
//               <DollarSign className="mx-auto mb-2 text-green-600" size={48} />
//               <p className="text-3xl font-bold">${earnings.reduce((acc, cur) => acc + cur.amount, 0)}</p>
//               <p className="text-lg font-semibold">Total Earnings</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <Bell className="mx-auto mb-2 text-yellow-600" size={48} />
//               <p className="text-3xl font-bold">{requests.filter(r => r.status === 'pending').length}</p>
//               <p className="text-lg font-semibold">Pending Requests</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <User className="mx-auto mb-2 text-indigo-600" size={48} />
//               <p className="text-3xl font-bold">{profile?.followers?.toLocaleString() || 0}</p>
//               <p className="text-lg font-semibold">Followers</p>
//             </div>
//           </div>
//         )}

//         {/* Requests */}
//         {activeTab === 'requests' && (
//           <>
//             {requests.length === 0 ? (
//               <p>No campaign requests.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {requests.map(req => (
//                   <li key={req.id} className="p-6 bg-white rounded shadow flex justify-between items-center">
//                     <div>
//                       <p className="font-bold text-indigo-600">{req.brand}</p>
//                       <p>{req.campaign}</p>
//                       <p>Status: <span className={`font-semibold px-2 py-1 rounded ${req.status === 'pending' ? 'bg-yellow-300 text-yellow-800' : req.status === 'accepted' ? 'bg-green-300 text-green-800' : 'bg-red-300 text-red-800'}`}>{req.status}</span></p>
//                     </div>
//                     {req.status === 'pending' && (
//                       <div className="flex space-x-4">
//                         <button
//                           onClick={() => acceptRequest(req.id)}
//                           className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-1"
//                         >
//                           <Check size={16} /> <span>Accept</span>
//                         </button>
//                         <button
//                           onClick={() => rejectRequest(req.id)}
//                           className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center space-x-1"
//                         >
//                           <X size={16} /> <span>Reject</span>
//                         </button>
//                       </div>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Earnings */}
//         {activeTab === 'earnings' && (
//           <>
//             {earnings.length === 0 ? (
//               <p>No earnings data.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {earnings.map(e => (
//                   <li key={e.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
//                     <p>{e.brand}</p>
//                     <p>${e.amount}</p>
//                     <p>{new Date(e.date).toLocaleDateString()}</p>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Profile */}
//         {activeTab === 'profile' && profile && (
//           <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
//             <h2 className="text-2xl font-bold mb-4">Profile</h2>
//             <p><strong>Name:</strong> {profile.name}</p>
//             <p><strong>Email:</strong> {profile.email}</p>
//             <p><strong>Followers:</strong> {profile.followers?.toLocaleString()}</p>
//             <p><strong>Industry:</strong> {profile.industry}</p>
//             <p><strong>Bio:</strong> {profile.bio}</p>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default PromoterPanel;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {
//   Bell,
//   DollarSign,
//   User,
//   Check,
//   X,
//   Loader2,
// } from 'lucide-react';

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Promoter Panel</h1>
//       <nav>
//         <a href="/" className="hover:underline text-lg font-semibold">Home</a>
//       </nav>
//     </div>
//   </header>
// );

// const Footer = () => (
//   <footer className="bg-gray-50 p-6 mt-12 text-center text-gray-500 text-sm border-t">
//     © 2025 PromoLink AI. All rights reserved.
//   </footer>
// );

// const PromoterPanel = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [requests, setRequests] = useState([]);
//   const [earnings, setEarnings] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     Promise.all([
//       axios.get('http://localhost:5000/api/promoter/requests'),
//       axios.get('http://localhost:5000/api/promoter/earnings'),
//       axios.get('http://localhost:5000/api/promoter/profile'),
//     ])
//       .then(([reqRes, earnRes, profileRes]) => {
//         setRequests(reqRes.data);
//         setEarnings(earnRes.data);
//         setProfile(profileRes.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoter data');
//         setLoading(false);
//       });
//   }, []);

//   const acceptRequest = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/promoter/requests/${id}/status`, { status: 'accepted' });
//       setRequests(requests.map(r => r._id === id ? { ...r, status: 'accepted' } : r));
//     } catch {
//       alert('Failed to accept request');
//     }
//   };

//   const rejectRequest = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/promoter/requests/${id}/status`, { status: 'rejected' });
//       setRequests(requests.map(r => r._id === id ? { ...r, status: 'rejected' } : r));
//     } catch {
//       alert('Failed to reject request');
//     }
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex justify-center items-center h-64">
//           <Loader2 size={48} className="animate-spin text-indigo-600" />
//           <span className="ml-3 text-lg font-semibold">Loading promoter data...</span>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex flex-col items-center justify-center h-64 text-center">
//           <p className="text-red-600 text-lg font-semibold">{error}</p>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Header />
//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-6">Promoter Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['dashboard', 'requests', 'earnings', 'profile'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded font-semibold ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//             >
//               {tab.charAt(0).toUpperCase() + tab.slice(1)}
//             </button>
//           ))}
//         </nav>

//         {/* Dashboard */}
//         {activeTab === 'dashboard' && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="p-6 bg-white rounded shadow text-center">
//               <DollarSign className="mx-auto mb-2 text-green-600" size={48} />
//               <p className="text-3xl font-bold">${earnings.reduce((acc, cur) => acc + cur.amount, 0)}</p>
//               <p className="text-lg font-semibold">Total Earnings</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <Bell className="mx-auto mb-2 text-yellow-600" size={48} />
//               <p className="text-3xl font-bold">{requests.filter(r => r.status === 'pending').length}</p>
//               <p className="text-lg font-semibold">Pending Requests</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <User className="mx-auto mb-2 text-indigo-600" size={48} />
//               <p className="text-3xl font-bold">{profile?.followers?.toLocaleString() || 0}</p>
//               <p className="text-lg font-semibold">Followers</p>
//             </div>
//           </div>
//         )}

//         {/* Requests */}
//         {activeTab === 'requests' && (
//           <>
//             {requests.length === 0 ? (
//               <p>No campaign requests.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {requests.map(req => (
//                   <li key={req._id} className="p-6 bg-white rounded shadow flex justify-between items-center">
//                     <div>
//                       <p className="font-bold text-indigo-600">{req.brand}</p>
//                       <p>{req.campaign}</p>
//                       <p>Status: <span className={`font-semibold px-2 py-1 rounded ${req.status === 'pending' ? 'bg-yellow-300 text-yellow-800' : req.status === 'accepted' ? 'bg-green-300 text-green-800' : 'bg-red-300 text-red-800'}`}>{req.status}</span></p>
//                     </div>
//                     {req.status === 'pending' && (
//                       <div className="flex space-x-4">
//                         <button
//                           onClick={() => acceptRequest(req._id)}
//                           className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-1"
//                         >
//                           <Check size={16} /> <span>Accept</span>
//                         </button>
//                         <button
//                           onClick={() => rejectRequest(req._id)}
//                           className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center space-x-1"
//                         >
//                           <X size={16} /> <span>Reject</span>
//                         </button>
//                       </div>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Earnings */}
//         {activeTab === 'earnings' && (
//           <>
//             {earnings.length === 0 ? (
//               <p>No earnings data.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {earnings.map(e => (
//                   <li key={e._id} className="p-4 bg-white rounded shadow flex justify-between items-center">
//                     <p>{e.brand}</p>
//                     <p>${e.amount}</p>
//                     <p>{new Date(e.date).toLocaleDateString()}</p>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Profile */}
//         {activeTab === 'profile' && profile && (
//           <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
//             <h2 className="text-2xl font-bold mb-4">Profile</h2>
//             <p><strong>Name:</strong> {profile.name}</p>
//             <p><strong>Email:</strong> {profile.email}</p>
//             <p><strong>Followers:</strong> {profile.followers?.toLocaleString()}</p>
//             <p><strong>Industry:</strong> {profile.industry}</p>
//             <p><strong>Bio:</strong> {profile.bio}</p>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default PromoterPanel;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {
//   Bell,
//   DollarSign,
//   User,
//   Check,
//   X,
//   Loader2,
// } from 'lucide-react';

// // Notification Component
// const Notification = ({ message, type, onClose }) => {
//   if (!message) return null;
//   return (
//     <div
//       className={`fixed top-4 right-4 px-4 py-3 rounded shadow-lg text-white ${
//         type === 'success' ? 'bg-green-600' : 'bg-red-600'
//       }`}
//     >
//       <div className="flex items-center justify-between space-x-4">
//         <span>{message}</span>
//         <button onClick={onClose} className="font-bold">X</button>
//       </div>
//     </div>
//   );
// };

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Promoter Panel</h1>
//       <nav>
//         <a href="/" className="hover:underline text-lg font-semibold">Home</a>
//       </nav>
//     </div>
//   </header>
// );

// const Footer = () => (
//   <footer className="bg-gray-50 p-6 mt-12 text-center text-gray-500 text-sm border-t">
//     © 2025 PromoLink AI. All rights reserved.
//   </footer>
// );

// const PromoterPanel = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [requests, setRequests] = useState([]);
//   const [earnings, setEarnings] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Notification state
//   const [notification, setNotification] = useState({ message: '', type: '' });

//   useEffect(() => {
//     setLoading(true);
//     setError(null);
//     Promise.all([
//       axios.get('http://localhost:5000/api/promoter/requests'),
//       axios.get('http://localhost:5000/api/promoter/earnings'),
//       axios.get('http://localhost:5000/api/promoter/profile'),
//     ])
//       .then(([reqRes, earnRes, profileRes]) => {
//         setRequests(reqRes.data);
//         setEarnings(earnRes.data);
//         setProfile(profileRes.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoter data');
//         setLoading(false);
//       });
//   }, []);

//   const acceptRequest = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/promoter/requests/${id}/status`, { status: 'accepted' });
//       setRequests(requests.map(r => r._id === id ? { ...r, status: 'accepted' } : r));
//       setNotification({ message: 'Request accepted successfully!', type: 'success' });
//     } catch {
//       setNotification({ message: 'Failed to accept request.', type: 'error' });
//     }
//   };

//   const rejectRequest = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/promoter/requests/${id}/status`, { status: 'rejected' });
//       setRequests(requests.map(r => r._id === id ? { ...r, status: 'rejected' } : r));
//       setNotification({ message: 'Request rejected.', type: 'success' });
//     } catch {
//       setNotification({ message: 'Failed to reject request.', type: 'error' });
//     }
//   };

//   const closeNotification = () => {
//     setNotification({ message: '', type: '' });
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex justify-center items-center h-64">
//           <Loader2 size={48} className="animate-spin text-indigo-600" />
//           <span className="ml-3 text-lg font-semibold">Loading promoter data...</span>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex flex-col items-center justify-center h-64 text-center">
//           <p className="text-red-600 text-lg font-semibold">{error}</p>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Header />
//       <Notification message={notification.message} type={notification.type} onClose={closeNotification} />
//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-6">Promoter Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['dashboard', 'requests', 'earnings', 'profile'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded font-semibold ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//             >
//               {tab.charAt(0).toUpperCase() + tab.slice(1)}
//             </button>
//           ))}
//         </nav>

//         {/* Dashboard */}
//         {activeTab === 'dashboard' && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="p-6 bg-white rounded shadow text-center">
//               <DollarSign className="mx-auto mb-2 text-green-600" size={48} />
//               <p className="text-3xl font-bold">${earnings.reduce((acc, cur) => acc + cur.amount, 0)}</p>
//               <p className="text-lg font-semibold">Total Earnings</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <Bell className="mx-auto mb-2 text-yellow-600" size={48} />
//               <p className="text-3xl font-bold">{requests.filter(r => r.status === 'pending').length}</p>
//               <p className="text-lg font-semibold">Pending Requests</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <User className="mx-auto mb-2 text-indigo-600" size={48} />
//               <p className="text-3xl font-bold">{profile?.followers?.toLocaleString() || 0}</p>
//               <p className="text-lg font-semibold">Followers</p>
//             </div>
//           </div>
//         )}

//         {/* Requests */}
//         {activeTab === 'requests' && (
//           <>
//             {requests.length === 0 ? (
//               <p>No campaign requests.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {requests.map(req => (
//                   <li key={req._id} className="p-6 bg-white rounded shadow flex justify-between items-center">
//                     <div>
//                       <p className="font-bold text-indigo-600">{req.brand}</p>
//                       <p>{req.campaign}</p>
//                       <p>
//                         Status:{' '}
//                         <span
//                           className={`font-semibold px-2 py-1 rounded ${
//                             req.status === 'pending'
//                               ? 'bg-yellow-300 text-yellow-800'
//                               : req.status === 'accepted'
//                               ? 'bg-green-300 text-green-800'
//                               : 'bg-red-300 text-red-800'
//                           }`}
//                         >
//                           {req.status}
//                         </span>
//                       </p>
//                     </div>
//                     {req.status === 'pending' && (
//                       <div className="flex space-x-4">
//                         <button
//                           onClick={() => acceptRequest(req._id)}
//                           className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-1"
//                         >
//                           <Check size={16} /> <span>Accept</span>
//                         </button>
//                         <button
//                           onClick={() => rejectRequest(req._id)}
//                           className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center space-x-1"
//                         >
//                           <X size={16} /> <span>Reject</span>
//                         </button>
//                       </div>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Earnings */}
//         {activeTab === 'earnings' && (
//           <>
//             {earnings.length === 0 ? (
//               <p>No earnings data.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {earnings.map(e => (
//                   <li key={e._id} className="p-4 bg-white rounded shadow flex justify-between items-center">
//                     <p>{e.brand}</p>
//                     <p>${e.amount}</p>
//                     <p>{new Date(e.date).toLocaleDateString()}</p>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Profile */}
//         {activeTab === 'profile' && profile && (
//           <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
//             <h2 className="text-2xl font-bold mb-4">Profile</h2>
//             <p><strong>Name:</strong> {profile.name}</p>
//             <p><strong>Email:</strong> {profile.email}</p>
//             <p><strong>Followers:</strong> {profile.followers?.toLocaleString()}</p>
//             <p><strong>Industry:</strong> {profile.industry}</p>
//             <p><strong>Bio:</strong> {profile.bio}</p>
//           </div>
//         )}
//       </main>
//       <Footer />
//     </>
//   );
// };

// export default PromoterPanel;

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {
//   Bell,
//   DollarSign,
//   User,
//   Check,
//   X,
//   Loader2,
// } from 'lucide-react';

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Promoter Panel</h1>
//       <nav>
//         <a href="/" className="hover:underline text-lg font-semibold">Home</a>
//       </nav>
//     </div>
//   </header>
// );

// const Footer = () => (
//   <footer className="bg-gray-50 p-6 mt-12 text-center text-gray-500 text-sm border-t">
//     © 2025 PromoLink AI. All rights reserved.
//   </footer>
// );

// const PromoterPanel = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [requests, setRequests] = useState([]);
//   const [earnings, setEarnings] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     Promise.all([
//       axios.get('http://localhost:5000/api/promoter/requests'),
//       axios.get('http://localhost:5000/api/promoter/earnings'),
//       axios.get('http://localhost:5000/api/promoter/profile'),
//     ])
//       .then(([reqRes, earnRes, profileRes]) => {
//         setRequests(reqRes.data || []);
//         setEarnings(Array.isArray(earnRes.data) ? earnRes.data : []);
//         setProfile(profileRes.data || null);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoter data');
//         setLoading(false);
//       });
//   }, []);

//   const acceptRequest = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/promoter/requests/${id}/status`, { status: 'accepted' });
//       setRequests(requests.map(r => r._id === id ? { ...r, status: 'accepted' } : r));
//     } catch {
//       alert('Failed to accept request');
//     }
//   };

//   const rejectRequest = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/promoter/requests/${id}/status`, { status: 'rejected' });
//       setRequests(requests.map(r => r._id === id ? { ...r, status: 'rejected' } : r));
//     } catch {
//       alert('Failed to reject request');
//     }
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex justify-center items-center h-64">
//           <Loader2 size={48} className="animate-spin text-indigo-600" />
//           <span className="ml-3 text-lg font-semibold">Loading promoter data...</span>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex flex-col items-center justify-center h-64 text-center">
//           <p className="text-red-600 text-lg font-semibold">{error}</p>
//         </main>
//         <Footer />
//       </>
//     );
//   }

//   // Calculate total earnings safely
//   const totalEarnings = Array.isArray(earnings)
//     ? earnings.reduce((acc, cur) => acc + (cur.amount || 0), 0)
//     : 0;

//   return (
//     <>
//       <Header />
//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-6">Promoter Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['dashboard', 'requests', 'earnings', 'profile'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded font-semibold ${
//                 activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'
//               }`}
//             >
//               {tab.charAt(0).toUpperCase() + tab.slice(1)}
//             </button>
//           ))}
//         </nav>

//         {/* Dashboard */}
//         {activeTab === 'dashboard' && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="p-6 bg-white rounded shadow text-center">
//               <DollarSign className="mx-auto mb-2 text-green-600" size={48} />
//               <p className="text-3xl font-bold">${totalEarnings}</p>
//               <p className="text-lg font-semibold">Total Earnings</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <Bell className="mx-auto mb-2 text-yellow-600" size={48} />
//               <p className="text-3xl font-bold">
//                 {requests.filter(r => r.status === 'pending').length}
//               </p>
//               <p className="text-lg font-semibold">Pending Requests</p>
//             </div>
//             <div className="p-6 bg-white rounded shadow text-center">
//               <User className="mx-auto mb-2 text-indigo-600" size={48} />
//               <p className="text-3xl font-bold">{profile?.followers?.toLocaleString() || 0}</p>
//               <p className="text-lg font-semibold">Followers</p>
//             </div>
//           </div>
//         )}

//         {/* Requests */}
//         {activeTab === 'requests' && (
//           <>
//             {requests.length === 0 ? (
//               <p>No campaign requests.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {requests.map(req => (
//                   <li
//                     key={req._id}
//                     className="p-6 bg-white rounded shadow flex justify-between items-center"
//                   >
//                     <div>
//                       <p className="font-bold text-indigo-600">{req.brand}</p>
//                       <p>{req.campaign}</p>
//                       <p>
//                         Status:{' '}
//                         <span
//                           className={`font-semibold px-2 py-1 rounded ${
//                             req.status === 'pending'
//                               ? 'bg-yellow-300 text-yellow-800'
//                               : req.status === 'accepted'
//                               ? 'bg-green-300 text-green-800'
//                               : 'bg-red-300 text-red-800'
//                           }`}
//                         >
//                           {req.status}
//                         </span>
//                       </p>
//                     </div>
//                     {req.status === 'pending' && (
//                       <div className="flex space-x-4">
//                         <button
//                           onClick={() => acceptRequest(req._id)}
//                           className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center space-x-1"
//                         >
//                           <Check size={16} /> <span>Accept</span>
//                         </button>
//                         <button
//                           onClick={() => rejectRequest(req._id)}
//                           className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center space-x-1"
//                         >
//                           <X size={16} /> <span>Reject</span>
//                         </button>
//                       </div>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Earnings */}
//         {activeTab === 'earnings' && (
//           <>
//             {earnings.length === 0 ? (
//               <p>No earnings data.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {earnings.map(e => (
//                   <li
//                     key={e._id}
//                     className="p-4 bg-white rounded shadow flex justify-between items-center"
//                   >
//                     <p>{e.brand}</p>
//                     <p>${e.amount}</p>
//                     <p>{new Date(e.date).toLocaleDateString()}</p>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Profile */}
//         {activeTab === 'profile' && profile && (
//           <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
//             <h2 className="text-2xl font-bold mb-4">Profile</h2>
//             <p><strong>Name:</strong> {profile.name}</p>
//             <p><strong>Email:</strong> {profile.email}</p>
//             <p><strong>Followers:</strong> {profile.followers?.toLocaleString()}</p>
//             <p><strong>Industry:</strong> {profile.industry}</p>
//             <p><strong>Bio:</strong> {profile.bio}</p>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default PromoterPanel;



// src/components/PromoterPanel.jsx
// src/components/PromoterPanel.jsx
// import React, { useState, useEffect } from 'react';
// import {
//   Bell,
//   DollarSign,
//   User,
//   CheckCircle,
//   XCircle,
//   Loader2,
// } from 'lucide-react';
// import axios from '../api/axios';
// import StatCard from './StatCard';
// import Tabs from './Tabs';

// export default function PromoterPanel() {
//   const [tab, setTab]         = useState('dashboard');
//   const [requests, setRequests] = useState([]);
//   const [earnings, setEarnings] = useState([]);
//   const [profile, setProfile]   = useState({});
//   const [loading, setLoading]   = useState(true);

//   useEffect(() => {
//     Promise.all([
//       axios.get('/promoter-requests'),
//       axios.get('/earnings'),
//       axios.get('/promoter-profile'),
//     ])
//     .then(([rq, en, pr]) => {
//       setRequests(rq.data);
//       setEarnings(en.data || []);
//       setProfile(pr.data || {});
//     })
//     .catch(console.error)
//     .finally(() => setLoading(false));
//   }, []);

//   const updateStatus = async (id, newStatus) => {
//     try {
//       const { data } = await axios.put(`/promoter-requests/${id}`, { status: newStatus });
//       setRequests(rs => rs.map(r => r._id === id ? data : r));
//     } catch {
//       alert('Could not update status');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <Loader2 className="animate-spin text-indigo-600" size={48} />
//       </div>
//     );
//   }

//   const totalEarnings = earnings.reduce((sum, e) => sum + (e.amount || 0), 0);

//   const TABS = [
//     { key: 'dashboard',    label: 'Dashboard' },
//     { key: 'requests',     label: 'Requests' },
//     { key: 'earnings',     label: 'Earnings' },
//     { key: 'profile',      label: 'Profile' },
//   ];

//   return (
//     <div className="max-w-6xl mx-auto p-8">
//       <h1 className="text-4xl font-bold mb-6">Promoter Panel</h1>

//       <Tabs tabs={TABS} activeTab={tab} onChange={setTab} />

//       {tab === 'dashboard' && (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <StatCard
//             icon={DollarSign}
//             color="green"
//             value={`$${totalEarnings}`}
//             label="Total Earnings"
//           />
//           <StatCard
//             icon={Bell}
//             color="yellow"
//             value={requests.filter(r => r.status === 'pending').length}
//             label="Pending Requests"
//           />
//           <StatCard
//             icon={User}
//             color="indigo"
//             value={profile.followers || 0}
//             label="Followers"
//           />
//         </div>
//       )}

//       {tab === 'requests' && (
//         requests.length
//           ? (
//             <ul className="space-y-4">
//               {requests.map(r => (
//                 <li
//                   key={r._id}
//                   className="flex justify-between items-center bg-white p-6 rounded-xl shadow-md"
//                 >
//                   <div>
//                     <p className="text-lg font-semibold">{r.brand}</p>
//                     <p className="text-gray-600">{r.campaign}</p>
//                     <p className="mt-1">
//                       Status:{' '}
//                       <span
//                         className={`px-2 py-1 rounded ${
//                           r.status === 'pending'
//                             ? 'bg-yellow-200 text-yellow-800'
//                             : r.status === 'accepted'
//                               ? 'bg-green-200 text-green-800'
//                               : 'bg-red-200 text-red-800'
//                         }`}
//                       >
//                         {r.status}
//                       </span>
//                     </p>
//                   </div>
//                   {r.status === 'pending' && (
//                     <div className="flex space-x-2">
//                       <button
//                         onClick={() => updateStatus(r._id, 'accepted')}
//                         className="flex items-center space-x-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
//                       >
//                         <CheckCircle size={16}/> <span>Accept</span>
//                       </button>
//                       <button
//                         onClick={() => updateStatus(r._id, 'rejected')}
//                         className="flex items-center space-x-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
//                       >
//                         <XCircle size={16}/> <span>Reject</span>
//                       </button>
//                     </div>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           )
//           : <p className="text-gray-500">No campaign requests.</p>
//       )}

//       {tab === 'earnings' && (
//         earnings.length
//           ? (
//             <ul className="space-y-3">
//               {earnings.map(e => (
//                 <li
//                   key={e._id}
//                   className="bg-white p-4 rounded-lg shadow-md flex justify-between"
//                 >
//                   <span>{e.brand}</span>
//                   <span>${e.amount}</span>
//                   <span className="text-gray-500">{new Date(e.date).toLocaleDateString()}</span>
//                 </li>
//               ))}
//             </ul>
//           )
//           : <p className="text-gray-500">No earnings data.</p>
//       )}

//       {tab === 'profile' && (
//         <div className="bg-white p-6 rounded-xl shadow-md max-w-md">
//           <h2 className="text-2xl font-semibold mb-4">Profile</h2>
//           <p><strong>Name:</strong> {profile.name}</p>
//           <p><strong>Email:</strong> {profile.email}</p>
//           <p><strong>Followers:</strong> {profile.followers}</p>
//           <p><strong>Industry:</strong> {profile.industry}</p>
//           <p><strong>Bio:</strong> {profile.bio}</p>
//         </div>
//       )}
//     </div>
//   );
// }


// import React, { useState, useEffect } from 'react';
// import {
//   Bell,
//   DollarSign,
//   User,
//   CheckCircle,
//   XCircle,
//   Loader2,
// } from 'lucide-react';
// import axios from '../api/axios';
// import StatCard from './StatCard';
// import Tabs from './Tabs';

// export default function PromoterPanel() {
//   const [tab, setTab]           = useState('dashboard');
//   const [requests, setRequests] = useState([]);
//   const [earnings, setEarnings] = useState([]);
//   const [profile, setProfile]   = useState({});
//   const [loading, setLoading]   = useState(true);

//   useEffect(() => {
//     setLoading(true);
//     Promise.all([
//       axios.get('/promoter-requests'),
//       axios.get('/earnings'),
//       axios.get('/promoter-profile'),
//     ])
//       .then(([rq, en, pr]) => {
//         setRequests(rq.data);
//         setEarnings(Array.isArray(en.data) ? en.data : []);
//         setProfile(pr.data || {});
//       })
//       .catch(err => console.error(err))
//       .finally(() => setLoading(false));
//   }, []);

//   const updateStatus = async (id, newStatus) => {
//     try {
//       const { data } = await axios.put(
//         `/promoter-requests/${id}/status`,
//         { status: newStatus }
//       );
//       setRequests(rs => rs.map(r => r._id === id ? data : r));
//     } catch {
//       alert('Could not update status');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <Loader2 className="animate-spin text-indigo-600" size={48} />
//       </div>
//     );
//   }

//   const totalEarnings = earnings.reduce((sum, e) => sum + (e.amount || 0), 0);
//   const TABS = [
//     { key: 'dashboard', label: 'Dashboard' },
//     { key: 'requests',  label: 'Requests' },
//     { key: 'earnings',  label: 'Earnings' },
//     { key: 'profile',   label: 'Profile' },
//   ];

//   return (
//     <div className="max-w-6xl mx-auto p-8">
//       <h1 className="text-4xl font-bold mb-6">Promoter Panel</h1>
//       <Tabs tabs={TABS} activeTab={tab} onChange={setTab} />

//       {tab === 'dashboard' && (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <StatCard icon={DollarSign} color="green" value={`$${totalEarnings}`} label="Total Earnings" />
//           <StatCard icon={Bell}        color="yellow" value={requests.filter(r => r.status==='pending').length} label="Pending Requests" />
//           <StatCard icon={User}        color="indigo" value={profile.followers || 0} label="Followers" />
//         </div>
//       )}

//       {tab === 'requests' && (
//         requests.length > 0 ? (
//           <ul className="space-y-4">
//             {requests.map(r => (
//               <li key={r._id} className="flex justify-between items-center bg-white p-6 rounded-xl shadow-md">
//                 <div>
//                   <p className="text-lg font-semibold">{r.brand}</p>
//                   <p className="text-gray-600">{r.campaign}</p>
//                   <p className="mt-1">
//                     Status:{' '}
//                     <span className={`px-2 py-1 rounded ${
//                       r.status==='pending'
//                         ? 'bg-yellow-200 text-yellow-800'
//                         : r.status==='accepted'
//                           ? 'bg-green-200 text-green-800'
//                           : 'bg-red-200 text-red-800'
//                     }`}>
//                       {r.status}
//                     </span>
//                   </p>
//                 </div>
//                 {r.status==='pending' && (
//                   <div className="flex space-x-2">
//                     <button
//                       onClick={() => updateStatus(r._id, 'accepted')}
//                       className="flex items-center space-x-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
//                     >
//                       <CheckCircle size={16}/> <span>Accept</span>
//                     </button>
//                     <button
//                       onClick={() => updateStatus(r._id, 'rejected')}
//                       className="flex items-center space-x-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
//                     >
//                       <XCircle size={16}/> <span>Reject</span>
//                     </button>
//                   </div>
//                 )}
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p className="text-gray-500">No campaign requests.</p>
//         )
//       )}

//       {tab === 'earnings' && (
//         earnings.length > 0 ? (
//           <ul className="space-y-3">
//             {earnings.map(e => (
//               <li
//                 key={e._id}
//                 className="bg-white p-4 rounded-lg shadow-md flex justify-between"
//               >
//                 <span>{e.brand}</span>
//                 <span>${e.amount}</span>
//                 <span className="text-gray-500">{new Date(e.date).toLocaleDateString()}</span>
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p className="text-gray-500">No earnings data.</p>
//         )
//       )}

//       {tab === 'profile' && (
//         <div className="bg-white p-6 rounded-xl shadow-md max-w-md">
//           <h2 className="text-2xl font-semibold mb-4">Profile</h2>
//           <p><strong>Name:</strong> {profile.name}</p>
//           <p><strong>Email:</strong> {profile.email}</p>
//           <p><strong>Followers:</strong> {profile.followers}</p>
//           <p><strong>Industry:</strong> {profile.industry}</p>
//           <p><strong>Bio:</strong> {profile.bio}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// src/components/CreatorDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { motion } from 'framer-motion';
import {
  Bell,
  DollarSign,
  User,
  Loader2,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import Tabs from './Tabs';
import StatCard from './StatCard';

export default function CreatorDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [requests, setRequests]   = useState([]);
  const [earnings, setEarnings]   = useState([]);
  const [profile, setProfile]     = useState({});

  useEffect(() => {
    setLoading(true);
    Promise.all([
      axios.get('/promoter/requests'),
      axios.get('/promoter/earnings'),
      axios.get('/promoter/profile'),
    ])
      .then(([reqRes, earnRes, profRes]) => {
        setRequests(reqRes.data);
        setEarnings(earnRes.data || []);
        setProfile(profRes.data || {});
      })
      .catch(() => setError('Failed to load promoter data'))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const { data } = await axios.put(
        `/promoter/requests/${id}/status`,
        { status: newStatus }
      );
      setRequests(rs => rs.map(r => (r._id === id ? data : r)));
    } catch {
      alert('Could not update request status');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 size={48} className="animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-600 mt-6">{error}</p>;
  }

  const totalEarnings = earnings.reduce((sum, e) => sum + (e.amount || 0), 0);

  const TABS = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'requests',  label: 'Requests'  },
    { key: 'earnings',  label: 'Earnings'  },
    { key: 'profile',   label: 'Profile'   },
  ];

  return (
    <motion.div
      className="max-w-6xl mx-auto p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-4xl font-bold mb-6 text-indigo-700">
        Promoter Dashboard
      </h1>

      <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <StatCard
            icon={DollarSign}
            color="green"
            value={`$${totalEarnings}`}
            label="Total Earnings"
          />
          <StatCard
            icon={Bell}
            color="yellow"
            value={requests.filter(r => r.status === 'pending').length}
            label="Pending Requests"
          />
          <StatCard
            icon={User}
            color="indigo"
            value={profile.followers || 0}
            label="Followers"
          />
        </div>
      )}

      {activeTab === 'requests' && (
        requests.length ? (
          <ul className="space-y-4 mt-6">
            {requests.map(r => (
              <motion.li
                key={r._id}
                className="flex justify-between items-center bg-white p-6 rounded-xl shadow-md"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div>
                  <p className="text-lg font-semibold">{r.brand}</p>
                  <p className="text-gray-600">{r.campaign}</p>
                  <p className="mt-1">
                    Status:{' '}
                    <span className={`px-2 py-1 rounded ${
                      r.status === 'pending'
                        ? 'bg-yellow-200 text-yellow-800'
                        : r.status === 'accepted'
                          ? 'bg-green-200 text-green-800'
                          : 'bg-red-200 text-red-800'
                    }`}>
                      {r.status}
                    </span>
                  </p>
                </div>
                {r.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => updateStatus(r._id, 'accepted')}
                      className="flex items-center space-x-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                      <CheckCircle size={16}/> <span>Accept</span>
                    </button>
                    <button
                      onClick={() => updateStatus(r._id, 'rejected')}
                      className="flex items-center space-x-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                    >
                      <XCircle size={16}/> <span>Reject</span>
                    </button>
                  </div>
                )}
              </motion.li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 mt-6">No campaign requests.</p>
        )
      )}

      {activeTab === 'earnings' && (
        earnings.length ? (
          <ul className="space-y-3 mt-6">
            {earnings.map(e => (
              <li
                key={e._id}
                className="bg-white p-4 rounded-lg shadow-md flex justify-between"
              >
                <span>{e.brand}</span>
                <span>${e.amount}</span>
                <span className="text-gray-500">
                  {new Date(e.date).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 mt-6">No earnings data.</p>
        )
      )}

      {activeTab === 'profile' && (
        <div className="bg-white p-6 rounded-xl shadow-md max-w-md mt-6">
          <h2 className="text-2xl font-semibold mb-4">Profile</h2>
          <p><strong>Name:</strong>     {profile.name}</p>
          <p><strong>Email:</strong>    {profile.email}</p>
          <p><strong>Followers:</strong> {profile.followers}</p>
          <p><strong>Industry:</strong> {profile.industry}</p>
          <p><strong>Bio:</strong>      {profile.bio}</p>
        </div>
      )}
    </motion.div>
  );
}
