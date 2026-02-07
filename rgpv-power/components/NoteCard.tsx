
import React from 'react';
import type { Subject } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface NoteCardProps {
  subject: Subject;
}

export const NoteCard: React.FC<NoteCardProps> = ({ subject }) => {
  const handleDownload = () => {
    const content = `This is a placeholder for ${subject.name} notes.\n\nSubject Code: ${subject.code}\n\nThis file was generated for demonstration purposes.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${subject.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_notes.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6 flex flex-col justify-between gap-4 border border-slate-700/50 hover:border-blue-600/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-600/10 transform hover:-translate-y-1">
      <div>
        <p className="text-sm text-gray-400 mb-1">{subject.code}</p>
        <h3 className="text-xl font-bold text-white">{subject.name}</h3>
      </div>
      <button
        onClick={handleDownload}
        className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500"
      >
        <DownloadIcon className="w-5 h-5" />
        <span>Download Notes</span>
      </button>
    </div>
  );
};
