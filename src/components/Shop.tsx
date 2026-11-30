import { useMemo, useState, type MouseEvent } from 'react';
import { ChevronRight, Cookie, Gift, Package, PawPrint, Plus, Rocket, Search, Shirt, ThumbsUp } from 'lucide-react';
import { GOODS, GOODS_CATEGORIES, GOODS_REVIEWS, GOODS_REVIEWS_DEFAULT, SHOP, SHOP_PARODY as P, courseById, type Goods, type GoodsBadge, type GoodsCategory, type GoodsReview } from '../content';
import { MASCOT_NAME } from '../config';
import { SHEEP_ANGRY_CUT } from './GuideSheep';

export const goodsImg = (name: string) => `${import.meta.env.BASE_URL}goods/${name}.jpg`;
import { Stepper, unitPrice, useCart, won } from '../cart';
import { navigate } from '../router';
import { SectionTitle } from './Common';
import { PartnerLogo } from './PartnerLogos';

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

const BADGE_STYLE: Record<GoodsBadge, string> = {
  BEST: 'bg-[#e60023]',
  NEW: 'bg-[#46b520]',
  MD추천: 'bg-brand',
  한정: 'bg-[#8a2be2]',
};

export function Badge({ b }: { b: GoodsBadge }) {
  return <span className={`inline-block px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-white shadow ${BADGE_STYLE[b]}`}>{b}</span>;
}

function Wool({ n, big }: { n: number; big?: boolean }) {
  return (
    <span className="flex flex-wrap items-baseline gap-x-1.5">
      <b className={big ? 'text-[30px] leading-none text-[#e60023]' : 'text-[17px] text-[#e60023]'}>
        {won(n)}
      </b>
    </span>
  );
}

/* ───────── 쿠팡산 스위스 패러디 요소 (양켓배송 · 스위스 현지가 · 별점 · 광고) ───────── */
/** 스위스에서 사면 이 정도라는 설정 가격 (할인율 계산용) */
const swissPrice = (p: number) => Math.ceil((p * 2.4) / 1000) * 1000 - 100;
const pct = (p: number) => Math.round((1 - p / swissPrice(p)) * 100);
const reviewsOf = (g: Goods) => GOODS_REVIEWS[g.id] ?? GOODS_REVIEWS_DEFAULT;
/** 상품평 평균 (0.5 단위) */
const stars = (g: Goods) => {
  const r = reviewsOf(g);
  return Math.round((r.reduce((a, x) => a + x.stars, 0) / r.length) * 2) / 2;
};
const reviewCount = (g: Goods) => reviewsOf(g).length;

/** 별 5개 (채운 별 노랑 · 빈 별 회색, 반 별은 절반만 칠함) */
function StarRow({ value, size = 12 }: { value: number; size?: number }) {
  return (
    <span className="relative inline-block leading-none tracking-[-1px]" style={{ fontSize: size }} aria-hidden>
      <span className="text-[#d9d9d9]">★★★★★</span>
      <span className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-[#f5a623]" style={{ width: `${(value / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

export function Yangket({ big }: { big?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-0.5 font-extrabold italic text-[#0a6fd6] ${big ? 'text-[14px]' : 'text-[11px]'}`}>
      <Rocket size={big ? 15 : 12} strokeWidth={2.4} className="-rotate-12" /> {P.delivery}
    </span>
  );
}

function Stars({ g }: { g: Goods }) {
  const s = stars(g);
  return (
    <span className="flex items-center gap-1 text-[11px] text-gray-500" aria-label={`별점 ${s}점, 상품평 ${reviewCount(g)}개`}>
      <StarRow value={s} />({reviewCount(g)})
    </span>
  );
}

function SwissPrice({ n, big }: { n: number; big?: boolean }) {
  return (
    <p className={`flex items-baseline gap-1.5 ${big ? 'text-[13px]' : 'text-[11px]'}`}>
      <b className={`text-[#e60023] ${big ? 'text-[18px]' : 'text-[13px]'}`}>{pct(n)}%</b>
      <s className="text-gray-400">
        {P.swissLabel} {won(swissPrice(n))}
      </s>
    </p>
  );
}

const go = (id: string) => (e: MouseEvent) => {
  e.preventDefault();
  navigate(`/duty-free/${id}`);
};

/* ───────── 굿즈 카드 (피그마 node 2:39) ───────── */
export function GoodsCard({ g }: { g: Goods }) {
  const { add } = useCart();
  return (
    <article className="card-shadow group flex flex-col bg-white">
      <a href={`/duty-free/${g.id}`} onClick={go(g.id)} className="relative block">
        <GoodsImage g={g} className="aspect-square w-full" />
        {g.badge && (
          <span className="absolute left-2 top-2">
            <Badge b={g.badge} />
          </span>
        )}
        {g.id === P.sponsoredId && <span className="absolute right-2 top-2 rounded-sm border border-gray-300 bg-white/90 px-1 text-[10px] font-semibold text-gray-500">광고</span>}
        {g.soldOut && (
          <span className="absolute inset-0 flex items-center justify-center bg-white/65">
            <span className="border-2 border-gray-600 px-3 py-1 text-[14px] font-extrabold tracking-widest text-gray-700">품절</span>
          </span>
        )}
      </a>
      <div className="flex flex-1 flex-col bg-panel px-3 pb-3 pt-2.5">
        <p className="text-[11px] font-semibold text-brand">{g.category}</p>
        <a href={`/duty-free/${g.id}`} onClick={go(g.id)} className="mt-0.5 line-clamp-2 text-[14px] font-bold leading-snug group-hover:text-brand">
          {g.name}
        </a>
        <p className="mt-1 line-clamp-1 text-[12px] text-gray-500">{g.summary}</p>
        <div className="mt-auto pt-2">
          <SwissPrice n={g.price} />
          <Wool n={g.price} />
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5">
            <Yangket />
            <span className="text-[11px] font-semibold text-[#2e8b2e]">{P.arrive}</span>
          </div>
          <Stars g={g} />
        </div>
        <button
          onClick={() => add(g.id)}
          disabled={g.soldOut}
          className="mt-2 flex h-[34px] items-center justify-center gap-1 rounded-md border border-brand bg-white text-[13px] font-bold text-brand hover:bg-[#eef5fc] disabled:border-gray-300 disabled:text-gray-400 disabled:hover:bg-white"
        >
          {g.soldOut ? '품절' : (
            <>
              <Plus size={14} /> 장바구니
            </>
          )}
        </button>
      </div>
    </article>
  );
}

/* ───────── 굿즈샵 목록 /duty-free (피그마 node 6:197) ───────── */
type Sort = 'popular' | 'cheap';

export function ShopPage() {
  const [cat, setCat] = useState<(typeof GOODS_CATEGORIES)[number]>('전체');
  const [sort, setSort] = useState<Sort>('popular');
  const [showSold, setShowSold] = useState(true);
  const [q, setQ] = useState('');
  const [joined, setJoined] = useState(false);
  const { add } = useCart();

  const sets = GOODS.filter((g) => g.category === '세트');
  const list = useMemo(() => {
    const k = q.trim();
    const l = GOODS.filter((g) => g.category !== '세트' && (cat === '전체' || g.category === cat) && (showSold || !g.soldOut) && (!k || `${g.name} ${g.summary}`.includes(k)));
    return [...l].sort((a, b) => (sort === 'popular' ? b.popularity - a.popularity : a.price - b.price) || Number(!!a.soldOut) - Number(!!b.soldOut));
  }, [cat, sort, showSold, q]);

  return (
    <div className="px-4 pb-24 pt-10">
      <Crumbs here="(직구) 면세점" />
      <div className="mt-6">
        <SectionTitle black={SHOP.title} blue={SHOP.accent} sub={SHOP.sub} />
      </div>

      {/* 검색창 + 광고 배너 + 메에회원 (쇼핑몰 패러디) */}
      <div className="mx-auto mb-10 max-w-[1100px] space-y-3">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById('goods-list')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex h-[46px] items-center rounded-full border-2 border-[#0a6fd6] bg-white pl-4 pr-1.5"
        >
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={P.searchPlaceholder} aria-label="굿즈 검색" className="min-w-0 flex-1 bg-transparent text-[14px] outline-none" />
          <button aria-label="검색" className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#0a6fd6] text-white">
            <Search size={17} />
          </button>
        </form>
        <div className="grid gap-3 md:grid-cols-2">
          {P.ads.map((a) => (
            <div key={a.name} className="card-shadow relative flex items-center gap-4 bg-white px-4 py-3">
              <span className="absolute right-2 top-1.5 rounded-sm border border-gray-300 px-1 text-[10px] font-semibold text-gray-500">광고</span>
              <span className="w-[110px] shrink-0 [&_svg]:h-[44px] [&_svg]:w-auto">
                <PartnerLogo name={a.name} logo={a.logo} />
              </span>
              <span className="min-w-0">
                <b className="block text-[15px]">{a.copy}</b>
                <span className="text-[12px] text-gray-500">{a.sub}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 rounded-md bg-[#eaf3fd] px-4 py-3 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px]">
            <b className="mr-2 italic text-[#0a6fd6]">{P.member}</b>
            {joined ? P.memberJoined : P.memberPerks.join(' · ')}
          </p>
          {!joined && (
            <button onClick={() => setJoined(true)} className="shrink-0 rounded-full bg-[#0a6fd6] px-4 py-1.5 text-[13px] font-bold text-white">
              {P.memberCta}
            </button>
          )}
        </div>
      </div>

      {/* 코스 고객 전용 세트 */}
      <div className="mx-auto max-w-[1100px]">
        <h2 className="mb-3 text-[18px] font-bold">
          <span className="mr-2 inline-block h-4 w-1.5 translate-y-0.5 bg-brand" />
          {SHOP.setTitle}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {sets.map((g) => (
            <article key={g.id} className="card-shadow flex bg-gradient-to-r from-[#fffaf0] to-white">
              <a href={`/duty-free/${g.id}`} onClick={go(g.id)} className="relative w-[38%] shrink-0">
                <GoodsImage g={g} className="h-full min-h-[170px] w-full" />
                {g.badge && (
                  <span className="absolute left-2 top-2">
                    <Badge b={g.badge} />
                  </span>
                )}
              </a>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[12px] font-bold text-[#c46200]">{g.course && courseById(g.course).short} 탑승객 전용</p>
                <a href={`/duty-free/${g.id}`} onClick={go(g.id)} className="mt-0.5 text-[15px] font-bold leading-snug hover:text-brand">
                  {g.name.replace(/^\[.*?\]\s*/, '')}
                </a>
                <p className="mt-1 text-[12px] text-gray-600">{g.summary}</p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3">
                  <Wool n={g.price} />
                  <button onClick={() => add(g.id)} className="btn-orange flex h-[34px] items-center gap-1 px-3 text-[13px]">
                    <Plus size={14} /> 장바구니
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 카테고리 + 정렬 */}
      <div id="goods-list" className="mx-auto mt-14 max-w-[1100px] scroll-mt-20">
        <div className="flex flex-col gap-3 border-b-2 border-navy pb-2 md:flex-row md:items-end md:justify-between">
          <div role="tablist" aria-label="카테고리" className="-mx-1 flex overflow-x-auto [scrollbar-width:none]">
            {GOODS_CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`mx-1 shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-bold transition ${cat === c ? 'bg-navy text-white' : 'bg-panel text-gray-600 hover:bg-[#e6e6e6]'}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-[13px] font-semibold">
            <label className="flex cursor-pointer items-center gap-1.5">
              <input type="checkbox" checked={showSold} onChange={(e) => setShowSold(e.target.checked)} className="h-4 w-4" />
              품절 포함
            </label>
            <select aria-label="정렬" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-[30px] border border-[#bfbfbf] bg-white px-2">
              <option value="popular">인기순</option>
              <option value="cheap">낮은 가격순</option>
            </select>
          </div>
        </div>
        <p className="mt-3 text-[12px] text-gray-500">총 {list.length}개</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {list.map((g) => (
            <GoodsCard key={g.id} g={g} />
          ))}
        </div>
        {list.length === 0 && (
          <p className="py-16 text-center text-[14px] text-gray-500">{q.trim() ? `'${q.trim()}'은(는) 진짜 스위스에만 있어요. 평창 굿즈로 다시 검색해 보세요.` : '이 카테고리에는 판매 중인 굿즈가 없어요.'}</p>
        )}
      </div>
    </div>
  );
}

function Crumbs({ here, mid }: { here: string; mid?: boolean }) {
  return (
    <nav aria-label="현재 위치" className="mx-auto flex max-w-[1100px] items-center gap-1 text-[12px] text-gray-500">
      <a href="/" onClick={(e) => (e.preventDefault(), navigate('/'))} className="hover:text-brand">
        홈
      </a>
      <ChevronRight size={12} />
      {mid && (
        <>
          <a href="/duty-free" onClick={(e) => (e.preventDefault(), navigate('/duty-free'))} className="hover:text-brand">
            (직구) 면세점
          </a>
          <ChevronRight size={12} />
        </>
      )}
      <span className="truncate font-semibold text-black">{here}</span>
    </nav>
  );
}

/* ───────── 상품평 (쿠팡 구매 리뷰 패러디 · 리뷰어는 전부 사람 아님) ───────── */
function ReviewItem({ r }: { r: GoodsReview }) {
  const [liked, setLiked] = useState(false);
  return (
    <li className="border-b border-line py-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-white" style={{ background: r.color }} aria-hidden>
          {r.initial}
        </span>
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2 text-[14px] font-bold">
            {r.who}
            <span className="text-[12px] font-normal text-gray-500">{r.from}</span>
            <span className="rounded-sm bg-panel px-1.5 py-0.5 text-[10px] font-semibold text-gray-500">가상 후기 · 사람 아님</span>
          </p>
          <p className="mt-0.5 flex items-center gap-2 text-[12px] text-gray-500">
            <StarRow value={r.stars} size={13} /> {r.date}
          </p>
        </div>
      </div>
      {r.option && <p className="mt-2 text-[12px] text-gray-500">선택 옵션: {r.option}</p>}
      <p className="mt-2 text-[14px] leading-relaxed text-gray-800">{r.text}</p>
      {r.reply && (
        <div className="mt-3 flex gap-2.5 rounded bg-[#fff4f0] px-3 py-2.5">
          <span className="flex h-9 w-9 shrink-0 items-start justify-center overflow-hidden rounded-full border border-[#f3c9bb] bg-white">
            <img src={SHEEP_ANGRY_CUT} alt="" className="mt-[6%] w-[92%]" />
          </span>
          <p className="text-[13px] leading-relaxed">
            <b className="text-[#c0392b]">판매자 {MASCOT_NAME} 답변</b>
            <br />
            {r.reply}
          </p>
        </div>
      )}
      <button
        onClick={() => setLiked((v) => !v)}
        aria-pressed={liked}
        className={`mt-3 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[12px] font-semibold ${liked ? 'border-[#0a6fd6] bg-[#eaf3fd] text-[#0a6fd6]' : 'border-line text-gray-600 hover:bg-panel'}`}
      >
        <ThumbsUp size={13} /> 도움이 돼요 {r.helpful + (liked ? 1 : 0)}
      </button>
    </li>
  );
}

function ReviewsPanel({ g }: { g: Goods }) {
  const list = reviewsOf(g);
  const [sort, setSort] = useState<'best' | 'new' | 'low'>('best');
  const sorted = useMemo(
    () => [...list].sort((a, b) => (sort === 'best' ? b.helpful - a.helpful : sort === 'new' ? b.date.localeCompare(a.date) : a.stars - b.stars)),
    [list, sort],
  );
  const avg = list.reduce((a, x) => a + x.stars, 0) / list.length;
  return (
    <div className="py-6">
      <div className="flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-center">
        <div className="text-center sm:w-[180px]">
          <p className="text-[40px] font-bold leading-none">{avg.toFixed(1)}</p>
          <StarRow value={Math.round(avg * 2) / 2} size={20} />
          <p className="mt-1 text-[12px] text-gray-500">상품평 {list.length}개</p>
        </div>
        <ul className="flex-1 space-y-1.5 text-[12px]">
          {[5, 4, 3, 2, 1].map((n) => {
            const c = list.filter((r) => r.stars === n).length;
            return (
              <li key={n} className="flex items-center gap-2">
                <span className="w-8 text-gray-600">{n}점</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#eee]">
                  <span className="block h-full rounded-full bg-[#f5a623]" style={{ width: `${(c / list.length) * 100}%` }} />
                </span>
                <span className="w-6 text-right text-gray-500">{c}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] text-gray-500">※ 평스 면세점은 사람이 아닌 고객님들의 후기만 받습니다. (가상 후기)</p>
        <div className="flex gap-1 text-[12px] font-semibold">
          {(
            [
              ['best', '베스트순'],
              ['new', '최신순'],
              ['low', '별점 낮은순'],
            ] as const
          ).map(([k, label]) => (
            <button key={k} onClick={() => setSort(k)} className={`rounded-full px-2.5 py-1 ${sort === k ? 'bg-navy text-white' : 'text-gray-600 hover:bg-panel'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul>
        {sorted.map((r) => (
          <ReviewItem key={r.who + r.date} r={r} />
        ))}
      </ul>
    </div>
  );
}

/* ───────── 굿즈 상세 /duty-free/:id (피그마 node 25:359) ───────── */
export function GoodsDetail({ g }: { g: Goods }) {
  const { add, checkout, setOpen } = useCart();
  const [view, setView] = useState(0);
  const [option, setOption] = useState(g.options?.values[0].label);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'desc' | 'review' | 'ship'>('desc');
  const unit = unitPrice(g, option);

  const related = useMemo(() => {
    const others = GOODS.filter((x) => x.id !== g.id && x.category !== '세트');
    return [...others.filter((x) => x.category === g.category), ...others.filter((x) => x.category !== g.category).sort((a, b) => b.popularity - a.popularity)].slice(0, 4);
  }, [g]);

  // 옵션(예: 표정)을 고르면 그 옵션 사진으로 바뀜
  const pickOption = (label: string) => {
    setOption(label);
    const im = g.options?.values.find((v) => v.label === label)?.image;
    if (im && g.images.includes(im)) setView(g.images.indexOf(im));
  };

  return (
    <div className="px-4 pb-24 pt-6">
      <Crumbs here={g.name} mid />
      <div className="mx-auto mt-5 grid max-w-[1100px] gap-8 md:grid-cols-2">
        {/* 이미지 + 썸네일 */}
        <div>
          <div className="relative">
            <GoodsImage g={g} img={g.images[view]} view={view} className="card-shadow aspect-square w-full" />
            {g.badge && (
              <span className="absolute left-3 top-3">
                <Badge b={g.badge} />
              </span>
            )}
          </div>
          {g.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2" role="tablist" aria-label="상품 이미지">
              {g.images.map((im, i) => (
                <button
                  key={im}
                  role="tab"
                  aria-selected={view === i}
                  aria-label={`이미지 ${i + 1}`}
                  onClick={() => setView(i)}
                  className={`border-2 p-0.5 ${view === i ? 'border-brand' : 'border-line'}`}
                >
                  <GoodsImage g={g} img={im} small className="aspect-square w-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 정보 */}
        <div>
          <p className="text-[13px] font-semibold text-brand">{g.category === '세트' && g.course ? `${courseById(g.course).short} 탑승객 전용 세트` : g.category}</p>
          <h1 className="mt-1 text-[22px] font-bold leading-snug md:text-[26px]">{g.name}</h1>
          <p className="mt-1 text-[14px] text-gray-600">{g.summary}</p>
          <button
            onClick={() => {
              setTab('review');
              document.getElementById('goods-tabs')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-1 flex items-center gap-1.5 hover:underline"
          >
            <Stars g={g} /> <span className="text-[12px] text-[#0a6fd6]">상품평 보기</span>
          </button>
          <div className="mt-4 border-y border-line py-4">
            <SwissPrice n={g.price} big />
            <Wool n={g.price} big />
            <p className="mt-1 text-[12px] text-gray-500">배송비 0원 · 실제 판매 상품 아님</p>
            <div className="mt-3 rounded border border-line bg-white px-3 py-2.5 text-[13px]">
              <p className="flex flex-wrap items-center gap-x-2">
                <Yangket big />
                <b className="text-[#2e8b2e]">{P.arrive}</b>
              </p>
              <p className="mt-0.5 text-gray-600">{P.arriveDetail}</p>
              <p className="mt-1 text-[12px] text-gray-500">
                <b className="italic text-[#0a6fd6]">{P.member}</b> 추가 할인 0원 (원래 싸서) · {P.seller}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-[64px_1fr] items-center gap-x-3 gap-y-3 text-[14px]">
            {g.options && (
              <>
                <label htmlFor="opt" className="font-semibold text-gray-600">
                  {g.options.name}
                </label>
                <select id="opt" value={option} onChange={(e) => pickOption(e.target.value)} className="h-[36px] border border-[#bfbfbf] bg-white px-2">
                  {g.options.values.map((v) => (
                    <option key={v.label} value={v.label}>
                      {v.label}
                      {v.delta ? ` (+${won(v.delta)})` : ''}
                    </option>
                  ))}
                </select>
              </>
            )}
            <span className="font-semibold text-gray-600">수량</span>
            <div>
              <Stepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} />
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between bg-panel px-4 py-3">
            <span className="text-[14px] font-semibold text-gray-600">총 상품 금액</span>
            <span className="text-right">
              <b className="text-[22px] text-[#e60023]">{won(unit * qty)}</b>
              <span className="block text-[11px] text-gray-500">(가상 결제)</span>
            </span>
          </div>

          {g.soldOut ? (
            <button disabled className="mt-4 h-[50px] w-full rounded-md bg-gray-300 text-[16px] font-bold text-white">
              품절 (너무 정직해서)
            </button>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  add(g.id, option, qty);
                  setOpen(true);
                }}
                className="h-[50px] rounded-md border border-brand bg-white text-[15px] font-bold text-brand hover:bg-[#eef5fc]"
              >
                장바구니 담기
              </button>
              <button onClick={() => checkout([{ id: g.id, option, qty }], false)} className="btn-orange h-[50px] text-[15px]">
                바로 구매
              </button>
            </div>
          )}
          <p className="mt-2 text-center text-[11px] text-gray-500">※ 실제 결제는 일어나지 않습니다</p>
        </div>
      </div>

      {/* 설명 / 배송·교환 탭 */}
      <div id="goods-tabs" className="mx-auto mt-12 max-w-[1100px] scroll-mt-20">
        <div role="tablist" className="flex border-b border-line">
          {(
            [
              ['desc', '상품 설명'],
              ['review', `상품평 (${reviewCount(g)})`],
              ['ship', '배송 / 교환'],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`flex-1 border-b-[3px] py-3 text-[14px] font-bold md:flex-none md:px-10 ${tab === k ? 'border-brand text-brand' : 'border-transparent text-gray-500'}`}
            >
              {label}
            </button>
          ))}
        </div>
        {tab === 'review' ? (
          <ReviewsPanel g={g} />
        ) : (
          <ul className="space-y-2 py-6 text-[14px] leading-relaxed">
            {(tab === 'desc' ? g.description : SHOP.shipping).map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 함께 사면 좋은 굿즈 */}
      <div className="mx-auto mt-6 max-w-[1100px]">
        <h2 className="mb-4 text-[18px] font-bold">
          이 상품을 본 고객님이 <span className="text-brand">함께 본 굿즈</span>
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {related.map((r) => (
            <GoodsCard key={r.id} g={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
