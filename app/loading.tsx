export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full p-4">
      <div className="relative flex items-center justify-center">
        {/* Outer glowing pulsing ring */}
        <div className="absolute h-24 w-24 rounded-full border-4 border-yellow-500/20 animate-ping"></div>
        
        {/* Inner spinning border */}
        <div className="h-16 w-16 animate-spin rounded-full border-t-4 border-b-4 border-yellow-600"></div>
        
        {/* Center coffee icon */}
        <div className="absolute text-yellow-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6 animate-pulse"
          >
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
            <line x1="6" y1="2" x2="6" y2="4" />
            <line x1="10" y1="2" x2="10" y2="4" />
            <line x1="14" y1="2" x2="14" y2="4" />
          </svg>
        </div>
      </div>
      
      {/* Loading Text */}
      <h3 className="mt-8 text-lg font-bold text-gray-800 tracking-wide animate-pulse">
        Brewing your experience...
      </h3>
      <p className="mt-2 text-sm text-gray-400">
        Please wait while we prepare the content for you.
      </p>
    </div>
  );
}
