import React, { useState } from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { CassavaIcon, YeastBallIcon } from '../ClayIcons';
import { MascotSpeechBubble } from '../Mascots';

interface Materi1bScreenProps {
  onPlayCorrect: () => void;
  onPlayWrong: () => void;
  onNext: () => void;
}

export const Materi1bScreen: React.FC<Materi1bScreenProps> = ({
  onPlayCorrect,
  onPlayWrong,
  onNext,
}) => {
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = answer.replace(/\s+/g, '');
    if (TAKARA_DATA.materi1b.acceptedAnswers.includes(normalized)) {
      setStatus('correct');
      onPlayCorrect();
    } else {
      setStatus('wrong');
      onPlayWrong();
    }
  };

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.materi1b.mascotLine} speaker="kasep" compact />

      <div className="clay-card p-6 sm:p-8">
        <p className="text-base font-bold text-[#8D5B3A] mb-2">Materi 1b · Konsep Rasio</p>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E7D32] mb-5">
          {TAKARA_DATA.materi1b.title}
        </h1>

        {/* Definition Box */}
        <div className="clay-card-cream bg-gradient-to-br from-[#FFF8E1] to-[#FFE082]/45 p-5 sm:p-6 mb-6 text-center">
          <p className="font-display font-bold text-xl sm:text-2xl text-[#3E2723]">
            {TAKARA_DATA.materi1b.definition}
          </p>
        </div>

        {/* Two Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {TAKARA_DATA.materi1b.cards.map((card, idx) => (
            <article
              key={idx}
              className="bg-white rounded-3xl p-5 border-2 border-[#E6D5B8] shadow-sm flex flex-col gap-2"
            >
              <p className="text-sm font-extrabold text-[#8D5B3A]">{card.badge}</p>
              <h2 className="font-display font-bold text-xl text-[#2E7D32]">{card.title}</h2>
              <p className="text-lg font-bold text-[#3E2723]">{card.body}</p>
            </article>
          ))}
        </div>

        {/* Latihan Kilat */}
        <div className="clay-card-cream p-5 sm:p-6">
          <h2 className="font-display font-bold text-2xl text-[#8D5B3A] mb-2">
            ⚡ {TAKARA_DATA.materi1b.practiceTitle}
          </h2>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-2xl border border-[#E6D5B8]">
              {[1, 2, 3].map((i) => (
                <YeastBallIcon key={i} className="w-7 h-7" />
              ))}
              <span className="font-bold text-base ml-1">3 ragi</span>
            </div>
            <span className="font-display font-bold text-xl">:</span>
            <div className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-2xl border border-[#E6D5B8]">
              <CassavaIcon className="w-7 h-7" />
              <span className="font-bold text-base ml-1">9 kg singkong</span>
            </div>
          </div>

          <p className="text-lg sm:text-xl font-bold text-[#3E2723] mb-4">
            {TAKARA_DATA.materi1b.practicePrompt}
          </p>

          <form onSubmit={handleCheck} className="flex flex-wrap items-center gap-3">
            <label htmlFor="latihan-kilat-1b" className="sr-only">
              Masukkan rasio ragi banding singkong
            </label>
            <input
              id="latihan-kilat-1b"
              type="text"
              inputMode="text"
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="Contoh: 1:3"
              className="w-44 sm:w-52 bg-white border-2 border-[#C49A6C] rounded-2xl px-4 py-3 min-h-[48px] font-display font-bold text-xl text-center text-[#3E2723] focus:outline-none focus:border-[#4CAF50] focus:ring-4 focus:ring-[#4CAF50]/20"
            />
            <button
              type="submit"
              className="clay-btn clay-btn-amber font-display font-bold text-lg px-6 py-3 min-h-[48px]"
            >
              {TAKARA_DATA.materi1b.checkButton}
            </button>
          </form>

          {status !== 'idle' && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-4 rounded-2xl p-4 border-2 font-bold text-lg ${
                status === 'correct'
                  ? 'bg-[#E8F5E9] border-[#4CAF50] text-[#1B5E20]'
                  : 'bg-[#FFEBEE] border-[#E53935] text-[#B71C1C] animate-gentle-shake'
              }`}
            >
              {status === 'correct'
                ? `✅ ${TAKARA_DATA.materi1b.feedbackCorrect}`
                : `❌ ${TAKARA_DATA.materi1b.feedbackWrong}`}
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onNext}
            className="clay-btn clay-btn-green font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            Materi 2a ▶
          </button>
        </div>
      </div>
    </section>
  );
};
