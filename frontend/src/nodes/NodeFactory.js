import React from 'react';
import BaseNode from './BaseNode';

const nodeConfigs = {
  input: { 
    title: " Input", 
    content: "Data Source", 
    handles: [{name: 'data', type: 'output'}] 
  },
  output: { 
    title: " Output", 
    content: "Final Result", 
    handles: [{name: 'result', type: 'input'}] 
  },
  llm: { 
    title: " LLM", 
    content: "AI Model", 
    handles: [
      {name: 'prompt', type: 'input'}, 
      {name: 'response', type: 'output'}
    ] 
  },
  
  text: { 
    title: " Text", 
    content: <input placeholder="Enter text..." style={{width: '100%', padding: 6}} />, 
    handles: [] 
  }
,
  
  math: { 
    title: " Math", 
    content: "2+2=?", 
    handles: [
      {name: 'a', type: 'input'}, 
      {name: 'b', type: 'input'}, 
      {name: 'result', type: 'output'}
    ] 
  },
  image: { 
    title: " Image", 
    content: "Process image", 
    handles: [
      {name: 'url', type: 'input'}, 
      {name: 'processed', type: 'output'}
    ] 
  },
  timer: { 
    title: "⏰ Timer", 
    content: "Wait 5s", 
    handles: [{name: 'tick', type: 'output'}] 
  },
  email: { 
    title: "📧 Email", 
    content: "Send email", 
    handles: [
      {name: 'to', type: 'input'}, 
      {name: 'sent', type: 'output'}
    ] 
  },
  database: { 
    title: "💾 Database", 
    content: "Query DB", 
    handles: [
      {name: 'query', type: 'input'}, 
      {name: 'data', type: 'output'}
    ] 
  }

  
};

const NodeFactory = ({ type }) => {
  const config = nodeConfigs[type] || nodeConfigs.text;
  return <BaseNode {...config} type={type} />;
};

export default NodeFactory;