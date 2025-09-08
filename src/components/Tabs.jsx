// // src/components/Tabs.jsx
// import React from 'react';

// export default function Tabs({ tabs, activeTab, onChange }) {
//   return (
//     <nav className="flex space-x-4 mb-8">
//       {tabs.map(t => (
//         <button
//           key={t.key}
//           onClick={() => onChange(t.key)}
//           className={`px-5 py-2 rounded-lg font-medium transition ${
//             activeTab === t.key
//               ? 'bg-indigo-600 text-white shadow-lg'
//               : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//           }`}
//         >
//           {t.label}
//         </button>
//       ))}
//     </nav>
//   );
// }


import React from 'react';

export default function Tabs({ tabs, activeTab, onChange }) {
  return (
    <nav className="flex space-x-4 mb-6">
      {tabs.map(t => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`px-4 py-2 rounded font-semibold transition ${
            activeTab === t.key
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
