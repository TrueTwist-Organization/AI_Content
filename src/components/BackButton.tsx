"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const platform = searchParams?.get("platform");

  const handleBack = () => {
    if (pathname === '/dashboard' && platform) {
      router.push('/dashboard');
    } else if (platform) {
      router.push(`/dashboard?platform=${platform}`);
    } else {
      router.back();
    }
  };

  return (
    <button
      onClick={handleBack}
      className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white transition-colors mb-4 group"
    >
      <div className="p-1.5 rounded-lg bg-gray-800/50 group-hover:bg-gray-700 transition-colors">
        <ArrowLeft size={18} />
      </div>
      <span className="font-medium text-sm">
        {pathname === '/dashboard' && platform ? 'Back to Overview' : `Back to ${platform || 'Dashboard'}`}
      </span>
    </button>
  );
}
