
import React from 'react';
import NodeFactory from './NodeFactory';

const InputNode = () => <NodeFactory type="input" />;

export default InputNode;     // For default imports
export { InputNode };        // For named imports (existing code)
