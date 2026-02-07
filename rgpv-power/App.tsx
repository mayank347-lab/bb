
import React, { useState } from 'react';
import { Header } from './components/Header';
import { NotesGrid } from './components/NotesGrid';
import { Footer } from './components/Footer';
import { NOTES_DATA } from './constants';
import type { Semester } from './types';

const App: React.FC = () => {
  const [activeSem, setActiveSem] = useState<Semester>('1st');
  const semesters = Object.keys(NOTES_DATA) as Semester[];

  return (
    <div className="bg-[#0F172A] text-gray-200 min-h-screen flex flex-col font-sans">
      <Header
        semesters={semesters}
        activeSem={activeSem}
        setActiveSem={setActiveSem}
      />
      <main className="container mx-auto px-4 py-8 md:py-12 flex-grow">
        <NotesGrid semester={activeSem} subjects={NOTES_DATA[activeSem]} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
