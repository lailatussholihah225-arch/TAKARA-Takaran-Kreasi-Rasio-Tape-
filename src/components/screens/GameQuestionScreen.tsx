import React, { useEffect, useState } from 'react';
import { GameQuestion, TAKARA_DATA } from '../../data/takaraData';
import { ConfettiBurst } from '../ConfettiBurst';
import { MascotSpeechBubble } from '../Mascots';

interface GameQuestionScreenProps {
  question: GameQuestion;
  questionIndex: number;
  totalQuestions: number;
  shuffledOptions: string[];
  onEarnStar: (questionId: number) => void;
  onNextQuestion: () => void;
  onPlayCorrect: () => void;
  onPlayWrong: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const BUTTON_STYLES = [
  'clay-btn-amber',
  'clay-btn-green',
  'clay-btn-brown',
  'clay-btn-white',
];

export const GameQuestionScreen: React.FC<GameQuestionScreenProps> = ({
  question,
  questionIndex,
  totalQuestions,
  shuffledOptions,
  onEarnStar,
  onNextQuestion,
  onPlayCorrect,
  onPlayWrong,
}) => {
  const [attempts, setAttempts] = useState(0);
  const [wrongChoices, setWrongChoices] = useState<string[]>([]);
  const [phase, setPhase] = useState<'answering' | 'retry' | 'correct' | 'failed'>('answering');
  const [shakeKey, setShakeKey] = useState(0);

  // Reset per-question local interaction state when question changes
  useEffect(() => {
    setAttempts(0);
    setWrongChoices([]);
    setPhase('answering');
    setShakeKey(0);
  }, [question.id]);

  const isLocked = phase === 'correct' || phase === 'failed';

  const handleSelectOption = (option: string) => {
    if (isLocked || wrongChoices.includes(option)) return;

    if (option === question.correctAnswer) {
      setPhase('correct');
      onPlayCorrect();
      onEarnStar(question.id);
    } else {
      onPlayWrong();
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      setWrongChoices((prev) => [...prev, option]);
      setShakeKey((k) => k + 1);

      if (nextAttempts >= 2) {
        setPhase('failed');
      } else {
        setPhase('retry');
      }
    }
  };

  const mascotMessage =
    phase === 'correct'
      ? 'Yeay! Jawabanmu tepat sekali! Bintang untukmu!'
      : phase === 'retry'
      ? 'Jangan menyerah! Baca petunjuknya lalu coba sekali lagi ya!'
      : phase === 'failed'
      ? 'Tidak apa-apa! Ayo pelajari penjelasannya dan lanjut ke soal berikutnya.'
      : 'Baca soal dengan teliti, lalu pilih satu jawaban terbaik!';

  return (
    <section className="flex flex-col gap-5">
      <ConfettiBurst active={phase === 'correct'} />

      <MascotSpeechBubble
        message={mascotMessage}
        speaker={questionIndex % 2 === 0 ? 'tara' : 'kasep'}
        compact
      />

      <div
        key={shakeKey}
        className={`clay-card p-6 sm:p-8 ${phase === 'retry' ? 'animate-gentle-shake' : ''}`}
      >
        {/* Progress Indicator */}
        <p className="font-display font-bold text-lg text-[#8D5B3A] mb-2 tabular-nums">
          Soal {questionIndex + 1} dari {totalQuestions}
        </p>

        {/* Progress Bar */}
        <div
          className="w-full h-3.5 rounded-full bg-[#EFE2C6] overflow-hidden mb-5"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-[#4CAF50] transition-all duration-300"
            style={{ width: `${((questionIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>

        {/* Question Text */}
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#3E2723] leading-snug mb-6">
          {question.question}
        </h1>

        {/* 4 Colorful 3D Answer Buttons A-D */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {shuffledOptions.map((option, idx) => {
            const letter = OPTION_LETTERS[idx];
            const isWrongChosen = wrongChoices.includes(option);
            const isCorrectReveal = isLocked && option === question.correctAnswer;

            let btnClass = BUTTON_STYLES[idx % BUTTON_STYLES.length];
            if (isCorrectReveal) {
              btnClass = 'clay-btn-green ring-4 ring-[#FFB300]';
            } else if (isWrongChosen) {
              btnClass = 'clay-btn-white opacity-55';
            }

            return (
              <button
                key={`${question.id}-${option}`}
                type="button"
                disabled={isLocked || isWrongChosen}
                onClick={() => handleSelectOption(option)}
                className={`clay-btn ${btnClass} px-5 py-4 min-h-[64px] flex items-center gap-4 text-left font-display font-bold text-xl sm:text-2xl disabled:cursor-not-allowed`}
              >
                <span className="w-10 h-10 rounded-2xl bg-white/90 text-[#3E2723] flex items-center justify-center shrink-0 shadow-sm text-lg">
                  {letter}
                </span>
                <span className="flex-1 tabular-nums">{option}</span>
                {isCorrectReveal && <span aria-hidden="true">✅</span>}
                {isWrongChosen && !isCorrectReveal && <span aria-hidden="true">✖️</span>}
              </button>
            );
          })}
        </div>

        {/* Feedback Box */}
        {phase === 'correct' && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-3xl bg-[#E8F5E9] border-3 border-[#4CAF50] p-5 mb-6 animate-pop-star"
          >
            <p className="font-display font-bold text-2xl text-[#1B5E20] mb-1">
              {TAKARA_DATA.gameFeedback.correctTitle}
            </p>
            <p className="text-lg font-bold text-[#2E7D32]">{question.explanation}</p>
          </div>
        )}

        {phase === 'retry' && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-3xl bg-[#FFF8E1] border-3 border-[#FFB300] p-5 mb-4"
          >
            <p className="font-display font-bold text-2xl text-[#D97706] mb-1">
              ⚠️ {TAKARA_DATA.gameFeedback.wrongTitle}
            </p>
            <p className="text-lg font-bold text-[#5D4037]">{question.hint}</p>
          </div>
        )}

        {phase === 'failed' && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-3xl bg-[#FFEBEE] border-3 border-[#E53935] p-5 mb-6"
          >
            <p className="font-display font-bold text-2xl text-[#B71C1C] mb-1">
              {TAKARA_DATA.gameFeedback.secondWrongTitle}
            </p>
            <p className="text-lg font-extrabold text-[#3E2723] mb-1">
              Jawaban yang benar: <span className="text-[#2E7D32]">{question.correctAnswer}</span>
            </p>
            <p className="text-lg font-bold text-[#5D4037]">{question.explanation}</p>
          </div>
        )}

        {/* Next Question Button after completion */}
        {isLocked && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onNextQuestion}
              className="clay-btn clay-btn-amber font-display font-bold text-xl sm:text-2xl px-8 py-4 min-h-[54px]"
            >
              {questionIndex === totalQuestions - 1
                ? TAKARA_DATA.gameFeedback.finishButton
                : TAKARA_DATA.gameFeedback.nextButton}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
