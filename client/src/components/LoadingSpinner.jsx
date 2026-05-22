import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ size = 8 }) {
  return (
    <div className="flex items-center justify-center py-12">
      <Loader2 className={`w-${size} h-${size} text-organic-600 animate-spin`} style={{ width: size * 4, height: size * 4 }} />
    </div>
  );
}
