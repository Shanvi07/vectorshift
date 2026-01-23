import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
      <div className="grid grid-cols-1 gap-4">
        {/* Input Node */}
        <DraggableNode 
          type='customInput' 
          label='Input Node' 
          className="group hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50"
        />
        
        {/* LLM Node */}
        <DraggableNode 
          type='llm' 
          label='LLM Model' 
          className="group hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50"
        />
        
        {/* Output Node */}
        <DraggableNode 
          type='customOutput' 
          label='Output Node' 
          className="group hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50"
        />
        
        {/* Text Node */}
        <DraggableNode 
          type='text' 
          label='Text Node' 
          className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50"
        />
      </div>
    </div>
  );
};
