import React from 'react';

interface ConfettiBurstProps {
  active: boolean;
}

const CONFETTI_PIECES = [
  { left: '8%', color: '#4CAF50', delay: '0ms', size: 12 },
  { left: '16%', color: '#FFB300', delay: '80ms', size: 10 },
  { left: '24%', color: '#FF7043', delay: '40ms', size: 13 },
  { left: '33%', color: '#42A5F5', delay: '120ms', size: 11 },
  { left: '42%', color: '#FFB300', delay: '20ms', size: 14 },
  { left: '51%', color: '#4CAF50', delay: '100ms', size: 10 },
  { left: '60%', color: '#AB47BC', delay: '60ms', size: 12 },
  { left: '69%', color: '#FFB300', delay: '140ms', size: 11 },
  { left: '78%', color: '#4CAF50', delay: '30ms', size: 13 },
  { left: '86%', color: '#FF7043', delay: '90ms', size: 10 },
  { left: '92%', color: '#42A5F5', delay: '50ms', size: 12 },
];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-14 h-80 pointer-events-none overflow-hidden z-40"
    >
      {CONFETTI_PIECES.map((piece, index) => (
        <span
          key={index}
          className="absolute top-0 rounded-sm animate-confetti"
          style={{
            left: piece.left,
            width: `${piece.size}px`,
            height: `${piece.size * 0.65}px`,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
          }}
        />
      ))}
    </div>
  );
};
