
import React from 'react';
import { GithubIcon } from './icons/GithubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-700/50 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 text-center sm:text-left">
            &copy; {new Date().getFullYear()} RGPV Notes Hub. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="Github" className="text-gray-400 hover:text-white transition-colors">
              <GithubIcon className="w-5 h-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors">
              <LinkedInIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
