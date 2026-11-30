import { Cookie, Gift, Package, PawPrint, Shirt } from 'lucide-react';
import type { Goods, GoodsCategory } from '../content';

export const goodsImg = (name: string) => `${import.meta.env.BASE_URL}goods/${name}.jpg`;

/* ───────── 굿즈 이미지 (성민 시안: public/goods/). 사진 없는 상품만 아이콘 자리표시 ───────── */
const CAT_STYLE: Record<GoodsCategory, { icon: typeof Gift; bg: string; fg: string }> = {
  세트: { icon: Package, bg: 'from-[#fff4d6] to-[#ffe2a8]', fg: 'text-[#c46200]' },
  마스코트: { icon: PawPrint, bg: 'from-[#eef7e8] to-[#d5ecc6]', fg: 'text-[#4b8a2e]' },
  '의류·잡화': { icon: Shirt, bg: 'from-[#eceefa] to-[#d6dbf3]', fg: 'text-[#1d2a6b]' },
  먹거리: { icon: Cookie, bg: 'from-[#fdf0e6] to-[#f7dcc6]', fg: 'text-[#a3541c]' },
  기념품: { icon: Gift, bg: 'from-[#fbeaf0] to-[#f4d2de]', fg: 'text-[#b0315e]' },
};

/** img: 보여줄 사진 이름 (없으면 대표 사진). 흰 배경 상품 사진이라 contain + 흰 바탕 */
export function GoodsImage({ g, className = '', small, view = 0, img }: { g: Goods; className?: string; small?: boolean; view?: number; img?: string }) {
  const name = img ?? g.images[0];
  if (name) return <img src={goodsImg(name)} alt={g.name} className={`bg-white object-contain ${className}`} loading="lazy" />;
  const s = CAT_STYLE[g.category];
  const Icon = s.icon;
  return (
    <div role="img" aria-label={g.name} className={`flex flex-col items-center justify-center bg-gradient-to-br ${s.bg} ${className}`}>
      <Icon className={`${s.fg} ${small ? 'h-7 w-7' : 'h-[34%] w-[34%]'}`} strokeWidth={1.4} style={{ transform: view ? `rotate(${view * 12 - 18}deg) scale(${1 - view * 0.08})` : undefined }} />
      {!small && <span className={`mt-2 text-[12px] font-bold tracking-[0.2em] opacity-60 ${s.fg}`}>PYEONGS</span>}
    </div>
  );
}
