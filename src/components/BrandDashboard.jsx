// import React, { useState, useEffect, useMemo } from 'react';
// import axios from 'axios';
// import {
//   Search,
//   Heart,
//   Plus,
//   Eye,
//   Trash2,
//   Filter,
//   ChevronDown,
//   ChevronUp,
//   X,
// } from 'lucide-react';

// const industries = ['Fitness', 'Technology', 'Beauty', 'Fashion', 'Food'];

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Client Panel</h1>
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

// const ClientPanel = () => {
//   const [activeTab, setActiveTab] = useState('search');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filtersVisible, setFiltersVisible] = useState(false);
//   const [industryFilter, setIndustryFilter] = useState('');
//   const [minFollowers, setMinFollowers] = useState('');
//   const [maxFollowers, setMaxFollowers] = useState('');
//   const [promoters, setPromoters] = useState([]);
//   const [savedPromoters, setSavedPromoters] = useState([]);
//   const [campaigns, setCampaigns] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [page, setPage] = useState(1);
//   const [selectedPromoter, setSelectedPromoter] = useState(null);

//   // Fetch promoters on mount
//   useEffect(() => {
//     setLoading(true);
//     axios.get('http://localhost:5000/api/promoters')
//       .then(res => {
//         setPromoters(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoters');
//         setLoading(false);
//       });
//   }, []);

//   // Filtering & searching
//   const filteredPromoters = useMemo(() => {
//     return promoters.filter(p => {
//       const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
//       const matchesIndustry = industryFilter ? p.industry === industryFilter : true;
//       const followers = p.followers || 0;
//       const matchesMin = minFollowers ? followers >= +minFollowers : true;
//       const matchesMax = maxFollowers ? followers <= +maxFollowers : true;
//       return matchesSearch && matchesIndustry && matchesMin && matchesMax;
//     });
//   }, [promoters, searchTerm, industryFilter, minFollowers, maxFollowers]);

//   const paginatedPromoters = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return filteredPromoters.slice(start, start + PAGE_SIZE);
//   }, [filteredPromoters, page]);

//   // Save promoter
//   const savePromoter = (p) => {
//     if (!savedPromoters.find(sp => sp._id === p._id)) {
//       setSavedPromoters([...savedPromoters, p]);
//     }
//   };
//   const removeSavedPromoter = (id) => {
//     setSavedPromoters(savedPromoters.filter(p => p._id !== id));
//   };

//   // Create campaign
//   const createCampaign = (promoter) => {
//     const newCampaign = {
//       id: Date.now(),
//       promoter,
//       status: 'Draft',
//       budget: promoter.fee || 0,
//       createdAt: new Date().toLocaleDateString(),
//       name: `Campaign with ${promoter.name}`,
//     };
//     setCampaigns([...campaigns, newCampaign]);
//     setActiveTab('campaigns');
//   };

//   const totalPages = Math.ceil(filteredPromoters.length / PAGE_SIZE);

//   const renderPagination = () => {
//     if (totalPages <= 1) return null;
//     return (
//       <div className="flex justify-center space-x-2 mt-4">
//         <button
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//           className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
//         >Prev</button>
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
//         >Next</button>
//       </div>
//     );
//   };

//   if (loading) return <p className="p-6 text-center">Loading promoters...</p>;
//   if (error) return <p className="p-6 text-center text-red-600">{error}</p>;

//   return (
//     <>
//       <Header />

//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-8">Client Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['search', 'saved', 'campaigns'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => { setActiveTab(tab); setPage(1); }}
//               className={`px-4 py-2 rounded font-semibold ${
//                 activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'
//               }`}
//             >
//               {tab === 'search' ? 'Find Promoters' : tab === 'saved' ? 'Saved Promoters' : 'Campaigns'}
//             </button>
//           ))}
//         </nav>

//         {/* Search Tab */}
//         {activeTab === 'search' && (
//           <>
//             <div className="mb-4 flex items-center space-x-3">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="search"
//                   className="w-full pl-10 pr-4 py-2 border rounded shadow focus:outline-indigo-500"
//                   placeholder="Search promoters by name..."
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                 />
//               </div>

//               <button
//                 onClick={() => setFiltersVisible(!filtersVisible)}
//                 className="flex items-center space-x-1 px-4 py-2 border rounded hover:bg-gray-100"
//               >
//                 <Filter size={18} />
//                 <span>{filtersVisible ? 'Hide Filters' : 'Show Filters'}</span>
//                 {filtersVisible ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//               </button>
//             </div>

//             {filtersVisible && (
//               <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <select
//                   value={industryFilter}
//                   onChange={e => setIndustryFilter(e.target.value)}
//                   className="border rounded p-2"
//                 >
//                   <option value="">All Industries</option>
//                   {industries.map(i => (
//                     <option key={i} value={i}>{i}</option>
//                   ))}
//                 </select>
//                 <input
//                   type="number"
//                   placeholder="Min Followers"
//                   value={minFollowers}
//                   onChange={e => setMinFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//                 <input
//                   type="number"
//                   placeholder="Max Followers"
//                   value={maxFollowers}
//                   onChange={e => setMaxFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//               </div>
//             )}

//             {filteredPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No promoters match your search.</p>
//             ) : (
//               <>
//                 <ul className="space-y-4">
//                   {paginatedPromoters.map(promoter => (
//                     <li key={promoter._id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                       <div>
//                         <p
//                           onClick={() => setSelectedPromoter(promoter)}
//                           className="font-semibold text-indigo-700 hover:underline cursor-pointer"
//                         >
//                           {promoter.name}
//                         </p>
//                         <p className="text-sm text-gray-600">{promoter.followers?.toLocaleString() || 0} followers</p>
//                         <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                         <p className="text-sm text-gray-600">Industry: {promoter.industry || 'N/A'}</p>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => savePromoter(promoter)}
//                           className="flex items-center space-x-1 bg-gray-200 hover:bg-gray-300 rounded px-3 py-1"
//                           disabled={savedPromoters.some(sp => sp._id === promoter._id)}
//                         >
//                           <Heart size={16} className={savedPromoters.some(sp => sp._id === promoter._id) ? 'text-red-500' : 'text-gray-600'} />
//                           <span>{savedPromoters.some(sp => sp._id === promoter._id) ? 'Saved' : 'Save'}</span>
//                         </button>
//                         <button
//                           onClick={() => createCampaign(promoter)}
//                           className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1"
//                         >
//                           <Plus size={16} /> <span>Hire</span>
//                         </button>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//                 {renderPagination()}
//               </>
//             )}
//           </>
//         )}

//         {/* Saved Tab */}
//         {activeTab === 'saved' && (
//           <>
//             {savedPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No saved promoters yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {savedPromoters.map(promoter => (
//                   <li key={promoter._id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                     <div>
//                       <p className="font-semibold">{promoter.name}</p>
//                       <p className="text-sm text-gray-600">{promoter.followers?.toLocaleString() || 0} followers</p>
//                       <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                       <p className="text-sm text-gray-600">Industry: {promoter.industry || 'N/A'}</p>
//                     </div>
//                     <button
//                       onClick={() => removeSavedPromoter(promoter._id)}
//                       className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white rounded px-3 py-1"
//                     >
//                       <Trash2 size={16} /> <span>Remove</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Campaigns Tab */}
//         {activeTab === 'campaigns' && (
//           <>
//             {campaigns.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No campaigns created yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {campaigns.map(campaign => (
//                   <li key={campaign.id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                     <div>
//                       <p className="font-semibold">{campaign.name}</p>
//                       <p>Status: {campaign.status}</p>
//                       <p>Budget: ${campaign.budget}</p>
//                       <p>Created: {campaign.createdAt}</p>
//                     </div>
//                     <button className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1">
//                       <Eye size={16} /> <span>View</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Promoter Detail Modal */}
//         {selectedPromoter && (
//           <div
//             className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-6 z-50"
//             onClick={() => setSelectedPromoter(null)}
//           >
//             <div
//               className="bg-white p-6 rounded shadow-lg max-w-md w-full relative"
//               onClick={e => e.stopPropagation()}
//             >
//               <button
//                 onClick={() => setSelectedPromoter(null)}
//                 className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
//               >
//                 <X size={24} />
//               </button>
//               <h2 className="text-2xl font-bold mb-4">{selectedPromoter.name}</h2>
//               <p><strong>Followers:</strong> {selectedPromoter.followers?.toLocaleString() || 0}</p>
//               <p><strong>Fee:</strong> ${selectedPromoter.fee || 0}</p>
//               <p><strong>Industry:</strong> {selectedPromoter.industry || 'N/A'}</p>
//               <p><strong>Description:</strong> {selectedPromoter.description || 'No description provided.'}</p>
//             </div>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default ClientPanel;

// import React, { useState, useEffect, useMemo } from 'react';
// import axios from 'axios';
// import {
//   Search,
//   Heart,
//   Plus,
//   Eye,
//   Trash2,
//   Filter,
//   ChevronDown,
//   ChevronUp,
//   X,
// } from 'lucide-react';

// const industries = ['Fitness', 'Technology', 'Beauty', 'Fashion', 'Food'];
// const PAGE_SIZE = 8;

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Client Panel</h1>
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

// const ClientPanel = () => {
//   const [activeTab, setActiveTab] = useState('search');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filtersVisible, setFiltersVisible] = useState(false);
//   const [industryFilter, setIndustryFilter] = useState('');
//   const [minFollowers, setMinFollowers] = useState('');
//   const [maxFollowers, setMaxFollowers] = useState('');
//   const [promoters, setPromoters] = useState([]);
//   const [savedPromoters, setSavedPromoters] = useState([]);
//   const [campaigns, setCampaigns] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [page, setPage] = useState(1);
//   const [selectedPromoter, setSelectedPromoter] = useState(null);

//   // Campaign creation form state
//   const [newCampaign, setNewCampaign] = useState({
//     name: '',
//     startDate: '',
//     endDate: '',
//     budget: '',
//     objective: '',
//   });

//   useEffect(() => {
//     setLoading(true);
//     axios.get('http://localhost:5000/api/promoters')
//       .then(res => {
//         setPromoters(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoters');
//         setLoading(false);
//       });
//   }, []);

//   const filteredPromoters = useMemo(() => {
//     return promoters.filter(p => {
//       const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
//       const matchesIndustry = industryFilter ? p.industry === industryFilter : true;
//       const followers = p.followers || 0;
//       const matchesMin = minFollowers ? followers >= +minFollowers : true;
//       const matchesMax = maxFollowers ? followers <= +maxFollowers : true;
//       return matchesSearch && matchesIndustry && matchesMin && matchesMax;
//     });
//   }, [promoters, searchTerm, industryFilter, minFollowers, maxFollowers]);

//   const paginatedPromoters = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return filteredPromoters.slice(start, start + PAGE_SIZE);
//   }, [filteredPromoters, page]);

//   const savePromoter = (p) => {
//     if (!savedPromoters.find(sp => sp._id === p._id)) {
//       setSavedPromoters([...savedPromoters, p]);
//     }
//   };

//   const removeSavedPromoter = (id) => {
//     setSavedPromoters(savedPromoters.filter(p => p._id !== id));
//   };

//   const createCampaign = (promoter) => {
//     const newCamp = {
//       id: Date.now(),
//       promoter,
//       status: 'Draft',
//       budget: promoter.fee || 0,
//       createdAt: new Date().toLocaleDateString(),
//       name: `Campaign with ${promoter.name}`,
//     };
//     setCampaigns([...campaigns, newCamp]);
//     setActiveTab('campaigns');
//   };

//   // Campaign form handlers
//   const handleCampaignFormChange = (e) => {
//     setNewCampaign(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const submitNewCampaign = () => {
//     if (!newCampaign.name || !newCampaign.budget) {
//       alert('Please fill in the campaign name and budget.');
//       return;
//     }
//     setCampaigns([...campaigns, { ...newCampaign, id: Date.now(), status: 'Draft', createdAt: new Date().toLocaleDateString() }]);
//     setNewCampaign({ name: '', startDate: '', endDate: '', budget: '', objective: '' });
//     setActiveTab('campaigns');
//   };

//   const deleteCampaign = (id) => {
//     if(window.confirm('Are you sure you want to delete this campaign?')){
//       setCampaigns(campaigns.filter(c => c.id !== id));
//     }
//   };

//   const totalPages = Math.ceil(filteredPromoters.length / PAGE_SIZE);

//   const renderPagination = () => {
//     if (totalPages <= 1) return null;
//     return (
//       <div className="flex justify-center space-x-2 mt-4">
//         <button disabled={page === 1} onClick={() => setPage(page - 1)} className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50">Prev</button>
//         {[...Array(totalPages)].map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setPage(i + 1)}
//             className={`px-3 py-1 rounded ${page === i + 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//           >
//             {i + 1}
//           </button>
//         ))}
//         <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50">Next</button>
//       </div>
//     );
//   };

//   if (loading) return <p className="p-6 text-center">Loading promoters...</p>;
//   if (error) return <p className="p-6 text-center text-red-600">{error}</p>;

//   return (
//     <>
//       <Header />
//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-8">Client Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['search', 'saved', 'campaigns', 'create-campaign'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => { setActiveTab(tab); setPage(1); }}
//               className={`px-4 py-2 rounded font-semibold ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//             >
//               {tab === 'search' ? 'Find Promoters' : tab === 'saved' ? 'Saved Promoters' : tab === 'campaigns' ? 'Campaigns' : 'Create Campaign'}
//             </button>
//           ))}
//         </nav>

//         {/* Search Tab */}
//         {activeTab === 'search' && (
//           <>
//             <div className="mb-4 flex items-center space-x-3">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="search"
//                   className="w-full pl-10 pr-4 py-2 border rounded shadow focus:outline-indigo-500"
//                   placeholder="Search promoters by name..."
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                 />
//               </div>

//               <button
//                 onClick={() => setFiltersVisible(!filtersVisible)}
//                 className="flex items-center space-x-1 px-4 py-2 border rounded hover:bg-gray-100"
//               >
//                 <Filter size={18} />
//                 <span>{filtersVisible ? 'Hide Filters' : 'Show Filters'}</span>
//                 {filtersVisible ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//               </button>
//             </div>

//             {filtersVisible && (
//               <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <select
//                   value={industryFilter}
//                   onChange={e => setIndustryFilter(e.target.value)}
//                   className="border rounded p-2"
//                 >
//                   <option value="">All Industries</option>
//                   {industries.map(i => (
//                     <option key={i} value={i}>{i}</option>
//                   ))}
//                 </select>
//                 <input
//                   type="number"
//                   placeholder="Min Followers"
//                   value={minFollowers}
//                   onChange={e => setMinFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//                 <input
//                   type="number"
//                   placeholder="Max Followers"
//                   value={maxFollowers}
//                   onChange={e => setMaxFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//               </div>
//             )}

//             {filteredPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No promoters match your search.</p>
//             ) : (
//               <>
//                 <ul className="space-y-4">
//                   {paginatedPromoters.map(promoter => (
//                     <li key={promoter._id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                       <div>
//                         <p
//                           onClick={() => setSelectedPromoter(promoter)}
//                           className="font-semibold text-indigo-700 hover:underline cursor-pointer"
//                         >
//                           {promoter.name}
//                         </p>
//                         <p className="text-sm text-gray-600">{promoter.followers?.toLocaleString() || 0} followers</p>
//                         <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                         <p className="text-sm text-gray-600">Industry: {promoter.industry || 'N/A'}</p>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => savePromoter(promoter)}
//                           className="flex items-center space-x-1 bg-gray-200 hover:bg-gray-300 rounded px-3 py-1"
//                           disabled={savedPromoters.some(sp => sp._id === promoter._id)}
//                         >
//                           <Heart size={16} className={savedPromoters.some(sp => sp._id === promoter._id) ? 'text-red-500' : 'text-gray-600'} />
//                           <span>{savedPromoters.some(sp => sp._id === promoter._id) ? 'Saved' : 'Save'}</span>
//                         </button>
//                         <button
//                           onClick={() => createCampaign(promoter)}
//                           className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1"
//                         >
//                           <Plus size={16} /> <span>Hire</span>
//                         </button>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//                 {renderPagination()}
//               </>
//             )}
//           </>
//         )}

//         {/* Saved Tab */}
//         {activeTab === 'saved' && (
//           <>
//             {savedPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No saved promoters yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {savedPromoters.map(promoter => (
//                   <li key={promoter._id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                     <div>
//                       <p className="font-semibold">{promoter.name}</p>
//                       <p className="text-sm text-gray-600">{promoter.followers?.toLocaleString() || 0} followers</p>
//                       <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                       <p className="text-sm text-gray-600">Industry: {promoter.industry || 'N/A'}</p>
//                     </div>
//                     <button
//                       onClick={() => removeSavedPromoter(promoter._id)}
//                       className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white rounded px-3 py-1"
//                     >
//                       <Trash2 size={16} /> <span>Remove</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Campaigns Tab */}
//         {activeTab === 'campaigns' && (
//           <>
//             {campaigns.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No campaigns created yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {campaigns.map(campaign => (
//                   <li key={campaign.id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                     <div>
//                       <p className="font-semibold">{campaign.name}</p>
//                       <p>Status: {campaign.status}</p>
//                       <p>Budget: ${campaign.budget}</p>
//                       <p>Created: {campaign.createdAt}</p>
//                     </div>
//                     <button className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1">
//                       <Eye size={16} /> <span>View</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Create Campaign Tab */}
//         {activeTab === 'create-campaign' && (
//           <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
//             <h2 className="text-2xl font-bold mb-4">Create New Campaign</h2>
//             <form onSubmit={e => {
//               e.preventDefault();
//               submitNewCampaign();
//             }}>
//               <input
//                 name="name"
//                 placeholder="Campaign Name"
//                 className="w-full mb-2 p-2 border rounded"
//                 value={newCampaign.name}
//                 onChange={handleCampaignFormChange}
//                 required
//               />
//               <label className="block mb-1 font-semibold">Start Date</label>
//               <input
//                 name="startDate"
//                 type="date"
//                 className="w-full mb-2 p-2 border rounded"
//                 value={newCampaign.startDate}
//                 onChange={handleCampaignFormChange}
//               />
//               <label className="block mb-1 font-semibold">End Date</label>
//               <input
//                 name="endDate"
//                 type="date"
//                 className="w-full mb-2 p-2 border rounded"
//                 value={newCampaign.endDate}
//                 onChange={handleCampaignFormChange}
//               />
//               <input
//                 name="budget"
//                 type="number"
//                 placeholder="Budget"
//                 className="w-full mb-2 p-2 border rounded"
//                 value={newCampaign.budget}
//                 onChange={handleCampaignFormChange}
//                 required
//               />
//               <textarea
//                 name="objective"
//                 placeholder="Objective"
//                 className="w-full mb-2 p-2 border rounded"
//                 value={newCampaign.objective}
//                 onChange={handleCampaignFormChange}
//               />
//               <button
//                 type="submit"
//                 className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700"
//               >
//                 Create Campaign
//               </button>
//             </form>
//           </div>
//         )}

//         {/* Promoter Detail Modal */}
//         {selectedPromoter && (
//           <div
//             className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-6 z-50"
//             onClick={() => setSelectedPromoter(null)}
//           >
//             <div
//               className="bg-white p-6 rounded shadow-lg max-w-md w-full relative"
//               onClick={e => e.stopPropagation()}
//             >
//               <button
//                 onClick={() => setSelectedPromoter(null)}
//                 className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
//               >
//                 <X size={24} />
//               </button>
//               <h2 className="text-2xl font-bold mb-4">{selectedPromoter.name}</h2>
//               <p><strong>Followers:</strong> {selectedPromoter.followers?.toLocaleString() || 0}</p>
//               <p><strong>Fee:</strong> ${selectedPromoter.fee || 0}</p>
//               <p><strong>Industry:</strong> {selectedPromoter.industry || 'N/A'}</p>
//               <p><strong>Description:</strong> {selectedPromoter.description || 'No description provided.'}</p>
//             </div>
//           </div>
//         )}
//       </main>
//       <Footer />
//     </>
//   );
// };

// export default ClientPanel;

// import React, { useState, useEffect, useMemo } from 'react';
// import axios from 'axios';
// import {
//   Search,
//   Heart,
//   Plus,
//   Eye,
//   Trash2,
//   Filter,
//   ChevronDown,
//   ChevronUp,
//   X,
// } from 'lucide-react';

// const industries = ['Fitness', 'Technology', 'Beauty', 'Fashion', 'Food'];
// const PAGE_SIZE = 8;

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Client Panel</h1>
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

// const ClientPanel = () => {
//   const [activeTab, setActiveTab] = useState('search');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filtersVisible, setFiltersVisible] = useState(false);
//   const [industryFilter, setIndustryFilter] = useState('');
//   const [minFollowers, setMinFollowers] = useState('');
//   const [maxFollowers, setMaxFollowers] = useState('');
//   const [promoters, setPromoters] = useState([]);
//   const [savedPromoters, setSavedPromoters] = useState([]);
//   const [campaigns, setCampaigns] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [page, setPage] = useState(1);
//   const [selectedPromoter, setSelectedPromoter] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     axios.get('http://localhost:5000/api/promoters')
//       .then(res => {
//         setPromoters(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoters');
//         setLoading(false);
//       });
//   }, []);

//   const filteredPromoters = useMemo(() => {
//     return promoters.filter(p => {
//       const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
//       const matchesIndustry = industryFilter ? p.industry === industryFilter : true;
//       const followers = p.followers || 0;
//       const matchesMin = minFollowers ? followers >= +minFollowers : true;
//       const matchesMax = maxFollowers ? followers <= +maxFollowers : true;
//       return matchesSearch && matchesIndustry && matchesMin && matchesMax;
//     });
//   }, [promoters, searchTerm, industryFilter, minFollowers, maxFollowers]);

//   const paginatedPromoters = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return filteredPromoters.slice(start, start + PAGE_SIZE);
//   }, [filteredPromoters, page]);

//   const savePromoter = async (p) => {
//     if (!savedPromoters.find(sp => sp._id === p._id)) {
//       // Optionally send to backend here
//       setSavedPromoters([...savedPromoters, p]);
//     }
//   };

//   const removeSavedPromoter = async (id) => {
//     // Optionally send to backend here
//     setSavedPromoters(savedPromoters.filter(p => p._id !== id));
//   };

//   const createCampaign = async (promoter) => {
//     const newCampaign = {
//       promoterId: promoter._id,
//       status: 'Draft',
//       budget: promoter.fee || 0,
//       createdAt: new Date(),
//       name: `Campaign with ${promoter.name}`,
//     };
//     // Optionally send campaign to backend here
//     setCampaigns([...campaigns, newCampaign]);
//     setActiveTab('campaigns');
//   };

//   const totalPages = Math.ceil(filteredPromoters.length / PAGE_SIZE);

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

//   if (loading) return <p className="p-6 text-center">Loading promoters...</p>;
//   if (error) return <p className="p-6 text-center text-red-600">{error}</p>;

//   return (
//     <>
//       <Header />

//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-8">Client Panel</h1>

//         <nav className="mb-6 flex space-x-4">
//           {['search', 'saved', 'campaigns'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => { setActiveTab(tab); setPage(1); }}
//               className={`px-4 py-2 rounded font-semibold ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//             >
//               {tab === 'search' ? 'Find Promoters' : tab === 'saved' ? 'Saved Promoters' : 'Campaigns'}
//             </button>
//           ))}
//         </nav>

//         {/* Search Tab */}
//         {activeTab === 'search' && (
//           <>
//             <div className="mb-4 flex items-center space-x-3">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="search"
//                   className="w-full pl-10 pr-4 py-2 border rounded shadow focus:outline-indigo-500"
//                   placeholder="Search promoters by name..."
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                 />
//               </div>

//               <button
//                 onClick={() => setFiltersVisible(!filtersVisible)}
//                 className="flex items-center space-x-1 px-4 py-2 border rounded hover:bg-gray-100"
//               >
//                 <Filter size={18} />
//                 <span>{filtersVisible ? 'Hide Filters' : 'Show Filters'}</span>
//                 {filtersVisible ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//               </button>
//             </div>

//             {filtersVisible && (
//               <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <select
//                   value={industryFilter}
//                   onChange={e => setIndustryFilter(e.target.value)}
//                   className="border rounded p-2"
//                 >
//                   <option value="">All Industries</option>
//                   {industries.map(i => (
//                     <option key={i} value={i}>{i}</option>
//                   ))}
//                 </select>
//                 <input
//                   type="number"
//                   placeholder="Min Followers"
//                   value={minFollowers}
//                   onChange={e => setMinFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//                 <input
//                   type="number"
//                   placeholder="Max Followers"
//                   value={maxFollowers}
//                   onChange={e => setMaxFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//               </div>
//             )}

//             {filteredPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No promoters match your search.</p>
//             ) : (
//               <>
//                 <ul className="space-y-4">
//                   {paginatedPromoters.map(promoter => (
//                     <li key={promoter._id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                       <div>
//                         <p
//                           onClick={() => setSelectedPromoter(promoter)}
//                           className="font-semibold text-indigo-700 hover:underline cursor-pointer"
//                         >
//                           {promoter.name}
//                         </p>
//                         <p className="text-sm text-gray-600">{promoter.followers?.toLocaleString() || 0} followers</p>
//                         <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                         <p className="text-sm text-gray-600">Industry: {promoter.industry || 'N/A'}</p>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => savePromoter(promoter)}
//                           className="flex items-center space-x-1 bg-gray-200 hover:bg-gray-300 rounded px-3 py-1"
//                           disabled={savedPromoters.some(sp => sp._id === promoter._id)}
//                         >
//                           <Heart size={16} className={savedPromoters.some(sp => sp._id === promoter._id) ? 'text-red-500' : 'text-gray-600'} />
//                           <span>{savedPromoters.some(sp => sp._id === promoter._id) ? 'Saved' : 'Save'}</span>
//                         </button>
//                         <button
//                           onClick={() => createCampaign(promoter)}
//                           className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1"
//                         >
//                           <Plus size={16} /> <span>Hire</span>
//                         </button>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//                 {/* Pagination */}
//                 {totalPages > 1 && (
//                   <div className="flex justify-center space-x-2 mt-4">
//                     <button
//                       disabled={page === 1}
//                       onClick={() => setPage(page - 1)}
//                       className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
//                     >
//                       Prev
//                     </button>
//                     {[...Array(totalPages)].map((_, i) => (
//                       <button
//                         key={i}
//                         onClick={() => setPage(i + 1)}
//                         className={`px-3 py-1 rounded ${page === i + 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
//                       >
//                         {i + 1}
//                       </button>
//                     ))}
//                     <button
//                       disabled={page === totalPages}
//                       onClick={() => setPage(page + 1)}
//                       className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
//                     >
//                       Next
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </>
//         )}

//         {/* Saved Tab */}
//         {activeTab === 'saved' && (
//           <>
//             {savedPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No saved promoters yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {savedPromoters.map(promoter => (
//                   <li key={promoter._id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                     <div>
//                       <p className="font-semibold">{promoter.name}</p>
//                       <p className="text-sm text-gray-600">{promoter.followers?.toLocaleString() || 0} followers</p>
//                       <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                       <p className="text-sm text-gray-600">Industry: {promoter.industry || 'N/A'}</p>
//                     </div>
//                     <button
//                       onClick={() => removeSavedPromoter(promoter._id)}
//                       className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white rounded px-3 py-1"
//                     >
//                       <Trash2 size={16} /> <span>Remove</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Campaigns Tab */}
//         {activeTab === 'campaigns' && (
//           <>
//             {campaigns.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No campaigns created yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {campaigns.map(campaign => (
//                   <li key={campaign.id} className="bg-white rounded shadow p-4 flex justify-between items-center">
//                     <div>
//                       <p className="font-semibold">{campaign.name}</p>
//                       <p>Status: {campaign.status}</p>
//                       <p>Budget: ${campaign.budget}</p>
//                       <p>Created: {campaign.createdAt.toLocaleDateString()}</p>
//                     </div>
//                     <button className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1">
//                       <Eye size={16} /> <span>View</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Promoter Detail Modal */}
//         {selectedPromoter && (
//           <div
//             className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-6 z-50"
//             onClick={() => setSelectedPromoter(null)}
//           >
//             <div
//               className="bg-white p-6 rounded shadow-lg max-w-md w-full relative"
//               onClick={e => e.stopPropagation()}
//             >
//               <button
//                 onClick={() => setSelectedPromoter(null)}
//                 className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
//               >
//                 <X size={24} />
//               </button>
//               <h2 className="text-2xl font-bold mb-4">{selectedPromoter.name}</h2>
//               <p><strong>Followers:</strong> {selectedPromoter.followers?.toLocaleString() || 0}</p>
//               <p><strong>Fee:</strong> ${selectedPromoter.fee || 0}</p>
//               <p><strong>Industry:</strong> {selectedPromoter.industry || 'N/A'}</p>
//               <p><strong>Description:</strong> {selectedPromoter.description || 'No description provided.'}</p>
//             </div>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default ClientPanel;


// src/components/ClientPanel.jsx
// import React, { useState, useEffect, useMemo } from 'react';
// import axios from 'axios';
// import {
//   Search,
//   Heart,
//   Plus,
//   Eye,
//   Trash2,
//   Filter,
//   ChevronDown,
//   ChevronUp,
//   X,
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

// const industries = ['Fitness', 'Technology', 'Beauty', 'Fashion', 'Food'];
// const PAGE_SIZE = 8;

// const Header = () => (
//   <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
//     <div className="max-w-6xl mx-auto flex justify-between items-center">
//       <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Client Panel</h1>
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

// const ClientPanel = () => {
//   const [activeTab, setActiveTab] = useState('search');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filtersVisible, setFiltersVisible] = useState(false);
//   const [industryFilter, setIndustryFilter] = useState('');
//   const [minFollowers, setMinFollowers] = useState('');
//   const [maxFollowers, setMaxFollowers] = useState('');
//   const [promoters, setPromoters] = useState([]);
//   const [savedPromoters, setSavedPromoters] = useState([]);
//   const [campaigns, setCampaigns] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [page, setPage] = useState(1);
//   const [selectedPromoter, setSelectedPromoter] = useState(null);
//   const [notification, setNotification] = useState({ message: '', type: '' });

//   // Fetch all promoters on mount
//   useEffect(() => {
//     setLoading(true);
//     axios.get('http://localhost:5000/api/promoters')
//       .then(res => {
//         setPromoters(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError('Failed to load promoters');
//         setLoading(false);
//       });
//   }, []);

//   // Filtering logic
//   const filteredPromoters = useMemo(() => {
//     return promoters.filter(p => {
//       const nameMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
//       const industryMatch = industryFilter ? p.industry === industryFilter : true;
//       const followers = p.followers || 0;
//       const minMatch = minFollowers ? followers >= +minFollowers : true;
//       const maxMatch = maxFollowers ? followers <= +maxFollowers : true;
//       return nameMatch && industryMatch && minMatch && maxMatch;
//     });
//   }, [promoters, searchTerm, industryFilter, minFollowers, maxFollowers]);

//   // Pagination slice
//   const paginatedPromoters = useMemo(() => {
//     const start = (page - 1) * PAGE_SIZE;
//     return filteredPromoters.slice(start, start + PAGE_SIZE);
//   }, [filteredPromoters, page]);

//   // Handlers
//   const savePromoter = (p) => {
//     if (!savedPromoters.find(sp => sp._id === p._id)) {
//       setSavedPromoters([...savedPromoters, p]);
//       setNotification({ message: 'Promoter saved successfully!', type: 'success' });
//     }
//   };

//   const removeSavedPromoter = (id) => {
//     setSavedPromoters(savedPromoters.filter(p => p._id !== id));
//     setNotification({ message: 'Promoter removed from saved list.', type: 'success' });
//   };

//   const createCampaign = (promoter) => {
//     const newCamp = {
//       id: Date.now(),
//       promoter,
//       status: 'Draft',
//       budget: promoter.fee || 0,
//       createdAt: new Date().toLocaleDateString(),
//       name: `Campaign with ${promoter.name}`,
//     };
//     setCampaigns([...campaigns, newCamp]);
//     setActiveTab('campaigns');
//     setNotification({ message: 'Campaign created successfully!', type: 'success' });
//   };

//   const closeNotification = () => {
//     setNotification({ message: '', type: '' });
//   };

//   const totalPages = Math.ceil(filteredPromoters.length / PAGE_SIZE);

//   // Render pagination buttons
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

//   // Loading / Error states
//   if (loading) return <p className="p-6 text-center">Loading promoters...</p>;
//   if (error)   return <p className="p-6 text-center text-red-600">{error}</p>;

//   return (
//     <>
//       <Header />
//       <Notification
//         message={notification.message}
//         type={notification.type}
//         onClose={closeNotification}
//       />
//       <main className="p-6 max-w-6xl mx-auto">
//         <h1 className="text-4xl font-bold mb-8">Client Panel</h1>

//         {/* Tabs */}
//         <nav className="mb-6 flex space-x-4">
//           {['search', 'saved', 'campaigns'].map(tab => (
//             <button
//               key={tab}
//               onClick={() => { setActiveTab(tab); setPage(1); }}
//               className={`px-4 py-2 rounded font-semibold ${
//                 activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200'
//               }`}
//             >
//               {tab === 'search'
//                 ? 'Find Promoters'
//                 : tab === 'saved'
//                   ? 'Saved Promoters'
//                   : 'Campaigns'}
//             </button>
//           ))}
//         </nav>

//         {/* Search View */}
//         {activeTab === 'search' && (
//           <>
//             <div className="mb-4 flex items-center space-x-3">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="search"
//                   className="w-full pl-10 pr-4 py-2 border rounded shadow focus:outline-indigo-500"
//                   placeholder="Search promoters by name..."
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                 />
//               </div>
//               <button
//                 onClick={() => setFiltersVisible(!filtersVisible)}
//                 className="flex items-center space-x-1 px-4 py-2 border rounded hover:bg-gray-100"
//               >
//                 <Filter size={18} />
//                 <span>{filtersVisible ? 'Hide Filters' : 'Show Filters'}</span>
//                 {filtersVisible ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//               </button>
//             </div>

//             {filtersVisible && (
//               <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <select
//                   value={industryFilter}
//                   onChange={e => setIndustryFilter(e.target.value)}
//                   className="border rounded p-2"
//                 >
//                   <option value="">All Industries</option>
//                   {industries.map(i => (
//                     <option key={i} value={i}>{i}</option>
//                   ))}
//                 </select>
//                 <input
//                   type="number"
//                   placeholder="Min Followers"
//                   value={minFollowers}
//                   onChange={e => setMinFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//                 <input
//                   type="number"
//                   placeholder="Max Followers"
//                   value={maxFollowers}
//                   onChange={e => setMaxFollowers(e.target.value)}
//                   className="border rounded p-2"
//                 />
//               </div>
//             )}

//             {filteredPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No promoters match your search.</p>
//             ) : (
//               <>
//                 <ul className="space-y-4">
//                   {paginatedPromoters.map(promoter => (
//                     <li
//                       key={promoter._id}
//                       className="bg-white rounded shadow p-4 flex justify-between items-center"
//                     >
//                       <div>
//                         <p
//                           onClick={() => setSelectedPromoter(promoter)}
//                           className="font-semibold text-indigo-700 hover:underline cursor-pointer"
//                         >
//                           {promoter.name}
//                         </p>
//                         <p className="text-sm text-gray-600">
//                           {promoter.followers?.toLocaleString() || 0} followers
//                         </p>
//                         <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                         <p className="text-sm text-gray-600">Industry: {promoter.industry || 'N/A'}</p>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => savePromoter(promoter)}
//                           className="flex items-center space-x-1 bg-gray-200 hover:bg-gray-300 rounded px-3 py-1"
//                           disabled={savedPromoters.some(sp => sp._id === promoter._id)}
//                         >
//                           <Heart
//                             size={16}
//                             className={savedPromoters.some(sp => sp._id === promoter._id)
//                               ? 'text-red-500'
//                               : 'text-gray-600'}
//                           />
//                           <span>
//                             {savedPromoters.some(sp => sp._id === promoter._id)
//                               ? 'Saved'
//                               : 'Save'}
//                           </span>
//                         </button>
//                         <button
//                           onClick={() => createCampaign(promoter)}
//                           className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1"
//                         >
//                           <Plus size={16} /> <span>Hire</span>
//                         </button>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//                 {renderPagination()}
//               </>
//             )}
//           </>
//         )}

//         {/* Saved View */}
//         {activeTab === 'saved' && (
//           <>
//             {savedPromoters.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No saved promoters yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {savedPromoters.map(promoter => (
//                   <li
//                     key={promoter._id}
//                     className="bg-white rounded shadow p-4 flex justify-between items-center"
//                   >
//                     <div>
//                       <p className="font-semibold">{promoter.name}</p>
//                       <p className="text-sm text-gray-600">
//                         {promoter.followers?.toLocaleString() || 0} followers
//                       </p>
//                       <p className="text-sm text-gray-600">Fee: ${promoter.fee || 0}</p>
//                       <p className="text-sm text-gray-600">
//                         Industry: {promoter.industry || 'N/A'}
//                       </p>
//                     </div>
//                     <button
//                       onClick={() => removeSavedPromoter(promoter._id)}
//                       className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white rounded px-3 py-1"
//                     >
//                       <Trash2 size={16} /> <span>Remove</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Campaigns View */}
//         {activeTab === 'campaigns' && (
//           <>
//             {campaigns.length === 0 ? (
//               <p className="text-center text-gray-500 mt-20">No campaigns created yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {campaigns.map(campaign => (
//                   <li
//                     key={campaign.id}
//                     className="bg-white rounded shadow p-4 flex justify-between items-center"
//                   >
//                     <div>
//                       <p className="font-semibold">{campaign.name}</p>
//                       <p>Status: {campaign.status}</p>
//                       <p>Budget: ${campaign.budget}</p>
//                       <p>Created: {campaign.createdAt}</p>
//                     </div>
//                     <button className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded px-3 py-1">
//                       <Eye size={16} /> <span>View</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         )}

//         {/* Promoter Detail Modal */}
//         {selectedPromoter && (
//           <div
//             className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-6 z-50"
//             onClick={() => setSelectedPromoter(null)}
//           >
//             <div
//               className="bg-white p-6 rounded shadow-lg max-w-md w-full relative"
//               onClick={e => e.stopPropagation()}
//             >
//               <button
//                 onClick={() => setSelectedPromoter(null)}
//                 className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
//               >
//                 <X size={24} />
//               </button>
//               <h2 className="text-2xl font-bold mb-4">{selectedPromoter.name}</h2>
//               <p>
//                 <strong>Followers:</strong>{' '}
//                 {selectedPromoter.followers?.toLocaleString() || 0}
//               </p>
//               <p>
//                 <strong>Fee:</strong> ${selectedPromoter.fee || 0}
//               </p>
//               <p>
//                 <strong>Industry:</strong> {selectedPromoter.industry || 'N/A'}
//               </p>

//               <p>
//                 <strong>Description:</strong>{' '}
//                 {selectedPromoter.description || 'No description provided.'}
//               </p>
//             </div>
//           </div>
//         )}
//       </main>
//       <Footer />
//     </>
//   );
// };

// export default ClientPanel;
// BrandDashboard.jsx
import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  Search,
  Heart,
  Plus,
  Trash2,
  Eye,
  Filter,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { motion } from 'framer-motion';

const Notification = ({ message, type, onClose }) => {
  if (!message) return null;
  return (
    <div className={`fixed top-4 right-4 px-4 py-3 rounded shadow-lg text-white z-50 ${type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
      <div className="flex items-center justify-between space-x-4">
        <span>{message}</span>
        <button onClick={onClose} className="font-bold">X</button>
      </div>
    </div>
  );
};

const Header = () => (
  <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 shadow-md sticky top-0 z-30">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <h1 className="text-3xl font-extrabold tracking-tight">PromoLink AI - Brand Dashboard</h1>
      <a href="/" className="hover:underline text-lg font-semibold">Home</a>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-gray-50 p-6 mt-12 text-center text-gray-500 text-sm border-t">
    © 2025 PromoLink AI. All rights reserved.
  </footer>
);

const AnimatedSection = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
    {children}
  </motion.div>
);

const BrandDashboard = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchTerm, setSearchTerm] = useState('');
  const [promoters, setPromoters] = useState([]);
  const [savedPromoters, setSavedPromoters] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [notification, setNotification] = useState({ message: '', type: '' });

  const PAGE_SIZE = 6;

  useEffect(() => {
    axios.get('http://localhost:5000/api/promoters')
      .then(res => setPromoters(res.data))
      .catch(() => setNotification({ message: 'Failed to fetch promoters', type: 'error' }));
  }, []);

  const filtered = useMemo(() => {
    return promoters.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [promoters, searchTerm]);

  const paginated = useMemo(() => filtered.slice(0, PAGE_SIZE), [filtered]);

  const savePromoter = (p) => {
    setSavedPromoters([...savedPromoters, p]);
    setNotification({ message: 'Promoter saved!', type: 'success' });
  };

  const createCampaign = (promoter) => {
    setCampaigns([...campaigns, { promoter, date: new Date().toISOString() }]);
    setNotification({ message: 'Campaign created!', type: 'success' });
  };

  const closeNotification = () => setNotification({ message: '', type: '' });

  return (
    <>
      <Header />
      <Notification {...notification} onClose={closeNotification} />
      <main className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between mb-6">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <div className="flex space-x-2">
            {['search', 'saved', 'campaigns'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-gray-300'}`}>
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <AnimatedSection>
          {activeTab === 'search' && (
            <div>
              <input
                type="text"
                placeholder="Search promoters..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full mb-4 p-2 border rounded"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paginated.map(p => (
                  <div key={p._id} className="border p-4 rounded shadow-sm">
                    <div className="font-bold">{p.name}</div>
                    <div>Industry: {p.industry}</div>
                    <div>Followers: {p.followers}</div>
                    <div className="mt-2 space-x-2">
                      <button onClick={() => savePromoter(p)} className="bg-green-500 text-white px-3 py-1 rounded">Save</button>
                      <button onClick={() => createCampaign(p)} className="bg-blue-500 text-white px-3 py-1 rounded">Campaign</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'saved' && (
            <div>
              {savedPromoters.length === 0 ? (
                <p>No promoters saved yet.</p>
              ) : (
                <ul className="space-y-2">
                  {savedPromoters.map(p => (
                    <li key={p._id} className="p-3 border rounded">{p.name}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'campaigns' && (
            <div>
              {campaigns.length === 0 ? (
                <p>No campaigns created.</p>
              ) : (
                <ul className="space-y-2">
                  {campaigns.map((c, i) => (
                    <li key={i} className="p-3 border rounded">
                      Campaign for <strong>{c.promoter.name}</strong> on {new Date(c.date).toLocaleDateString()}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </AnimatedSection>
      </main>
      <Footer />
    </>
  );
};

export default BrandDashboard;
