const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Grouped: 'bg-blue-100 text-blue-800',
  'Assigned to Farmer': 'bg-indigo-100 text-indigo-800',
  'Farmer Preparing': 'bg-purple-100 text-purple-800',
  'Picked Up': 'bg-cyan-100 text-cyan-800',
  'At Distribution Center': 'bg-teal-100 text-teal-800',
  'Out for Delivery': 'bg-orange-100 text-orange-800',
  Delivered: 'bg-organic-100 text-organic-800',
  Cancelled: 'bg-red-100 text-red-800',
  Created: 'bg-gray-100 text-gray-800',
  Assigned: 'bg-indigo-100 text-indigo-800',
  Open: 'bg-red-100 text-red-800',
  'In Progress': 'bg-yellow-100 text-yellow-800',
  Resolved: 'bg-organic-100 text-organic-800',
};

export default function StatusBadge({ status }) {
  const color = statusColors[status] || 'bg-gray-100 text-gray-700';
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${color}`}>
      {status}
    </span>
  );
}
