export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] p-8 md:p-12 lg:p-16 max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
      {/* Welcome badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm font-bold tracking-wide uppercase">
        Welcome to Vocafe
      </div>

      {/* Main heading */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
        Brewing your{" "}
        <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-500 to-yellow-600">
          perfect day
        </span>{" "}
        one cup at a time.
      </h1>

      {/* Subtext description */}
      <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl">
        Discover a curated selection of handcrafted signature coffee, refreshing non-caffeine beverages, and delicious gourmet dishes designed to elevate every single moment of your day.
      </p>
    </div>
  );
}