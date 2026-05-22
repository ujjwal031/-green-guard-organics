import { PackageOpen } from 'lucide-react';

export default function EmptyState({ title = 'No data found', message = 'Nothing to show yet.' }) {
  return (
    <div className="text-center py-16">
      <PackageOpen className="w-16 h-16 text-organic-300 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <p className="text-gray-500 mt-1">{message}</p>
    </div>
  );
}
