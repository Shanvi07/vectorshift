
import React from 'react';




const BaseNode = ({ type, title, content, handles = [] }) => {
  const nodeStyles = {
    customInput: {
      ring: 'ring-emerald-400/20',
      shadow: 'shadow-emerald-100/50',
      bar: 'bg-emerald-400'
    },
    llm: {
      ring: 'ring-indigo-400/20',
      shadow: 'shadow-indigo-100/50', 
      bar: 'bg-indigo-400'
    },
    customOutput: {
      ring: 'ring-orange-400/20',
      shadow: 'shadow-orange-100/50',
      bar: 'bg-orange-400'
    },
    text: {
      ring: 'ring-slate-400/20',
      shadow: 'shadow-slate-100/50',
      bar: 'bg-slate-400'
    }
  };

  const style = nodeStyles[type] || nodeStyles.text;

  // FIXED SIZING - All nodes exactly same size
  return (
    <div className={`
      group relative w-[200px] h-[160px] bg-white/90 backdrop-blur-sm 
      border border-slate-200/60 hover:border-slate-300/80 rounded-2xl p-5
      shadow-lg hover:shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]
      transition-all duration-300 ease-out hover:-translate-y-1 flex flex-col
      focus-within:ring-2 focus-within:ring-slate-300/50 focus-within:shadow-2xl
      ${style.ring} ${style.shadow}
    `}>
      {/* FIXED accent bar */}
      <div className={`
        absolute -top-2 left-6 w-6 h-1.5 ${style.bar} bg-gradient-to-r opacity-90
        rounded-full shadow-lg z-10
      `} />
      
      {/* FIXED SVG icon (no emojis) */}
      <div className="w-10 h-10 bg-gradient-to-br from-slate-50/80 to-slate-100/80 
                      rounded-lg flex items-center justify-center shadow-sm border 
                      border-slate-200/50 mt-2 ml-2 mb-3 opacity-80 group-hover:opacity-100">
        {type === 'customInput' && (
          <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z" />
          </svg>
        )}
        {type === 'llm' && (
          <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        )}
        {type === 'customOutput' && (
          <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        )}
        {type === 'text' && (
          <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        )}
      </div>
      
      {/* FIXED content area */}
      <div className="flex-1 min-h-[60px] px-1">
        <h3 className="font-semibold text-sm text-slate-900 leading-tight mb-2 truncate line-clamp-2">
          {title || 'Untitled Node'}
        </h3>
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
          {content || 'Node content appears here...'}
        </p>
      </div>
      
      {/* FIXED handles - always bottom */}
      <div className="flex gap-1.5 pt-1 -mx-0.5">
        {handles.map((handle, index) => (
          <div
            key={index}
            className={`
              flex-1 px-2 py-1.5 rounded-lg text-xs font-medium shadow-sm
              transition-all duration-200 hover:scale-[1.02] hover:shadow-md
              border border-slate-200/60 hover:border-slate-300/80 bg-white/90 backdrop-blur-sm
              ${handle.type === 'input' 
                ? 'bg-gradient-to-r from-rose-50/90 to-rose-100/90 text-rose-800 border-rose-200/70 hover:shadow-rose-200/50' 
                : 'bg-gradient-to-r from-emerald-50/90 to-emerald-100/90 text-emerald-800 border-emerald-200/70 hover:shadow-emerald-200/50'
              }
            `}
          >
            {handle.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BaseNode;

