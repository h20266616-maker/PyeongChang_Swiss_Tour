import { lazy, Suspense, useState, type MouseEvent } from 'react';
import { ClipboardCheck, Menu, ShoppingBag, X } from 'lucide-react';
import { EVAL_FORM_URL } from './config';
import { COURSES, NAV, TOURS, goodsById, type CourseId } from './content';
import { navigate, usePath } from './router';
import { CartButton, CartProvider } from './cart';
import { Logo } from './components/Common';
import HomeShopping from './components/HomeShopping';
import Hero from './components/Hero';
import { Courses, Guides } from './components/Tours';
import { Footer, Partners, Polaroids, Reviews, TourMap, TravelInfo } from './components/Rest';

// 첫 화면(홈)에 없는 페이지는 들어갈 때 불러옴 → 휴대폰 첫 로딩 가볍게
const CoursePage = lazy(() => import('./components/CoursePage'));
const SpotPage = lazy(() => import('./components/SpotPage'));
const NotFound = lazy(() => import('./components/NotFound'));
const ShopPage = lazy(() => import('./components/Shop').then((m) => ({ default: m.ShopPage })));
const GoodsDetail = lazy(() => import('./components/Shop').then((m) => ({ default: m.GoodsDetail })));

export default function App() {
  const [open, setOpen] = useState(false);
  const [course, setCourse] = useState<CourseId>('intro');
  const path = usePath();
  const detail = COURSES.find((c) => c.path === path);
  const isShop = path === '/duty-free';
  const goods = path.startsWith('/duty-free/') ? goodsById(decodeURIComponent(path.slice('/duty-free/'.length))) : undefined;
  const spot = path.startsWith('/spot/') ? TOURS.find((t) => t.id === path.slice('/spot/'.length)) : undefined;
  const isHome = path === '/';
  const notFound = !isHome && !detail && !isShop && !goods && !spot;

  /** "이 코스로 발권": 코스 선택값 세팅 + 히어로 예매 카드로 스크롤 */
  const book = (id: CourseId) => {
    setCourse(id);
    navigate('/#ticket');
  };

  // 헤더 링크: 메인에서는 #앵커, 상세 페이지에서는 메인으로 이동 후 앵커
  const go = (href: string) => (e: MouseEvent) => {
    setOpen(false);
    if (!isHome) {
      e.preventDefault();
      navigate(`/${href}`);
    }
  };

  const toShop = (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    navigate('/duty-free');
  };

  return (
    <CartProvider>
      <header className="sticky top-0 z-40 h-[54px] bg-white/95 shadow-[0_2px_6px_rgba(0,0,0,.12)] backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 md:px-[50px]">
          {/* 로고는 상단 바 안에 (튀어나온 박스 X — 성민 피드백) */}
          <a href="/" onClick={(e) => { e.preventDefault(); setOpen(false); navigate('/#ticket'); }} className="flex h-full items-center" aria-label="평스투어 홈">
            <Logo />
          </a>
          <nav className="hidden items-center gap-11 text-[15px] font-semibold lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={go(n.href)} className="hover:text-brand">
                {n.label}
              </a>
            ))}
            <a href="/duty-free" onClick={toShop} className="btn-green flex items-center gap-1.5 px-4 py-1.5 text-[14px]">
              <ShoppingBag size={15} /> (직구) 면세점
            </a>
            <CartButton />
          </nav>
          <div className="flex items-center gap-3 lg:hidden">
            <CartButton />
            <button onClick={() => setOpen((o) => !o)} aria-label="메뉴">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="grid grid-cols-3 gap-2 border-t border-line bg-white px-4 py-3 text-[14px] font-semibold lg:hidden">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={go(n.href)} className="py-1.5">
                {n.label}
              </a>
            ))}
            <a href="/duty-free" onClick={toShop} className="py-1.5 text-[#3f9a20]">
              면세점
            </a>
          </nav>
        )}
      </header>

      <main>
        <Suspense fallback={<div className="min-h-[70vh]" />}>
        {detail ? (
          <CoursePage key={detail.id} course={detail} onBook={book} />
        ) : isShop ? (
          <ShopPage />
        ) : goods ? (
          <GoodsDetail key={goods.id} g={goods} />
        ) : spot ? (
          <SpotPage key={spot.id} t={spot} onBook={book} />
        ) : notFound ? (
          <NotFound />
        ) : (
          <>
            <HomeShopping />
            <Hero course={course} onCourse={setCourse} />
            <Courses onBook={book} />
            <Guides />
            <Partners />
            <TourMap />
            <TravelInfo />
            <Reviews />
            <Polaroids />
          </>
        )}
        </Suspense>
      </main>
      <Footer />

      {/* 사용성 평가 버튼 — config.ts의 EVAL_FORM_URL(구글폼)을 넣었을 때만 보임 */}
      {EVAL_FORM_URL && (
        <a href={EVAL_FORM_URL} target="_blank" rel="noreferrer" className="btn-orange fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-40 flex items-center gap-1.5 px-3 py-2 text-[13px]">
          <ClipboardCheck size={16} /> <span className="hidden sm:inline">이 여행사 평가하기</span>
          <span className="sm:hidden">평가</span>
        </a>
      )}
    </CartProvider>
  );
}
