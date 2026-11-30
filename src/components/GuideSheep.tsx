import { motion, useReducedMotion } from 'motion/react';
import { MASCOT_NAME } from '../config';

/** 배경 없는 평치양 (public/characters/*-cut.png, 흰 배경 잘라낸 버전) */
export const SHEEP_CUT = '/characters/pyeongchiyang-cut.png';
export const SHEEP_ANGRY_CUT = '/characters/pyeongchiyang-angry-cut.png';

/**
 * 투어 중인 평치양: 여행사 깃발 들고, 말풍선으로 한마디, 살짝 통통 튐.
 * 크기는 바깥에서 height 로 정함 (className 에 h-…)
 */
export function GuideSheep({ say, className = '', bubbleSide = 'left', bubbleClassName = '', angry }: { say?: string; className?: string; bubbleSide?: 'left' | 'right'; bubbleClassName?: string; angry?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className={`pointer-events-none relative aspect-[318/420] select-none ${className}`}>
      {/* 가이드 깃발 (앞발에 쥔 것처럼 왼쪽에) */}
      <motion.svg
        viewBox="0 0 60 150"
        className="absolute -left-[22%] -top-[26%] h-[100%] w-auto"
        style={{ transformOrigin: '8px 140px' }}
        animate={reduce ? undefined : { rotate: [-4, 4, -4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      >
        <line x1="8" y1="8" x2="8" y2="148" stroke="#6b4a2b" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="8" cy="7" r="4" fill="#f2b705" />
        {/* 공식 로고 아이콘 깃발 (public/logo/logo-icon.png) */}
        <path d="M10 11 H56 L50 25.5 L56 40 H10 Z" fill="#fff" stroke="#0f8f84" strokeWidth="2" strokeLinejoin="round" />
        <image href="/logo/logo-icon.png" x="15" y="14" width="29" height="23" preserveAspectRatio="xMidYMid meet" />
      </motion.svg>

      <motion.img
        src={angry ? SHEEP_ANGRY_CUT : SHEEP_CUT}
        alt={`가이드 ${MASCOT_NAME}`}
        className="relative h-full w-full object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,.25)]"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        draggable={false}
      />

      {say && (
        <motion.p
          initial={{ opacity: 0, scale: 0.8, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 18 }}
          className={`absolute bottom-[121%] w-max max-w-[170px] rounded-2xl border-2 border-navy bg-white px-2.5 py-1 text-[12px] md:max-w-[200px] md:px-3 md:py-1.5 md:text-[13px] ${bubbleClassName} font-bold leading-snug text-navy shadow-md ${
            bubbleSide === 'left' ? 'right-[55%] origin-bottom-right' : 'left-[55%] origin-bottom-left'
          }`}
        >
          {say}
          <span
            className={`absolute -bottom-[9px] h-4 w-4 rotate-45 border-b-2 border-r-2 border-navy bg-white ${bubbleSide === 'left' ? 'right-5' : 'left-5'}`}
            aria-hidden
          />
        </motion.p>
      )}
    </div>
  );
}

/** 동그란 얼굴 아바타 (가이드 한마디 등) */
export function SheepAvatar({ size = 44 }: { size?: number }) {
  return (
    <span className="inline-flex shrink-0 items-start justify-center overflow-hidden rounded-full border-2 border-white bg-gradient-to-b from-[#e3f4fd] to-[#c9ecc0] shadow" style={{ width: size, height: size }}>
      <img src={SHEEP_CUT} alt="" className="mt-[8%] w-[92%]" />
    </span>
  );
}
