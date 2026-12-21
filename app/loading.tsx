export default function Loading() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 animate-pulse">
      <div className="h-10 w-64 bg-[#eceae5] mx-auto mb-12" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-square bg-[#e8e8e6]" />
            <div className="h-3.5 w-3/4 bg-[#eceae5] mx-auto" />
            <div className="h-2.5 w-1/2 bg-[#f0eee9] mx-auto" />
          </div>
        ))}
      </div>
    </div>
  );
}
