import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenId, TAKARA_DATA } from './data/takaraData';
import { playClickSound, playCorrectSound, playWrongSound } from './utils/sound';
import { VillageBackground } from './components/VillageBackground';
import { TopBar } from './components/TopBar';
import { CoverScreen } from './components/screens/CoverScreen';
import { ApersepsiScreen } from './components/screens/ApersepsiScreen';
import { MenuUtamaScreen } from './components/screens/MenuUtamaScreen';
import { PetunjukScreen } from './components/screens/PetunjukScreen';
import { TujuanScreen } from './components/screens/TujuanScreen';
import { PembuatanTapeScreen } from './components/screens/PembuatanTapeScreen';
import { MenuMateriScreen } from './components/screens/MenuMateriScreen';
import { Materi1aScreen } from './components/screens/Materi1aScreen';
import { Materi1bScreen } from './components/screens/Materi1bScreen';
import { Materi2aScreen } from './components/screens/Materi2aScreen';
import { Materi2bScreen } from './components/screens/Materi2bScreen';
import { Materi3aScreen } from './components/screens/Materi3aScreen';
import { Materi3bScreen } from './components/screens/Materi3bScreen';
import { GameIntroScreen } from './components/screens/GameIntroScreen';
import { GameQuestionScreen } from './components/screens/GameQuestionScreen';
import { HasilAkhirScreen } from './components/screens/HasilAkhirScreen';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildShuffledOptionsMap(): Record<number, string[]> {
  const map: Record<number, string[]> = {};
  TAKARA_DATA.gameQuestions.forEach((q) => {
    map[q.id] = shuffleArray(q.options);
  });
  return map;
}

const BACK_NEXT_MAP: Partial<Record<ScreenId, { back?: ScreenId; next?: ScreenId }>> = {
  apersepsi: { back: 'cover', next: 'menu' },
  petunjuk: { back: 'menu', next: 'tujuan' },
  tujuan: { back: 'menu', next: 'pembuatan_tape' },
  pembuatan_tape: { back: 'menu', next: 'menu_materi' },
  menu_materi: { back: 'menu' },
  materi_1a: { back: 'menu_materi', next: 'materi_1b' },
  materi_1b: { back: 'materi_1a', next: 'materi_2a' },
  materi_2a: { back: 'materi_1b', next: 'materi_2b' },
  materi_2b: { back: 'materi_2a', next: 'materi_3a' },
  materi_3a: { back: 'materi_2b', next: 'materi_3b' },
  materi_3b: { back: 'materi_3a', next: 'game_intro' },
  game_intro: { back: 'menu' },
};

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('cover');
  const [soundEnabled, setSoundEnabled] = useState(false); // off by default
  const [teacherInfo, setTeacherInfo] = useState('');
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);

  // Game state in memory only
  const [earnedQuestionIds, setEarnedQuestionIds] = useState<number[]>([]);
  const [shuffledOptionsMap, setShuffledOptionsMap] = useState<Record<number, string[]>>(() =>
    buildShuffledOptionsMap()
  );
  const [starPop, setStarPop] = useState(false);

  const stars = earnedQuestionIds.length;

  const navigate = (target: ScreenId) => {
    playClickSound(soundEnabled);
    setScreen(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    if (nextState) {
      playClickSound(true);
    }
  };

  const startFreshGame = () => {
    playClickSound(soundEnabled);
    setEarnedQuestionIds([]);
    setShuffledOptionsMap(buildShuffledOptionsMap());
    setScreen('game_q1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEarnStar = (questionId: number) => {
    setEarnedQuestionIds((prev) => {
      if (prev.includes(questionId)) return prev;
      return [...prev, questionId];
    });
    setStarPop(true);
    window.setTimeout(() => setStarPop(false), 650);
  };

  const navLinks = BACK_NEXT_MAP[screen];

  const activeGameQuestionIndex = useMemo(() => {
    return TAKARA_DATA.gameQuestions.findIndex((q) => q.screenId === screen);
  }, [screen]);

  const renderScreen = () => {
    switch (screen) {
      case 'cover':
        return (
          <CoverScreen
            teacherInfo={teacherInfo}
            onTeacherInfoChange={setTeacherInfo}
            onStart={() => navigate('apersepsi')}
          />
        );
      case 'apersepsi':
        return (
          <ApersepsiScreen
            onPlayClick={() => playClickSound(soundEnabled)}
            onContinue={() => navigate('menu')}
          />
        );
      case 'menu':
        return <MenuUtamaScreen onNavigate={navigate} />;
      case 'petunjuk':
        return (
          <PetunjukScreen
            onBackMenu={() => navigate('menu')}
            onNext={() => navigate('tujuan')}
          />
        );
      case 'tujuan':
        return (
          <TujuanScreen
            onBackMenu={() => navigate('menu')}
            onNext={() => navigate('pembuatan_tape')}
          />
        );
      case 'pembuatan_tape':
        return (
          <PembuatanTapeScreen
            uploadedPhotoUrl={uploadedPhotoUrl}
            onUploadPhoto={setUploadedPhotoUrl}
            onPlayClick={() => playClickSound(soundEnabled)}
            onGoMateri={() => navigate('menu_materi')}
          />
        );
      case 'menu_materi':
        return <MenuMateriScreen onSelectMateri={navigate} />;
      case 'materi_1a':
        return (
          <Materi1aScreen
            onPlayClick={() => playClickSound(soundEnabled)}
            onNext={() => navigate('materi_1b')}
          />
        );
      case 'materi_1b':
        return (
          <Materi1bScreen
            onPlayCorrect={() => playCorrectSound(soundEnabled)}
            onPlayWrong={() => playWrongSound(soundEnabled)}
            onNext={() => navigate('materi_2a')}
          />
        );
      case 'materi_2a':
        return (
          <Materi2aScreen
            onPlayClick={() => playClickSound(soundEnabled)}
            onNext={() => navigate('materi_2b')}
          />
        );
      case 'materi_2b':
        return (
          <Materi2bScreen
            onPlayCorrect={() => playCorrectSound(soundEnabled)}
            onPlayWrong={() => playWrongSound(soundEnabled)}
            onNext={() => navigate('materi_3a')}
          />
        );
      case 'materi_3a':
        return (
          <Materi3aScreen
            onPlayClick={() => playClickSound(soundEnabled)}
            onNext={() => navigate('materi_3b')}
          />
        );
      case 'materi_3b':
        return <Materi3bScreen onGoGame={() => navigate('game_intro')} />;
      case 'game_intro':
        return <GameIntroScreen onStartGame={startFreshGame} />;
      case 'game_q1':
      case 'game_q2':
      case 'game_q3':
      case 'game_q4':
      case 'game_q5':
      case 'game_q6': {
        const qIndex = activeGameQuestionIndex >= 0 ? activeGameQuestionIndex : 0;
        const question = TAKARA_DATA.gameQuestions[qIndex];
        const nextScreen: ScreenId =
          qIndex < TAKARA_DATA.gameQuestions.length - 1
            ? TAKARA_DATA.gameQuestions[qIndex + 1].screenId
            : 'hasil_akhir';

        return (
          <GameQuestionScreen
            question={question}
            questionIndex={qIndex}
            totalQuestions={TAKARA_DATA.gameQuestions.length}
            shuffledOptions={shuffledOptionsMap[question.id] ?? question.options}
            onEarnStar={handleEarnStar}
            onNextQuestion={() => navigate(nextScreen)}
            onPlayCorrect={() => playCorrectSound(soundEnabled)}
            onPlayWrong={() => playWrongSound(soundEnabled)}
          />
        );
      }
      case 'hasil_akhir':
        return (
          <HasilAkhirScreen
            stars={stars}
            totalStars={TAKARA_DATA.app.totalStars}
            onPlayAgain={startFreshGame}
            onMenu={() => navigate('menu')}
            onReviewMateri={() => navigate('menu_materi')}
          />
        );
      default:
        return <MenuUtamaScreen onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <VillageBackground />

      <TopBar
        stars={stars}
        totalStars={TAKARA_DATA.app.totalStars}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onHome={() => navigate('menu')}
        onBack={navLinks?.back ? () => navigate(navLinks.back!) : undefined}
        onNext={navLinks?.next ? () => navigate(navLinks.next!) : undefined}
        showHome={screen !== 'cover'}
        starPop={starPop}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
