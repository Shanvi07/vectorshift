
export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const nodeStyles = {
    customInput: {
      ring: 'ring-emerald-400/15',
      shadow: 'shadow-emerald-50/60',
      bar: 'bg-emerald-400',
      text: 'text-slate-900 group-hover:text-emerald-900',
      glow: 'hover:bg-gradient-to-br hover:from-emerald-50/80 hover:to-white/95'
    },
    llm: {
      ring: 'ring-indigo-400/15', 
      shadow: 'shadow-indigo-50/60',
      bar: 'bg-indigo-400',
      text: 'text-slate-900 group-hover:text-indigo-900',
      glow: 'hover:bg-gradient-to-br hover:from-indigo-50/80 hover:to-white/95'
    },
    customOutput: {
      ring: 'ring-orange-400/15',
      shadow: 'shadow-orange-50/60', 
      bar: 'bg-orange-400',
      text: 'text-slate-900 group-hover:text-orange-900',
      glow: 'hover:bg-gradient-to-br hover:from-orange-50/80 hover:to-white/95'
    },
    text: {
      ring: 'ring-slate-400/15',
      shadow: 'shadow-slate-50/60',
      bar: 'bg-slate-400',
      text: 'text-slate-900 group-hover:text-slate-950',
      glow: 'hover:bg-gradient-to-br hover:from-slate-50/80 hover:to-white/95'
    }
  };

  const style = nodeStyles[type] || nodeStyles.text;

  return (
    <div
      className={`
        ${type}
        group relative ${style.glow}
        bg-white/95 backdrop-blur-sm border border-slate-100/80 
        hover:border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-xl
        hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] min-h-[84px] flex items-center space-x-4
        transition-all duration-300 ease-out cursor-grab active:cursor-grabbing active:scale-[0.98]
        focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-slate-300/50 focus-visible:ring-offset-2
        sm:hover:shadow-2xl sm:hover:-translate-y-px sm:min-h-[80px]
        ${style.ring} ${style.shadow}
      `}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
      role="button"
      tabIndex={0}
      aria-label={`Drag ${label} node to canvas`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onDragStart(e, type);
        }
      }}
    >
      {/* Enhanced accent bar */}
      <div className={`
        w-2 h-12 ${style.bar} bg-gradient-to-b opacity-80 group-hover:opacity-100
        group-hover:shadow-[0_0_0_3px_rgba(16,185,129,0.1)] transition-all duration-300
        flex-shrink-0 rounded-full shadow-sm mr-4
      `} />
      
      {/* Content */}
      <div className="min-w-0 flex-1 py-1">
        <h3 className={`font-semibold text-base leading-6 truncate ${style.text}`}>
          {label}
        </h3>
        <p className="text-slate-500 text-xs font-medium mt-1 tracking-wide uppercase">
          Drag to canvas
        </p>
      </div>
      
      {/* Premium drag handle */}
      <div className="w-10 h-10 border-2 border-slate-200/70 rounded-xl flex items-center justify-center 
                      bg-gradient-to-r from-slate-50/80 to-slate-100/80 backdrop-blur-sm shadow-sm
                      opacity-70 group-hover:opacity-100 group-hover:border-slate-300/80 group-hover:shadow-md
                      hover:bg-white/90 hover:shadow-slate-200/50 hover:scale-105 transition-all duration-250 ml-2
                      [&:focus-visible]:ring-2 [&:focus-visible]:ring-slate-400/60 [&:focus-visible]:shadow-slate-300/30">
        <svg className="w-4 h-4 text-slate-500 group-hover:text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
        </svg>
      </div>
    </div>
  );
};
