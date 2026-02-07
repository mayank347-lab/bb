
import React from 'react';
import type { Semester } from '../types';
import { GithubIcon } from './icons/GithubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';

interface HeaderProps {
  semesters: Semester[];
  activeSem: Semester;
  setActiveSem: (sem: Semester) => void;
}

export const Header: React.FC<HeaderProps> = ({ semesters, activeSem, setActiveSem }) => {
  return (
    <header className="border-b border-slate-700/50 sticky top-0 bg-[#0F172A]/80 backdrop-blur-md z-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-xl font-bold text-white">RGPV Notes Hub</div>
          <nav className="hidden md:flex items-center gap-2">
            {semesters.map((sem) => (
              <button
                key={sem}
                onClick={() => setActiveSem(sem)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeSem === sem
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {sem} Sem
              </button>
            ))}
             <a
                href="#"
                className="px-4 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-slate-700 hover:text-white transition-colors duration-200"
              >
                Exam Tips
              </a>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Github" className="text-gray-400 hover:text-white transition-colors">
              <GithubIcon className="w-6 h-6" />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors">
              <LinkedInIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
        <nav className="md:hidden flex items-center justify-center gap-2 pb-4 overflow-x-auto">
           {semesters.map((sem) => (
              <button
                key={sem}
                onClick={() => setActiveSem(sem)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 flex-shrink-0 ${
                  activeSem === sem
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {sem} Sem
              </button>
            ))}
             <a
                href="#"
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-white transition-colors duration-200 flex-shrink-0"
              >
                Exam Tips
              </a>
        </nav>
      </div>
    </header>
  );
};
