
import React from 'react';
import type { Subject, Semester } from '../types';
import { NoteCard } from './NoteCard';

interface NotesGridProps {
  semester: Semester;
  subjects: Subject[];
}

export const NotesGrid: React.FC<NotesGridProps> = ({ semester, subjects }) => {
  const semesterTitle = `${semester} Semester Notes`;

  return (
    <section>
      <h2 className="text-3xl font-bold text-white mb-2">{semesterTitle}</h2>
      <div className="w-24 h-1 bg-blue-600 mb-8"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {subjects.map((subject) => (
          <NoteCard key={subject.code} subject={subject} />
        ))}
      </div>
    </section>
  );
};
