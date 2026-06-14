import { Heart } from 'lucide-react';

interface HeartConfig {
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const HEARTS: HeartConfig[] = [
  { left: '4%',  size: 12, duration: 14, delay: 0,    opacity: 0.07 },
  { left: '11%', size: 8,  duration: 20, delay: 4,    opacity: 0.05 },
  { left: '19%', size: 16, duration: 11, delay: 8,    opacity: 0.09 },
  { left: '28%', size: 10, duration: 17, delay: 2,    opacity: 0.06 },
  { left: '36%', size: 14, duration: 13, delay: 11,   opacity: 0.08 },
  { left: '44%', size: 9,  duration: 22, delay: 5,    opacity: 0.05 },
  { left: '52%', size: 18, duration: 10, delay: 0,    opacity: 0.07 },
  { left: '60%', size: 11, duration: 16, delay: 9,    opacity: 0.06 },
  { left: '68%', size: 15, duration: 12, delay: 3,    opacity: 0.09 },
  { left: '76%', size: 8,  duration: 19, delay: 7,    opacity: 0.05 },
  { left: '84%', size: 13, duration: 15, delay: 1,    opacity: 0.07 },
  { left: '92%', size: 10, duration: 21, delay: 13,   opacity: 0.06 },
  { left: '8%',  size: 20, duration: 9,  delay: 6,    opacity: 0.04 },
  { left: '55%', size: 7,  duration: 24, delay: 16,   opacity: 0.05 },
  { left: '72%', size: 22, duration: 8,  delay: 10,   opacity: 0.04 },
];

export default function FloatingHearts() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {HEARTS.map((h, i) => (
        <div
          key={i}
          className="absolute top-[-40px]"
          style={{
            left: h.left,
            opacity: h.opacity,
            animation: `heart-fall ${h.duration}s linear ${h.delay}s infinite`,
          }}
        >
          <Heart
            size={h.size}
            className="fill-current text-rose-300"
            strokeWidth={0}
          />
        </div>
      ))}
    </div>
  );
}
