import React, { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { TAKARA_DATA } from '../../data/takaraData';
import { MascotSpeechBubble } from '../Mascots';

interface PembuatanTapeScreenProps {
  uploadedPhotoUrl: string | null;
  onUploadPhoto: (url: string | null) => void;
  onPlayClick: () => void;
  onGoMateri: () => void;
}

export const PembuatanTapeScreen: React.FC<PembuatanTapeScreenProps> = ({
  uploadedPhotoUrl,
  onUploadPhoto,
  onPlayClick,
  onGoMateri,
}) => {
  const [selectedStopId, setSelectedStopId] = useState<number>(1);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stops = TAKARA_DATA.pembuatanTape.stops;
  const activeStop = stops.find((s) => s.id === selectedStopId) ?? stops[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.pembuatanTape.mascotLine} speaker="tara" compact />

      <div className="clay-card p-6 sm:p-8">
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#8D5B3A] mb-2">
          {TAKARA_DATA.pembuatanTape.title}
        </h1>
        <p className="text-lg font-bold text-[#5D4037] mb-6">
          {TAKARA_DATA.pembuatanTape.subtitle}
        </p>

        {/* Winding Village Road with 6 Clickable Stops */}
        <div className="clay-card-cream p-5 sm:p-6 mb-6 relative overflow-hidden">
          {/* Decorative Winding Road SVG behind buttons on desktop */}
          <svg
            viewBox="0 0 800 180"
            className="hidden md:block w-full h-32 mb-2"
            aria-hidden="true"
          >
            <path
              d="M 55 120 Q 170 25, 290 110 T 530 90 T 745 110"
              fill="none"
              stroke="#C49A6C"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <path
              d="M 55 120 Q 170 25, 290 110 T 530 90 T 745 110"
              fill="none"
              stroke="#FFF4DC"
              strokeWidth="4"
              strokeDasharray="12 12"
              strokeLinecap="round"
            />
          </svg>

          {/* 6 Clickable Stops */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 relative z-10 md:-mt-28 md:pb-3">
            {stops.map((stop, idx) => {
              const isSelected = stop.id === selectedStopId;
              const verticalOffset = idx % 2 === 1 ? 'md:translate-y-6' : 'md:-translate-y-2';
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setSelectedStopId(stop.id);
                  }}
                  aria-pressed={isSelected}
                  className={`clay-btn ${
                    isSelected ? 'clay-btn-amber ring-4 ring-[#8D5B3A]/40' : 'clay-btn-white'
                  } ${verticalOffset} p-3 min-h-[84px] flex flex-col items-center justify-center gap-1.5 text-center`}
                >
                  <span className="text-2xl" aria-hidden="true">
                    {stop.icon}
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base leading-tight text-[#3E2723]">
                    {stop.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Opened Detail Card for Selected Stop */}
          <div
            role="region"
            aria-live="polite"
            className="mt-6 md:mt-8 bg-white rounded-3xl p-5 border-2 border-[#E6D5B8] shadow-sm flex flex-col sm:flex-row items-center gap-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#FFF4DC] flex items-center justify-center text-4xl shrink-0">
              {activeStop.icon}
            </div>
            <div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#8D5B3A]">
                {activeStop.title}
              </h2>
              <p className="text-lg font-semibold text-[#3E2723] mt-1">{activeStop.detail}</p>
            </div>
          </div>
        </div>

        {/* Highlight Box + Teacher Photo Upload Frame */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Highlight Ratio Sample */}
          <div className="md:col-span-6 clay-card-cream bg-gradient-to-br from-[#FFF8E1] to-[#FFE082]/45 p-5 sm:p-6 flex flex-col justify-center">
            <p className="font-display font-bold text-xl sm:text-2xl text-[#5D4037] mb-2">
              🌟 Contoh Takaran Desa Candibinangun
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-[#2E7D32]">
              {TAKARA_DATA.pembuatanTape.highlightBox}
            </p>
          </div>

          {/* Photo Frame for Teacher Upload (In-Memory Only) */}
          <div className="md:col-span-6 rounded-3xl border-3 border-dashed border-[#8D5B3A]/50 bg-[#FFFDF8] p-4 flex flex-col items-center justify-center text-center min-h-[180px]">
            {uploadedPhotoUrl ? (
              <div className="w-full flex flex-col items-center gap-3">
                <img
                  src={uploadedPhotoUrl}
                  alt="Foto kegiatan pengrajin tape singkong"
                  className="w-full max-h-52 object-cover rounded-2xl border-2 border-[#E6D5B8]"
                />
                <div className="flex flex-wrap gap-2 justify-center">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="clay-btn clay-btn-white px-4 py-2 min-h-[48px] text-base font-bold flex items-center gap-1.5"
                  >
                    <ImagePlus className="w-5 h-5" aria-hidden="true" />
                    <span>Ganti Foto</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      onUploadPhoto(null);
                    }}
                    className="clay-btn clay-btn-white px-4 py-2 min-h-[48px] text-base font-bold flex items-center gap-1.5 text-[#C62828]"
                  >
                    <Trash2 className="w-5 h-5" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2.5 py-2">
                <p className="font-display font-bold text-lg text-[#5D4037]">
                  {TAKARA_DATA.pembuatanTape.photoLabel}
                </p>
                <p className="text-sm font-semibold text-[#6D4C41] max-w-xs">
                  {TAKARA_DATA.pembuatanTape.photoHint}
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="clay-btn clay-btn-amber px-5 py-2.5 min-h-[48px] font-display font-bold text-base flex items-center gap-2 mt-1"
                >
                  <ImagePlus className="w-5 h-5" aria-hidden="true" />
                  <span>Unggah Foto</span>
                </button>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              aria-label="Unggah foto kegiatan pengrajin"
              className="hidden"
            />
          </div>
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onGoMateri}
            className="clay-btn clay-btn-green font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            Lanjut ke Materi 📚 ▶
          </button>
        </div>
      </div>
    </section>
  );
};
