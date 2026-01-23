import React from 'react';
import NodeFactory from './NodeFactory';

const LLMNode = () => <NodeFactory type="llm" />;

export default LLMNode;     // For default imports
export { LLMNode };  