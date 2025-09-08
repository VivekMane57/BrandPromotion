// import React, { useState, useEffect, useMemo } from 'react';
// import axios from 'axios';
// import {
//   User,
//   Users,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   Search,
//   Loader2,
//   AlertCircle,
//   Check,
//   X,
// } from 'lucide-react';

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Admin Panel</h1>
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

// const PAGE_SIZE = 8;

// const AdminPanel = () => {
//   const [activeTab, setActiveTab] = useState('users');
//   const [users, setUsers] = useState([]);
//   const [promoterApprovals, setPromoterApprovals] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Pagination state
//   const [page, setPage] = useState(1);

//   // Confirmation modal state
//   const [modal, setModal] = useState({ visible: false, action: null, id: null });

//   // Fetch users & promoter approvals on mount or activeTab change
//   useEffect(() => {
//     setLoading(true);
//     setError(null);
//     const fetchUsers = axios.get('http://localhost:5000/api/admin/users');
//     const fetchApprovals = axios.get('http://localhost:5000/api/admin/promoter-approvals');

//     Promise.all([fetchUsers, fetchApprovals])
//       .then(([usersRes, approvalsRes]) => {
//         setUsers(usersRes.data);
//         setPromoterApprovals(approvalsRes.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load admin data');
//         setLoading(false);
//       });
//   }, []);

//   // Debounced search input handling
//   const [debouncedSearch, setDebouncedSearch] = useState(searchTerm);
//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
//     return () => clearTimeout(handler);
//   }, [searchTerm]);

//   // Filtered & paginated users
//   const filteredUsers = useMemo(() => {
//     return users.filter(u =>
//       u.name.toLowerCase().includes(debouncedSearch.toLowerCase())
//     );
//   }, [users, debouncedSearch]);

//   const paginatedUsers = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return filteredUsers.slice(start, start + PAGE_SIZE);
//   }, [filteredUsers, page]);

//   // Filtered & paginated promoter approvals
//   const filteredApprovals = useMemo(() => promoterApprovals, [promoterApprovals]);
//   const paginatedApprovals = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return filteredApprovals.slice(start, start + PAGE_SIZE);
//   }, [filteredApprovals, page]);

//   // Confirm modal open
//   const openConfirmModal = (action, id) => {
//     setModal({ visible: true, action, id });
//   };

//   // Confirm modal close
//   const closeModal = () => {
//     setModal({ visible: false, action: null, id: null });
//   };

//   // Approve promoter
//   const approvePromoter = (id) => {
//     axios.put(`http://localhost:5000/api/admin/promoter-approvals/${id}/approve`)
//       .then(res => {
//         setPromoterApprovals(promoterApprovals.map(p =>
//           p._id === id ? res.data : p
//         ));
//         closeModal();
//       })
//       .catch(() => alert('Failed to approve promoter'));
//   };

//   // Reject promoter
//   const rejectPromoter = (id) => {
//     axios.put(`http://localhost:5000/api/admin/promoter-approvals/${id}/reject`)
//       .then(res => {
//         setPromoterApprovals(promoterApprovals.map(p =>
//           p._id === id ? res.data : p
//         ));
//         closeModal();
//       })
//       .catch(() => alert('Failed to reject promoter'));
//   };

//   // Delete user
//   const deleteUser = (id) => {
//     axios.delete(`http://localhost:5000/api/admin/users/${id}`)
//       .then(() => {
//         setUsers(users.filter(u => u._id !== id));
//         closeModal();
//       })
//       .catch(() => alert('Failed to delete user'));
//   };

//   // Pagination controls
//   const totalPages = activeTab === 'users'
//     ? Math.ceil(filteredUsers.length / PAGE_SIZE)
//     : Math.ceil(filteredApprovals.length / PAGE_SIZE);


//   const renderPagination = () => {
//     if (totalPages <= 1) return null;

//     return (
//       <div className="flex justify-center space-x-2 mt-4">
//         <button
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//           className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
//         >
//           Prev
//         </button>
//         {[...Array(totalPages)].map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setPage(i + 1)}
//             className={`px-3 py-1 rounded ${page === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
//           >
//             {i + 1}
//           </button>
//         ))}
//         <button
//           disabled={page === totalPages}
//           onClick={() => setPage(page + 1)}
//           className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-5xl mx-auto flex justify-center items-center h-64">
//           <Loader2 size={48} className="animate-spin text-blue-600" />
//           <span className="ml-3 text-lg font-semibold">Loading admin data...</span>
//         </main>
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-5xl mx-auto flex flex-col items-center justify-center h-64 text-center">
//           <AlertCircle size={48} className="text-red-600 mb-4" />
//           <p className="text-red-600 text-lg font-semibold">{error}</p>
//         </main>
//       </>
//     );
//   }

//   return (
//     <>
//       <Header />

//       <main className="p-6 max-w-5xl mx-auto">
//         <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

//         {/* Tabs */}
//         <nav className="mb-6 flex space-x-4">
//           {['users', 'promoter-approvals'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => {
//                 setActiveTab(tab);
//                 setPage(1);
//                 setSearchTerm('');
//               }}
//               className={`px-4 py-2 rounded ${
//                 activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'
//               }`}
//             >
//               {tab === 'users' ? 'Users' : 'Promoter Approvals'}
//             </button>
//           ))}
//         </nav>

//         {/* Search (only on users tab) */}
//         {activeTab === 'users' && (
//           <div className="mb-4 relative max-w-md">
//             <Search className="absolute left-3 top-3 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search users by name..."
//               className="pl-10 border p-2 rounded w-full"
//               value={searchTerm}
//               onChange={e => setSearchTerm(e.target.value)}
//             />
//           </div>
//         )}

//         {/* Users tab */}
//         {activeTab === 'users' && (
//           <>
//             {paginatedUsers.length === 0 ? (
//               <p className="text-center text-gray-500 py-12">No users found.</p>
//             ) : (
//               <ul>
//                 {paginatedUsers.map(user => (
//                   <li key={user._id} className="mb-3 p-3 border rounded flex justify-between items-center hover:shadow">
//                     <div>
//                       <p className="font-semibold">{user.name}</p>
//                       <p className="text-sm text-gray-600">{user.email}</p>
//                       <p className="text-xs font-medium text-gray-700">Role: {user.role}</p>
//                     </div>
//                     <button
//                       onClick={() => openConfirmModal('deleteUser', user._id)}
//                       className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 flex items-center space-x-1"
//                     >
//                       <Trash2 size={16} /> <span>Delete</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {renderPagination()}
//           </>
//         )}

//         {/* Promoter approvals tab */}
//         {activeTab === 'promoter-approvals' && (
//           <>
//             {paginatedApprovals.length === 0 ? (
//               <p className="text-center text-gray-500 py-12">No promoter approvals pending.</p>
//             ) : (
//               <ul>
//                 {paginatedApprovals.map(promoter => (
//                   <li key={promoter._id} className="mb-3 p-3 border rounded flex justify-between items-center hover:shadow">
//                     <div>
//                       <p className="font-semibold">{promoter.name}</p>
//                       <p className="text-sm text-gray-600">Email: {promoter.email}</p>
//                       <p className="text-xs font-semibold">
//                         Status: <span className={`px-2 py-1 rounded ${promoter.status === 'pending' ? 'bg-yellow-300 text-yellow-800' : promoter.status === 'approved' ? 'bg-green-300 text-green-800' : 'bg-red-300 text-red-800'}`}>
//                           {promoter.status}
//                         </span>
//                       </p>
//                     </div>
//                     {promoter.status === 'pending' && (
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => openConfirmModal('approvePromoter', promoter._id)}
//                           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center space-x-2"
//                         >
//                           <CheckCircle size={16} /> Approve
//                         </button>
//                         <button
//                           onClick={() => openConfirmModal('rejectPromoter', promoter._id)}
//                           className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center space-x-2"
//                         >
//                           <XCircle size={16} /> Reject
//                         </button>
//                       </div>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {renderPagination()}
//           </>
//         )}

//         {/* Confirmation Modal */}
//         {modal.visible && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg">
//               <h3 className="text-lg font-semibold mb-4">Confirm Action</h3>
//               <p className="mb-6">
//                 Are you sure you want to{' '}
//                 {modal.action === 'deleteUser'
//                   ? 'delete this user?'
//                   : modal.action === 'approvePromoter'
//                   ? 'approve this promoter?'
//                   : 'reject this promoter?'}
//               </p>
//               <div className="flex justify-end space-x-4">
//                 <button
//                   onClick={closeModal}
//                   className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={() => {
//                     if (modal.action === 'deleteUser') deleteUser(modal.id);
//                     else if (modal.action === 'approvePromoter') approvePromoter(modal.id);
//                     else if (modal.action === 'rejectPromoter') rejectPromoter(modal.id);
//                   }}
//                   className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
//                 >
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default AdminPanel;

// import React, { useState, useEffect, useMemo } from 'react';
// import axios from 'axios';
// import {
//   User,
//   CheckCircle,
//   XCircle,
//   Trash2,
//   Search,
//   Loader2,
//   AlertCircle,
//   Check,
//   X,
// } from 'lucide-react';

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Admin Panel</h1>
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

// const PAGE_SIZE = 8;

// const AdminPanel = () => {
//   const [activeTab, setActiveTab] = useState('users');
//   const [users, setUsers] = useState([]);
//   const [promoterApprovals, setPromoterApprovals] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [debouncedSearch, setDebouncedSearch] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Pagination state
//   const [page, setPage] = useState(1);

//   // Confirmation modal state
//   const [modal, setModal] = useState({ visible: false, action: null, id: null });

//   // Fetch users & promoter approvals on mount
//   useEffect(() => {
//     setLoading(true);
//     setError(null);

//     const fetchUsers = axios.get('http://localhost:5000/api/admin/users');
//     const fetchApprovals = axios.get('http://localhost:5000/api/admin/promoter-approvals');

//     Promise.all([fetchUsers, fetchApprovals])
//       .then(([usersRes, approvalsRes]) => {
//         setUsers(usersRes.data);
//         setPromoterApprovals(approvalsRes.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load admin data');
//         setLoading(false);
//       });
//   }, []);

//   // Debounce search input to improve performance
//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
//     return () => clearTimeout(handler);
//   }, [searchTerm]);

//   // Filter users by debounced search term
//   const filteredUsers = useMemo(() => {
//     return users.filter(user =>
//       user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
//     );
//   }, [users, debouncedSearch]);

//   // Paginate users list
//   const paginatedUsers = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return filteredUsers.slice(start, start + PAGE_SIZE);
//   }, [filteredUsers, page]);

//   // Paginate promoter approvals list (no filter applied)
//   const paginatedApprovals = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return promoterApprovals.slice(start, start + PAGE_SIZE);
//   }, [promoterApprovals, page]);

//   // Modal control functions
//   const openConfirmModal = (action, id) => setModal({ visible: true, action, id });
//   const closeModal = () => setModal({ visible: false, action: null, id: null });

//   // Approve a promoter request
//   const approvePromoter = (id) => {
//     axios.put(`http://localhost:5000/api/admin/promoter-approvals/${id}/approve`)
//       .then(res => {
//         setPromoterApprovals(prev =>
//           prev.map(p => (p._id === id ? res.data : p))
//         );
//         closeModal();
//       })
//       .catch(() => alert('Failed to approve promoter'));
//   };

//   // Reject a promoter request
//   const rejectPromoter = (id) => {
//     axios.put(`http://localhost:5000/api/admin/promoter-approvals/${id}/reject`)
//       .then(res => {
//         setPromoterApprovals(prev =>
//           prev.map(p => (p._id === id ? res.data : p))
//         );
//         closeModal();
//       })
//       .catch(() => alert('Failed to reject promoter'));
//   };

//   // Delete a user
//   const deleteUser = (id) => {
//     axios.delete(`http://localhost:5000/api/admin/users/${id}`)
//       .then(() => {
//         setUsers(prev => prev.filter(u => u._id !== id));
//         closeModal();
//       })
//       .catch(() => alert('Failed to delete user'));
//   };

//   // Calculate total pages based on active tab
//   const totalPages = activeTab === 'users'
//     ? Math.ceil(filteredUsers.length / PAGE_SIZE)
//     : Math.ceil(promoterApprovals.length / PAGE_SIZE);

//   // Render pagination controls
//   const renderPagination = () => {
//     if (totalPages <= 1) return null;

//     return (
//       <div className="flex justify-center space-x-2 mt-4">
//         <button
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//           className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
//         >
//           Prev
//         </button>
//         {[...Array(totalPages)].map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setPage(i + 1)}
//             className={`px-3 py-1 rounded ${page === i + 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//           >
//             {i + 1}
//           </button>
//         ))}
//         <button
//           disabled={page === totalPages}
//           onClick={() => setPage(page + 1)}
//           className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex justify-center items-center h-64">
//           <Loader2 size={48} className="animate-spin text-indigo-600" />
//           <span className="ml-3 text-lg font-semibold">Loading admin data...</span>
//         </main>
//       </>
//     );
//   }

//   if (error) {
//     return (
//       <>
//         <Header />
//         <main className="p-6 max-w-6xl mx-auto flex flex-col items-center justify-center h-64 text-center">
//           <AlertCircle size={48} className="text-red-600 mb-4" />
//           <p className="text-red-600 text-lg font-semibold">{error}</p>
//         </main>
//       </>
//     );
//   }

//   return (
//     <>
//       <Header />
//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

//         {/* Tabs */}
//         <nav className="mb-6 flex space-x-4">
//           <button
//             className={`px-4 py-2 rounded ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//             onClick={() => { setActiveTab('users'); setPage(1); setSearchTerm(''); }}
//           >
//             Users
//           </button>
//           <button
//             className={`px-4 py-2 rounded ${activeTab === 'promoter-approvals' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//             onClick={() => { setActiveTab('promoter-approvals'); setPage(1); setSearchTerm(''); }}
//           >
//             Promoter Approvals
//           </button>
//         </nav>

//         {/* Search bar on users tab */}
//         {activeTab === 'users' && (
//           <div className="mb-4 relative max-w-md">
//             <Search className="absolute left-3 top-3 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search users by name..."
//               className="pl-10 border p-2 rounded w-full"
//               value={searchTerm}
//               onChange={e => setSearchTerm(e.target.value)}
//             />
//           </div>
//         )}

//         {/* Users list */}
//         {activeTab === 'users' && (
//           <>
//             {paginatedUsers.length === 0 ? (
//               <p className="text-center text-gray-500 py-12">No users found.</p>
//             ) : (
//               <ul>
//                 {paginatedUsers.map(user => (
//                   <li
//                     key={user._id}
//                     className="mb-3 p-3 border rounded flex justify-between items-center hover:shadow"
//                   >
//                     <div>
//                       <p className="font-semibold">{user.name}</p>
//                       <p className="text-sm text-gray-600">{user.email}</p>
//                       <p className="text-xs font-medium text-gray-700">Role: {user.role}</p>
//                     </div>
//                     <button
//                       onClick={() => openConfirmModal('deleteUser', user._id)}
//                       className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 flex items-center space-x-1"
//                     >
//                       <Trash2 size={16} /> <span>Delete</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {renderPagination()}
//           </>
//         )}

//         {/* Promoter approvals list */}
//         {activeTab === 'promoter-approvals' && (
//           <>
//             {paginatedApprovals.length === 0 ? (
//               <p className="text-center text-gray-500 py-12">No promoter approvals pending.</p>
//             ) : (
//               <ul>
//                 {paginatedApprovals.map(promoter => (
//                   <li
//                     key={promoter._id}
//                     className="mb-3 p-3 border rounded flex justify-between items-center hover:shadow"
//                   >
//                     <div>
//                       <p className="font-semibold">{promoter.name}</p>
//                       <p className="text-sm text-gray-600">Email: {promoter.email}</p>
//                       <p className="text-xs font-semibold">
//                         Status:{' '}
//                         <span
//                           className={`px-2 py-1 rounded ${
//                             promoter.status === 'pending'
//                               ? 'bg-yellow-300 text-yellow-800'
//                               : promoter.status === 'approved'
//                               ? 'bg-green-300 text-green-800'
//                               : 'bg-red-300 text-red-800'
//                           }`}
//                         >
//                           {promoter.status}
//                         </span>
//                       </p>
//                     </div>
//                     {promoter.status === 'pending' && (
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => openConfirmModal('approvePromoter', promoter._id)}
//                           className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center space-x-2"
//                         >
//                           <CheckCircle size={16} /> Approve
//                         </button>
//                         <button
//                           onClick={() => openConfirmModal('rejectPromoter', promoter._id)}
//                           className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center space-x-2"
//                         >
//                           <XCircle size={16} /> Reject
//                         </button>
//                       </div>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {renderPagination()}
//           </>
//         )}

//         {/* Confirmation Modal */}
//         {modal.visible && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg">
//               <h3 className="text-lg font-semibold mb-4">Confirm Action</h3>
//               <p className="mb-6">
//                 Are you sure you want to{' '}
//                 {modal.action === 'deleteUser'
//                   ? 'delete this user?'
//                   : modal.action === 'approvePromoter'
//                   ? 'approve this promoter?'
//                   : 'reject this promoter?'}
//               </p>
//               <div className="flex justify-end space-x-4">
//                 <button
//                   onClick={closeModal}
//                   className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={() => {
//                     if (modal.action === 'deleteUser') deleteUser(modal.id);
//                     else if (modal.action === 'approvePromoter') approvePromoter(modal.id);
//                     else if (modal.action === 'rejectPromoter') rejectPromoter(modal.id);
//                   }}
//                   className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
//                 >
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default AdminPanel;
// src/components/AdminConsole.jsx
import React, { useState, useEffect, useMemo } from 'react';
import axios from '../api/axios';
import {
  Loader2,
} from 'lucide-react';

const AdminConsole = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState({ visible: false, action: '', id: '' });
  const PAGE_SIZE = 8;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    axios
      .all([
        axios.get('/admin/users'),
        axios.get('/admin/promoter-approvals')
      ])
      .then(([usersRes, approvalsRes]) => {
        setUsers(usersRes.data);
        setApprovals(approvalsRes.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load admin data');
        setLoading(false);
      });
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));
  }, [users, search]);

  const paginatedData = useMemo(() => {
    const list = activeTab === 'users' ? filteredUsers : approvals;
    const start = (page - 1) * PAGE_SIZE;
    return list.slice(start, start + PAGE_SIZE);
  }, [activeTab, filteredUsers, approvals, page]);

  const handleModal = (action, id) => setModal({ visible: true, action, id });
  const closeModal = () => setModal({ visible: false, action: '', id: '' });

  const confirmAction = async () => {
    const { action, id } = modal;
    try {
      if (action === 'deleteUser') {
        await axios.delete(`/admin/users/${id}`);
        setUsers(prev => prev.filter(u => u._id !== id));
      } else if (action === 'approvePromoter') {
        const res = await axios.put(`/admin/promoter-approvals/${id}/approve`);
        setApprovals(prev => prev.map(p => (p._id === id ? res.data : p)));
      } else if (action === 'rejectPromoter') {
        const res = await axios.put(`/admin/promoter-approvals/${id}/reject`);
        setApprovals(prev => prev.map(p => (p._id === id ? res.data : p)));
      }
    } catch {
      alert('Action failed');
    } finally {
      closeModal();
    }
  };

  if (loading)
    return <div className="text-center py-16"><Loader2 className="animate-spin mx-auto" size={40} /></div>;

  if (error)
    return <div className="text-center py-10 text-red-600">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      {/* Tab Buttons */}
      <div className="flex gap-4 mb-4">
        <button className={`px-4 py-2 rounded ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`} onClick={() => { setActiveTab('users'); setPage(1); }}>Users</button>
        <button className={`px-4 py-2 rounded ${activeTab === 'approvals' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`} onClick={() => { setActiveTab('approvals'); setPage(1); }}>Promoter Approvals</button>
      </div>

      {/* Search Bar */}
      {activeTab === 'users' && (
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border px-3 py-2 rounded mb-4 w-full"
        />
      )}

      {/* Data List */}
      <ul className="space-y-3">
        {paginatedData.map(item => (
          <li key={item._id} className="p-4 border rounded flex justify-between items-center">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-500">{item.email}</p>
              <p className="text-xs">{activeTab === 'users' ? `Role: ${item.role}` : `Status: ${item.status}`}</p>
            </div>
            <div className="flex gap-2">
              {activeTab === 'users' ? (
                <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => handleModal('deleteUser', item._id)}>Delete</button>
              ) : (
                <>
                  <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => handleModal('approvePromoter', item._id)}>Approve</button>
                  <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => handleModal('rejectPromoter', item._id)}>Reject</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Confirm Modal */}
      {modal.visible && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow max-w-sm w-full">
            <h3 className="text-lg font-bold mb-2">Confirm</h3>
            <p className="mb-4">Are you sure you want to {modal.action.replace(/([A-Z])/g, ' $1').toLowerCase()}?</p>
            <div className="flex justify-end gap-3">
              <button onClick={closeModal} className="px-3 py-1 border rounded">Cancel</button>
              <button onClick={confirmAction} className="px-4 py-1 bg-indigo-600 text-white rounded">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminConsole;
