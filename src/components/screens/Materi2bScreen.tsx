import React, { useState } from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { MascotSpeechBubble } from '../Mascots';

interface Materi2bScreenProps {
  onPlayCorrect: () => void;
  onPlayWrong: () => void;
  onNext: () => void;
}

export const Materi2bScreen: React.FC<Materi2bScreenProps> = ({
  onPlayCorrect,
  onPlayWrong,
  onNext,
}) => {
  const [priceInput, setPriceInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(priceInput.replace(/[^\d]/g, ''));
    if (numeric === TAKARA_DATA.materi2b.correctPrice) {
      setStatus('correct');
      onPlayCorrect();
    } else {
      setStatus('wrong');
      onPlayWrong();
    }
  };

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.materi2b.mascotLine} speaker="kasep" compact />

      <div className="clay-card p-6 sm:p-8">
        <p className="text-base font-bold text-[#8D5B3A] mb-2">
          Materi 2b · Kesamaan Rasio & Rasio Satuan
        </p>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E7D32] mb-5">
          {TAKARA_DATA.materi2b.title}
        </h1>

        {/* Definition */}
        <div className="clay-card-cream bg-gradient-to-br from-[#FFF8E1] to-[#FFE082]/45 p-5 sm:p-6 mb-6 text-center">
          <p className="font-display font-bold text-xl sm:text-2xl text-[#3E2723]">
            {TAKARA_DATA.materi2b.definition}
          </p>
        </div>

        {/* Two Examples */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {TAKARA_DATA.materi2b.examples.map((ex, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-5 border-2 border-[#E6D5B8] shadow-sm flex items-start gap-3"
            >
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-2xl bg-[#4CAF50] text-white font-display font-bold text-lg flex items-center justify-center shrink-0"
              >
                {idx + 1}
              </span>
              <p className="text-lg sm:text-xl font-bold text-[#3E2723] leading-relaxed">{ex}</p>
            </div>
          ))}
        </div>

        {/* Practice Question */}
        <div className="clay-card-cream p-5 sm:p-6">
          <h2 className="font-display font-bold text-2xl text-[#8D5B3A] mb-2">
            ✏️ Ayo Berlatih
          </h2>
          <p className="text-lg sm:text-xl font-bold text-[#3E2723] mb-4">
            {TAKARA_DATA.materi2b.practicePrompt}
          </p>

          <form onSubmit={handleCheck} className="flex flex-wrap items-center gap-3">
            <label htmlFor="harga-singkong-2b" className="sr-only">
              Harga 5 kg singkong dalam Rupiah
            </label>
            <div className="flex items-center bg-white border-2 border-[#C49A6C] rounded-2xl px-4 min-h-[48px] focus-within:border-[#4CAF50] focus-within:ring-4 focus-within:ring-[#4CAF50]/20">
              <span className="font-display font-bold text-xl text-[#8D5B3A] mr-2">Rp</span>
              <input
                id="harga-singkong-2b"
                type="text"
                inputMode="numeric"
                value={priceInput}
                onChange={(e) => {
                  setPriceInput(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="15000"
                className="w-36 sm:w-44 py-2.5 font-display font-bold text-xl text-[#3E2723] focus:outline-none tabular-nums"
              />
            </div>

            <button
              type="submit"
              className="clay-btn clay-btn-amber font-display font-bold text-lg px-6 py-3 min-h-[48px]"
            >
              {TAKARA_DATA.materi2b.checkButton}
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
                ? `✅ ${TAKARA_DATA.materi2b.feedbackCorrect}`
                : `❌ ${TAKARA_DATA.materi2b.feedbackWrong}`}
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onNext}
            className="clay-btn clay-btn-green font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            Materi 3a ▶
          </button>
        </div>
      </div>
    </section>
  );
};
