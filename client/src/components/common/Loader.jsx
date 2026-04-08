const Loader = ({ size = 'md', text = 'Loading...' }) => {
  const sizes = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' };
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className={`${sizes[size]} border-4 border-[#334155] border-t-[#1A56DB] rounded-full animate-spin`} />
      {text && <p className="text-slate-400 text-sm">{text}</p>}
    </div>
  );
};

export const SkeletonCard = () => (
  <div className="card p-5 animate-pulse">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 bg-[#334155] rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="h-4 bg-[#334155] rounded-lg w-3/4" />
        <div className="h-3 bg-[#334155] rounded-lg w-1/2" />
        <div className="h-3 bg-[#334155] rounded-lg w-2/3" />
      </div>
      <div className="space-y-2">
        <div className="h-6 bg-[#334155] rounded-lg w-20" />
        <div className="h-8 bg-[#334155] rounded-xl w-24" />
      </div>
    </div>
  </div>
);

export default Loader;
