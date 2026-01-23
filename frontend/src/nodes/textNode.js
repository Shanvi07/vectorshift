import React, { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

const TextNode = ({ data, id }) => {
  const [text, setText] = useState(data?.text || '');
  const textareaRef = useRef(null);

  // PART 2: Extract variables {{input}} → ["input"]
  const extractVariables = (text) => {
    const regex = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
    const variables = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      variables.push(match[1]); // Capture group 1 = variable name
    }
    return [...new Set(variables)]; // Remove duplicates
  };

  const variables = extractVariables(text);

  // Auto-resize height
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${Math.max(60, ta.scrollHeight)}px`;
    }
  }, [text]);

  return (
    <div className="group border rounded-lg p-4 bg-white ring-slate-400/15 shadow-slate-50/60 hover:bg-gradient-to-br hover:from-slate-50/80 hover:to-white/95 transition-all min-h-[140px]" 
         style={{ width: '240px', height: 'auto' }}>
      
      {/* Title */}
      <div className="font-medium text-slate-900 mb-2 text-sm bg-slate-400/10 px-2 py-1 rounded w-fit">
        Text
      </div>
      
      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type {{variables}} here..."
        style={{ 
          width: '100%', 
          padding: 6,
          border: '1px solid #e2e8f0',
          borderRadius: '6px',
          outline: 'none',
          resize: 'none',
          fontSize: '14px',
          lineHeight: '1.5',
          minHeight: '60px'
        }}
      />

      {/* PART 2: DYNAMIC LEFT HANDLES for {{variables}} */}
      <div className="flex flex-col gap-1 mt-2 absolute left-[-10px]">
        {variables.map((variable, index) => (
          <Handle
            key={`${id}-input-${variable}-${index}`}
            type="target"
            position={Position.Left}
            id={`${id}-input-${variable}`}
            className="w-3 h-3 bg-blue-500 hover:bg-blue-600 border-2 border-white rounded-full shadow-sm"
            style={{ 
              top: `${40 + index * 25}px` // Stack vertically
            }}
          />
        ))}
      </div>
      
      {/* Main output handle */}
      <Handle 
        type="source" 
        position={Position.Right} 
        id={`${id}-output`}
        className="w-4 h-4 bg-emerald-500 hover:bg-emerald-600 border-2 border-white rounded-full shadow-sm"
      />
    </div>
  );
};

export default TextNode;
export { TextNode };


