import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 pt-32 pb-20">
      <div className="text-center max-w-md mx-auto">
        <div className="font-mono text-6xl font-semibold text-[#111315] mb-3">
          404
        </div>
        <h1 className="text-2xl font-bold text-[#111315] mb-2">
          Page Not Found
        </h1>
        <p className="text-stone-600 mb-8 text-sm leading-relaxed">
          The page you are looking for might have been moved or is temporarily
          unavailable.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#111315] text-[#FAF9F6] font-semibold rounded-xl hover:bg-[#1E3A8A] transition-colors text-sm"
        >
          <Home size={16} />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
