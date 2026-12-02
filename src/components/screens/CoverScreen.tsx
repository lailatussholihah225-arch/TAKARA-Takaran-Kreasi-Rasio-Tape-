import React from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { SiKasepMascot, TaraMascot } from '../Mascots';

interface CoverScreenProps {
  teacherInfo: string;
  onTeacherInfoChange: (val: string) => void;
  onStart: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  teacherInfo,
  onTeacherInfoChange,
  onStart,
}) => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-4 sm:py-8">
      <div className="clay-card w-full max-w-3xl p-6 sm:p-10 relative overflow-hidden">
        {/* Top Subject Line */}
        <p className="text-base sm:text-lg font-bold text-[#8D5B3A] mb-2">
          {TAKARA_DATA.app.subjectLabel}
        </p>

        {/* Main Display Title */}
        <h1 className="font-display font-bold text-5xl sm:text-7xl tracking-tight text-[#4CAF50] drop-shadow-[0_4px_0_rgba(46,125,50,0.25)] mb-2">
          {TAKARA_DATA.app.shortTitle}
        </h1>

        <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#3E2723] mb-6">
          {TAKARA_DATA.app.fullTitle}
        </h2>

        {/* Mascots Waving + Speech Bubble */}
        <div className="flex flex-col items-center gap-4 my-4">
          <div className="flex items-end justify-center gap-4 sm:gap-8">
            <TaraMascot className="w-28 h-32 sm:w-36 sm:h-40" waving />
            <SiKasepMascot className="w-24 h-28 sm:w-32 sm:h-36" waving />
          </div>
          <div className="clay-card-cream px-5 py-3 max-w-lg">
            <p className="text-lg font-bold text-[#4A2E1B]">{TAKARA_DATA.cover.mascotLine}</p>
          </div>
        </div>

        {/* Editable Teacher & School Field */}
        <div className="max-w-md mx-auto mt-6 mb-7">
          <label htmlFor="teacher-school-input" className="sr-only">
            Nama Guru dan Nama Sekolah
          </label>
          <input
            id="teacher-school-input"
            type="text"
            value={teacherInfo}
            onChange={(e) => onTeacherInfoChange(e.target.value)}
            placeholder={TAKARA_DATA.app.teacherPlaceholder}
            className="w-full text-center text-lg font-bold text-[#3E2723] placeholder:text-[#8D5B3A]/70 bg-[#FFFDF8] border-2 border-[#E6D5B8] rounded-2xl px-4 py-3 min-h-[48px] shadow-inner focus:outline-none focus:border-[#4CAF50] focus:ring-4 focus:ring-[#4CAF50]/20"
          />
        </div>

        {/* Start Button */}
        <button
          type="button"
          onClick={onStart}
          className="clay-btn clay-btn-amber font-display font-bold text-2xl sm:text-3xl px-10 py-4 min-h-[56px] whitespace-nowrap"
        >
          {TAKARA_DATA.app.startButton}
        </button>
      </div>
    </section>
  );
};
