'use client';

import React, { useMemo } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  Node,
  Edge,
  Handle,
  Position,
  NodeProps
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Project } from '@/types';

const CustomNode = ({ data }: NodeProps<{ label: string; status: string }>) => {
  return (
    <div className={`px-4 py-2 shadow-xl rounded-lg border-2 bg-card ${data.status === 'failed' ? 'border-destructive/50' : 'border-primary/50'}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-primary" />
      <div className="flex flex-col">
        <span className="font-bold text-sm">{data.label}</span>
        <span className={`text-[10px] uppercase font-bold ${data.status === 'failed' ? 'text-destructive' : 'text-primary'}`}>
          {data.status}
        </span>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-primary" />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

interface PivotTreeProps {
  projects: Project[];
}

export default function PivotTree({ projects }: PivotTreeProps) {
  const { nodes, edges } = useMemo(() => {
    const nodes: Node[] = projects.map((p, index) => ({
      id: p._id,
      type: 'custom',
      data: { label: p.title, status: p.status },
      position: { x: 250, y: index * 100 },
    }));

    const edges: Edge[] = projects
      .filter((p) => p.parentProjectId)
      .map((p) => {
        const parentId = typeof p.parentProjectId === 'object' ? p.parentProjectId?._id : p.parentProjectId;
        return {
          id: `e${parentId}-${p._id}`,
          source: parentId || '',
          target: p._id,
          animated: true,
          style: { stroke: '#8b5cf6' },
        };
      });

    return { nodes, edges };
  }, [projects]);

  return (
    <div className="h-[500px] w-full glass rounded-2xl overflow-hidden border-white/5">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#333" gap={16} />
        <Controls />
        <MiniMap 
          nodeColor={(n) => n.data.status === 'failed' ? '#ef4444' : '#8b5cf6'}
          maskColor="rgba(0, 0, 0, 0.5)"
          className="bg-card border-border"
        />
      </ReactFlow>
    </div>
  );
}
