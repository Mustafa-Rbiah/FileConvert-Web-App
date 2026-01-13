
import React from 'react';
import { ToolType } from '../types';

interface ToolProps {
  onSelect: (tool: ToolType) => void;
  activeTool: ToolType;
}

const ToolsGrid: React.FC<ToolProps> = ({ onSelect, activeTool }) => {
  const tools = [
    {
      id: ToolType.IMAGE,
      title: "Image Converter",
      desc: "JPG, PNG, WebP, GIF & PDF",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: ToolType.DOCUMENT,
      title: "Office Converter",
      desc: "Word, Excel, PPT, PDF & CSV",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: ToolType.MEDIA,
      title: "Video to MP3",
      desc: "High quality audio extraction",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
        </svg>
      )
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => onSelect(tool.id)}
          className={`flex items-start p-6 rounded-2xl transition-all border-2 text-left group ${
            activeTool === tool.id
              ? "bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200"
              : "bg-white border-slate-100 hover:border-blue-400 text-slate-900 shadow-sm"
          }`}
        >
          <div className={`p-3 rounded-xl mr-4 ${
            activeTool === tool.id ? "bg-blue-500" : "bg-blue-50 group-hover:bg-blue-100"
          }`}>
            <span className={activeTool === tool.id ? "text-white" : "text-blue-600"}>
              {tool.icon}
            </span>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">{tool.title}</h3>
            <p className={`text-sm ${
              activeTool === tool.id ? "text-blue-100" : "text-slate-500"
            }`}>{tool.desc}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ToolsGrid;
