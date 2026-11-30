import type { MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, UserRound } from 'lucide-react';
import { TOURS, courseById, type CourseId, type Tour } from '../content';
import { navigate } from '../router';
import { WeatherIcon, photo } from './Common';
import { GuideSheep, SheepAvatar } from './GuideSheep';

/* ───────── 투어 개별 페이지 /spot/:id — 키키의 "Start Tour" 페이지처럼 ───────── */
const link = (to: string) => (e: MouseEvent) => {
  e.preventDefault();
  navigate(to);
};

export default function SpotPage({ t, onBook }: { t: Tour; onBook: (id: CourseId) => void }) {
  const i = TOURS.findIndex((x) => x.id === t.id);
  const prev = TOURS[(i - 1 + TOURS.length) % TOURS.length];
  const next = TOURS[(i + 1) % TOURS.length];
  const kakao = `https://map.kakao.com/link/search/${encodeURIComponent(t.query)}`;

  return (
    <div className="pb-20">
      {/* 큰 사진 + 제목 (Tour Guides 액자와 같은 톤) */}
      <div className="relative h-[360px] overflow-hidden md:h-[460px]">
        <img src={photo(t.photo)} alt={t.photoNote ?? t.real} className="absolute inset-0 h-full w-full object-cover" />
        {t.photoNote && <p className="absolute bottom-2 left-3 z-10 rounded bg-black/45 px-2 py-0.5 text-[11px] text-white">{t.photoNote}</p>}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-[1100px] flex-col justify-center px-4">
          <nav aria-label="현재 위치" className="mb-4 flex items-center gap-1 text-[12px] text-gray-600">
            <a href="/" onClick={link('/')} className="hover:text-brand">
              홈
            </a>
            <ChevronRight size={12} />
            <a href="/#guides" onClick={link('/#guides')} className="hover:text-brand">
              투어 가이드
            </a>
            <ChevronRight size={12} />
            <span className="font-semibold text-black">{t.name}</span>
          </nav>
          <span className="w-fit rounded-full border-2 border-[#9db6db] bg-white/80 px-3 py-0.5 text-[13px] font-semibold tracking-[2px] text-[#5b7fb5]">{t.time}</span>
          <h1 className="mt-3 text-[44px] font-light leading-none tracking-tight md:text-[64px]">{t.name}</h1>
          <p className="mt-3 text-[13px] font-semibold tracking-[0.45em]">가이드 · {t.guide}</p>
          <p className="mt-4 max-w-[460px] whitespace-pre-line text-[15px] font-medium text-gray-700">{t.blurb}</p>
        </div>
        {/* 오늘의 가이드 평치양 (현장에 서 있는 것처럼) */}
        <div className="absolute bottom-[5%] right-[6%] h-[38%] md:right-[12%] md:h-[58%]">
          <GuideSheep say={t.bubble} className="h-full" bubbleClassName="hidden md:block" />
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-[1100px] gap-8 px-4 md:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="rounded bg-[#fff6e0] px-5 py-4">
            <p className="text-[12px] font-bold text-[#c96d00]">실제 투어지 공개</p>
            <p className="text-[22px] font-bold">{t.real}</p>
            <p className="text-[13px] text-gray-600">강원특별자치도 평창군 {t.where}</p>
          </div>
          <p className="mt-6 text-[16px] leading-relaxed text-gray-800">{t.desc}</p>

          {/* 기대 vs 현실 */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="card-shadow bg-panel px-4 py-3.5">
              <p className="text-[12px] font-bold text-gray-500">고객님이 상상한 스위스</p>
              <p className="mt-1 text-[14px] text-gray-500 line-through decoration-gray-400">{t.expect}</p>
            </div>
            <div className="card-shadow border-l-4 border-brand bg-white px-4 py-3.5">
              <p className="text-[12px] font-bold text-brand">실제로 보게 될 평창</p>
              <p className="mt-1 text-[14px] font-medium">{t.reality}</p>
            </div>
          </div>

          {/* 투어 진행 순서 */}
          <h2 className="mt-8 text-[17px] font-bold">투어 진행 순서</h2>
          <ol className="mt-3">
            {t.program.map((x, n) => (
              <li key={x} className="relative flex gap-3 pb-4 last:pb-0">
                {n < t.program.length - 1 && <span className="absolute left-[11px] top-6 h-[calc(100%-20px)] w-px bg-[#c9d6e8]" />}
                <span className="z-10 flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white" style={{ background: t.pinColor === '#fdd835' ? '#e0a800' : t.pinColor }}>
                  {n + 1}
                </span>
                <span className="pt-0.5 text-[14px] text-gray-800">{x}</span>
              </li>
            ))}
          </ol>

          {/* 가이드 한마디 */}
          <figure className="mt-8 flex gap-3 rounded bg-[#eef5fc] px-5 py-4">
            <SheepAvatar size={52} />
            <div>
              <blockquote className="text-[15px] font-medium leading-relaxed text-gray-800">“{t.guideSays}”</blockquote>
              <figcaption className="mt-2 text-[12px] font-bold text-brand">— 담당 가이드 {t.guide}</figcaption>
            </div>
          </figure>

          <h2 className="mt-8 text-[17px] font-bold">알아두세요</h2>
          <ul className="mt-2 space-y-1.5 text-[14px]">
            {t.tips.map((x) => (
              <li key={x} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /> {x}
              </li>
            ))}
          </ul>
        </div>

        <aside className="card-shadow h-fit bg-panel p-5">
          <dl className="space-y-3 text-[14px]">
            <div className="flex items-center gap-3">
              <dt className="flex w-[72px] items-center gap-1 font-semibold text-gray-600">
                <UserRound size={15} /> 가이드
              </dt>
              <dd className="font-semibold">{t.guide}</dd>
            </div>
            <div className="flex items-center gap-3">
              <dt className="w-[72px] font-semibold text-gray-600">카테고리</dt>
              <dd>{t.category}</dd>
            </div>
            <div className="flex items-center gap-3">
              <dt className="w-[72px] font-semibold text-gray-600">날씨</dt>
              <dd className="flex items-center gap-1">
                <WeatherIcon k={t.weatherIcon} /> {t.weather}
              </dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="w-[72px] font-semibold text-gray-600">포함 코스</dt>
              <dd className="flex flex-wrap gap-1.5">
                {t.courses.map((c) => (
                  <a key={c} href={courseById(c).path} onClick={link(courseById(c).path)} className="rounded-sm border border-brand/40 bg-white px-2 py-0.5 text-[12px] font-semibold text-brand hover:bg-[#eef5fc]">
                    {courseById(c).short}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
          <div className="mt-5 grid gap-2">
            <button onClick={() => onBook(t.courses[0])} className="btn-orange h-[44px] text-[15px]">
              이 투어 포함 코스로 발권 »
            </button>
            <a href={kakao} target="_blank" rel="noreferrer" className="flex h-[40px] items-center justify-center gap-1.5 rounded-md border border-brand bg-white text-[14px] font-bold text-brand hover:bg-[#eef5fc]">
              <MapPin size={15} /> 카카오맵에서 위치 보기 <ExternalLink size={13} />
            </a>
          </div>
        </aside>
      </div>

      {/* 이전/다음 투어 */}
      <div className="mx-auto mt-14 grid max-w-[1100px] grid-cols-2 gap-3 px-4">
        {[
          ['이전 투어', prev, 'left'] as const,
          ['다음 투어', next, 'right'] as const,
        ].map(([label, x, side]) => (
          <a
            key={side}
            href={`/spot/${x.id}`}
            onClick={link(`/spot/${x.id}`)}
            className={`card-shadow group flex items-center gap-3 bg-white p-3 ${side === 'right' ? 'flex-row-reverse text-right' : ''}`}
          >
            {side === 'left' ? <ChevronLeft className="shrink-0 text-brand" /> : <ChevronRight className="shrink-0 text-brand" />}
            <img src={photo(x.photo)} alt="" className="hidden h-[64px] w-[90px] object-cover sm:block" loading="lazy" />
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold text-gray-500">{label} · {x.time}</span>
              <span className="block truncate text-[15px] font-bold group-hover:text-brand">{x.name}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
