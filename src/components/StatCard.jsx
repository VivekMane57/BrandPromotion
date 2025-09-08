// // src/components/StatCard.jsx
// import React from 'react';

// export default function StatCard({ icon: Icon, label, value, color }) {
//   return (
//     <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center space-y-2">
//       <Icon size={48} className={`text-${color}-600`} />
//       <p className="text-3xl font-bold">{value}</p>
//       <p className="text-gray-600">{label}</p>
//     </div>
//   );
// }

import React from 'react';

export default function StatCard({ icon: Icon, color, value, label }) {
  const bg = {
    green:  'bg-green-50 text-green-700',
    yellow: 'bg-yellow-50 text-yellow-700',
    indigo: 'bg-indigo-50 text-indigo-700',
  }[color];

  return (
    <div className={`p-6 rounded-xl shadow-md text-center ${bg}`}>
      <Icon className="mx-auto mb-2" size={36} />
      <p className="text-3xl font-bold">{value}</p>
      <p className="mt-1 text-lg">{label}</p>
    </div>
  );
}
