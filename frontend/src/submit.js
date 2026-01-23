
export const SubmitButton = () => {
  return (
    <button className="
      group relative inline-flex items-center gap-3 px-8 py-4 font-semibold text-lg
      bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600
      hover:from-emerald-600 hover:via-emerald-700 hover:to-teal-700
      text-white shadow-xl hover:shadow-2xl hover:shadow-emerald-500/50
      rounded-2xl border border-emerald-400/50 hover:border-emerald-500/70
      transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02]
      active:translate-y-0 active:scale-[0.98] active:shadow-lg
      focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/50 
      focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100
      backdrop-blur-sm bg-white/10 hover:bg-white/20
      before:absolute before:inset-0 before:bg-gradient-to-r before:from-emerald-400/20 
      before:to-transparent before:opacity-0 group-hover:before:opacity-100
      before:transition-opacity before:duration-300 before:rounded-2xl
    ">
      {/* Icon */}

      
      {/* Text */}
      <span className="relative">
        Run Pipeline
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-white/0 via-white to-white/50 
                         group-hover:w-full transition-all duration-300 ease-out" />
      </span>
      
      {/* Arrow */}
      <svg className="w-5 h-5 group-hover:translate-x-1 transition-all duration-300" 
           fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </button>
  );
};
