import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ExternalLink, Hand, MapPin, Minus, Plus } from 'lucide-react';
import { KAKAO_MAP_KEY } from '../config';
import { MAP_ROUTES, TOURS, type MapRoute, type MapSpot } from '../content';
import { navigate } from '../router';

/** 지도 장소 → 투어 페이지(/spot/:id) 연결 (키키의 Tour Now) */
const TOUR_OF: Record<string, string> = { pension: 'stars', olympic: 'skijump' };
const tourFor = (spotId: string) => TOURS.find((t) => t.id === (TOUR_OF[spotId] ?? spotId));
import { Pin } from './Common';

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    kakao?: any;
  }
}

type LatLng = { lat: number; lng: number; address: string; placeUrl: string };

/** 카카오 검색 결과(외부 데이터)를 innerHTML에 넣기 전에 이스케이프 */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// ───────── SDK 로더 (한 번만) ─────────
let sdkPromise: Promise<any> | null = null;
function loadKakao(): Promise<any> {
  if (window.kakao?.maps?.services) return Promise.resolve(window.kakao);
  if (sdkPromise) return sdkPromise;
  sdkPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(KAKAO_MAP_KEY)}&autoload=false&libraries=services`;
    s.async = true;
    s.onload = () => {
      try {
        window.kakao.maps.load(() => resolve(window.kakao));
      } catch (e) {
        reject(e);
      }
    };
    s.onerror = () => reject(new Error('kakao sdk load failed'));
    document.head.appendChild(s);
  }).catch((e) => {
    sdkPromise = null;
    throw e;
  });
  return sdkPromise;
}

// ───────── 장소검색 결과 캐시 (좌표는 카카오에서 받아옴, 지어내지 않음) ─────────
const CACHE_KEY = 'ps:kakao-places:v1';
const memCache: Record<string, LatLng | null> = (() => {
  try {
    return JSON.parse(sessionStorage.getItem(CACHE_KEY) || '{}');
  } catch {
    return {};
  }
})();
function saveCache() {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(memCache));
  } catch {
    /* 저장 안 돼도 동작에는 문제 없음 */
  }
}

/** 장소명으로 못 찾으면 실제 주소(address)로 좌표 찾기 — 카카오에 다른 이름으로 등록된 곳 대비 */
function geocode(kakao: any, address: string): Promise<LatLng | null> {
  return new Promise((resolve) => {
    new kakao.maps.services.Geocoder().addressSearch(address, (data: any[], status: string) => {
      const d = status === kakao.maps.services.Status.OK ? data[0] : null;
      resolve(d ? { lat: Number(d.y), lng: Number(d.x), address: d.road_address?.address_name || d.address_name, placeUrl: '' } : null);
    });
  });
}

function searchPlace(kakao: any, query: string, address?: string): Promise<LatLng | null> {
  const key = query + (address ? `|${address}` : '');
  if (key in memCache) return Promise.resolve(memCache[key]);
  return new Promise((resolve) => {
    const ps = new kakao.maps.services.Places();
    ps.keywordSearch(query, async (data: any[], status: string) => {
      let hit: LatLng | null = null;
      if (status === kakao.maps.services.Status.OK) {
        // 평창군 결과 우선 → 없으면 강원. 다른 지역 동명 장소는 핀 안 찍음 (엉뚱한 위치 방지)
        const pick = data.find((d) => d.address_name?.includes('평창군')) || data.find((d) => d.address_name?.startsWith('강원'));
        if (pick) hit = { lat: Number(pick.y), lng: Number(pick.x), address: pick.road_address_name || pick.address_name, placeUrl: pick.place_url };
      }
      if (!hit && address) hit = await geocode(kakao, address);
      memCache[key] = hit;
      saveCache();
      resolve(hit);
    });
  });
}

const kakaoLink = (s: MapSpot, p?: LatLng | null) =>
  p ? `https://map.kakao.com/link/map/${encodeURIComponent(s.name)},${p.lat},${p.lng}` : `https://map.kakao.com/link/search/${encodeURIComponent(s.query || s.name)}`;

function pinHtml(n: number, color: string, active: boolean) {
  const size = active ? 36 : 30;
  return `<div style="transform:translate(-50%,-100%);cursor:pointer;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))">
    <svg width="${size}" height="${size * 1.3}" viewBox="0 0 30 39"><path d="M15 38 C 15 38 2 22 2 14 a13 13 0 0 1 26 0 c0 8 -13 24 -13 24z" fill="${color}" stroke="#fff" stroke-width="1.5"/>
    <text x="15" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Pretendard, sans-serif">${n}</text></svg></div>`;
}

// ───────── 메인 ─────────
export function KakaoTourMap({ fallback }: { fallback: ReactNode }) {
  const [routeId, setRouteId] = useState<MapRoute['id']>('intro');
  const route = useMemo(() => MAP_ROUTES.find((r) => r.id === routeId)!, [routeId]);
  const [coords, setCoords] = useState<Record<string, LatLng | null>>({});
  const [active, setActive] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [state, setState] = useState<'nokey' | 'loading' | 'ready' | 'error'>(KAKAO_MAP_KEY ? 'loading' : 'nokey');

  const boxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layerRef = useRef<any[]>([]);
  const infoRef = useRef<any>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // 휴대폰(터치): 구글지도처럼 한 손가락 = 페이지 스크롤, 두 손가락 = 지도 이동·확대. 핀은 그냥 탭
  const coarse = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches, []);
  const [twoFingerHint, setTwoFingerHint] = useState(false);

  // SDK + 지도 생성
  useEffect(() => {
    if (!KAKAO_MAP_KEY) return;
    let dead = false;
    loadKakao()
      .then((kakao) => {
        if (dead || !boxRef.current) return;
        // 두 번 탭/더블클릭 확대·휠 확대 끔 (확대는 +/- 버튼 또는 두 손가락). 휴대폰 드래그는 아래 effect에서 두 손가락일 때만
        mapRef.current = new kakao.maps.Map(boxRef.current, {
          center: new kakao.maps.LatLng(37.62, 128.6),
          level: 10,
          disableDoubleClickZoom: true,
          scrollwheel: false,
          draggable: !coarse,
        });
        setState('ready');
      })
      .catch(() => !dead && setState('error'));
    return () => {
      dead = true;
    };
  }, []);

  // 휴대폰: 손가락 두 개가 닿는 순간에만 지도 드래그·핀치 켜고, 다 떼면 다시 끔.
  // 한 손가락으로 지도 위를 밀면 페이지가 스크롤되고 "두 손가락으로" 안내가 잠깐 뜸
  useEffect(() => {
    const map = mapRef.current;
    const el = wrapRef.current;
    if (state !== 'ready' || !map || !el) return;
    if (!coarse) {
      map.setZoomable(false); // PC: 드래그는 그대로, 휠 확대만 끔
      return;
    }
    let on = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const set = (v: boolean) => {
      if (on === v) return;
      on = v;
      map.setDraggable(v);
      map.setZoomable(v);
    };
    map.setDraggable(false);
    map.setZoomable(false);
    // 한 손가락 시작점 (스크롤이 시작되면 브라우저가 touchmove를 거의 안 보내서 손 뗄 때도 확인)
    let start: { x: number; y: number } | null = null;
    const moved = (t: Touch | undefined) => !!start && !!t && Math.hypot(t.clientX - start.x, t.clientY - start.y) > 12;
    const hint = () => {
      setTwoFingerHint(true);
      clearTimeout(timer);
      timer = setTimeout(() => setTwoFingerHint(false), 1400);
    };
    const onStart = (e: TouchEvent) => {
      if (e.touches.length >= 2) {
        start = null;
        set(true);
        setTwoFingerHint(false);
      } else {
        start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const onMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && !on && moved(e.touches[0])) {
        hint();
        start = null;
      }
    };
    const onEnd = (e: TouchEvent) => {
      if (!on && moved(e.changedTouches[0])) hint();
      start = null;
      if (e.touches.length === 0) set(false);
    };
    const opt = { capture: true, passive: true } as const;
    el.addEventListener('touchstart', onStart, opt);
    el.addEventListener('touchmove', onMove, opt);
    el.addEventListener('touchend', onEnd, opt);
    el.addEventListener('touchcancel', onEnd, opt);
    return () => {
      clearTimeout(timer);
      el.removeEventListener('touchstart', onStart, opt);
      el.removeEventListener('touchmove', onMove, opt);
      el.removeEventListener('touchend', onEnd, opt);
      el.removeEventListener('touchcancel', onEnd, opt);
    };
  }, [state, coarse]);

  const zoom = (d: number) => {
    const map = mapRef.current;
    if (map) map.setLevel(Math.min(14, Math.max(1, map.getLevel() + d)), { animate: { duration: 200 } });
  };

  // 코스 바뀌면 장소 좌표 검색
  useEffect(() => {
    if (state !== 'ready') return;
    const kakao = window.kakao;
    let dead = false;
    Promise.all(route.spots.filter((s) => s.query).map(async (s) => [s.query, await searchPlace(kakao, s.query, s.address)] as const)).then((res) => {
      if (dead) return;
      setCoords((prev) => ({ ...prev, ...Object.fromEntries(res) }));
    });
    return () => {
      dead = true;
    };
  }, [state, route]);

  // 핀·동선 그리기
  useEffect(() => {
    if (state !== 'ready') return;
    const kakao = window.kakao;
    const map = mapRef.current;
    layerRef.current.forEach((o) => o.setMap(null));
    layerRef.current = [];
    infoRef.current?.setMap(null);

    const path: any[] = [];
    const bounds = new kakao.maps.LatLngBounds();
    const seen = new Set<string>();
    route.spots.forEach((s, i) => {
      const p = s.query ? coords[s.query] : null;
      if (!p) return;
      const pos = new kakao.maps.LatLng(p.lat, p.lng);
      path.push(pos);
      bounds.extend(pos);
      const key = `${p.lat},${p.lng}`;
      if (seen.has(key)) return; // 같은 장소 두 번(시즌) → 핀 하나
      seen.add(key);
      const el = document.createElement('div');
      el.innerHTML = pinHtml(i + 1, route.color, active === s.id);
      el.title = `${i + 1}. ${s.name} — 눌러서 확대`;
      el.onclick = (e) => {
        e.stopPropagation();
        focusSpot(s.id);
      };
      // clickable: true 가 없으면 핀 클릭을 지도가 가로챔
      const ov = new kakao.maps.CustomOverlay({ position: pos, content: el, yAnchor: 0, zIndex: active === s.id ? 3 : 1, clickable: true });
      ov.setMap(map);
      layerRef.current.push(ov);
    });
    if (route.id !== 'season' && path.length > 1) {
      const line = new kakao.maps.Polyline({ path, strokeWeight: 4, strokeColor: route.color, strokeOpacity: 0.75, strokeStyle: 'shortdash' });
      line.setMap(map);
      layerRef.current.push(line);
    }
    if (!active && path.length) map.setBounds(bounds, 60, 60, 60, 60);
  }, [state, route, coords, active]);

  // 선택한 장소로 이동 + 말풍선
  useEffect(() => {
    if (state !== 'ready' || !active) return;
    const kakao = window.kakao;
    const s = route.spots.find((x) => x.id === active);
    const p = s?.query ? coords[s.query] : null;
    infoRef.current?.setMap(null);
    if (!s || !p) return;
    const pos = new kakao.maps.LatLng(p.lat, p.lng);
    // 핀 쪽으로 확대 (부드럽게) 후 가운데로
    const map = mapRef.current;
    if (map.getLevel() > 5) map.setLevel(5, { anchor: pos, animate: { duration: 300 } });
    // 정보창이 핀 위로 뜨므로 핀을 화면 가운데보다 아래에 두기 (위쪽 버튼에 안 가리게)
    const t = setTimeout(() => {
      try {
        const proj = map.getProjection();
        const pt = proj.pointFromCoords(pos);
        map.panTo(proj.coordsFromPoint(new kakao.maps.Point(pt.x, pt.y - 95)));
      } catch {
        map.panTo(pos);
      }
    }, 320);
    const el = document.createElement('div');
    el.innerHTML = `<div style="transform:translate(-50%,calc(-100% - 52px));background:#fff;border:1px solid #e3e3e3;box-shadow:0 3px 8px rgba(0,0,0,.18);padding:10px 14px;font-family:Pretendard,sans-serif;min-width:200px">
      <p style="font-size:11px;color:${route.color};font-weight:700;margin:0">${esc(s.when)}</p>
      <p style="font-size:15px;font-weight:700;margin:2px 0">${esc(s.name)}</p>
      <p style="font-size:12px;color:#555;margin:0">${esc(p.address)}</p>
      <a href="${esc(kakaoLink(s, p))}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:6px;font-size:12px;color:#2a6db5;font-weight:700">카카오맵에서 길찾기 »</a></div>`;
    infoRef.current = new kakao.maps.CustomOverlay({ position: pos, content: el, yAnchor: 0, zIndex: 5, clickable: true });
    infoRef.current.setMap(map);
    return () => clearTimeout(t);
  }, [state, active, route, coords, tick]);

  /** 핀·목록 클릭: 같은 핀을 다시 눌러도 다시 확대되게 tick 증가 */
  function focusSpot(id: string, fromList = false) {
    setActive(id);
    setTick((n) => n + 1);
    // 휴대폰은 지도가 목록 위에 있어서, 목록에서 누르면 지도가 보이게 스크롤
    if (fromList && coarse && wrapRef.current) {
      const r = wrapRef.current.getBoundingClientRect();
      if (r.top < 60 || r.bottom > window.innerHeight) wrapRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  const switchRoute = (id: MapRoute['id']) => {
    setActive(null);
    setRouteId(id);
  };

  return (
    <div className="mx-auto max-w-[1160px]">
      {/* 코스 탭 */}
      <div className="mb-4 flex flex-wrap justify-center gap-2">
        {MAP_ROUTES.map((r) => (
          <button
            key={r.id}
            onClick={() => switchRoute(r.id)}
            className={`rounded-full border px-5 py-2.5 text-[14px] font-semibold transition ${routeId === r.id ? 'border-navy bg-navy text-white' : 'border-line bg-white text-gray-600 hover:border-navy'}`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[440px_1fr]">
        {/* 목록 */}
        <div className="order-2 max-h-[380px] overflow-y-auto border border-line lg:order-1 lg:max-h-[560px]">
          <p className="sticky top-0 z-10 border-b border-line bg-panel px-5 py-3 text-[15px] font-semibold">
            장소 목록 <span className="text-[12px] font-normal text-gray-500">· 이번엔 진짜 위치입니다</span>
          </p>
          {route.spots.map((s, i) => {
            const p = s.query ? coords[s.query] : undefined;
            const tbd = !s.query;
            return (
              <div
                key={`${route.id}-${s.id}-${i}`}
                role={tbd ? undefined : 'button'}
                tabIndex={tbd ? -1 : 0}
                onClick={() => !tbd && focusSpot(s.id, true)}
                onKeyDown={(e) => !tbd && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), focusSpot(s.id, true))}
                className={`flex cursor-pointer items-center gap-3 px-5 py-2.5 ${active === s.id ? 'bg-[#eaf4fc]' : i % 2 ? 'bg-panel' : 'bg-white'} ${tbd ? 'cursor-default opacity-70' : ''}`}
              >
                <Pin n={i + 1} color={tbd ? '#9aa0a6' : route.color} size={22} />
                <div className="min-w-0 flex-1 text-[13px] leading-tight">
                  <p className="text-[11px] font-semibold" style={{ color: tbd ? '#9aa0a6' : route.color }}>
                    {s.when}
                  </p>
                  <p className="text-[15px] font-semibold">{s.name}</p>
                  <p className="truncate text-gray-500">{tbd ? '장소 확정 전 (업체 정해지면 지도에 표시)' : p ? p.address : s.desc}</p>
                </div>
                {tourFor(s.id) && (
                  <a
                    href={`/spot/${tourFor(s.id)!.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      navigate(`/spot/${tourFor(s.id)!.id}`);
                    }}
                    className="hidden shrink-0 text-[12px] font-bold text-brand underline sm:block"
                  >
                    투어 보기
                  </a>
                )}
                {!tbd && (
                  <a
                    href={kakaoLink(s, p)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="btn-orange flex min-h-[40px] shrink-0 items-center gap-1 px-3.5 text-[13px]"
                  >
                    길찾기 <ExternalLink size={12} />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* 지도 */}
        {state === 'nokey' || state === 'error' ? (
          <div className="relative order-1 lg:order-2">
            {fallback}
            <p className="absolute inset-x-3 bottom-3 flex items-center gap-1.5 bg-white/90 px-3 py-2 text-[12px] text-gray-600">
              <MapPin size={14} />
              {state === 'nokey' ? '목록의 "길찾기"로 카카오맵에서 위치를 볼 수 있어요.' : '지도를 불러오지 못했어요. 목록의 "길찾기"를 이용해 주세요.'}
            </p>
          </div>
        ) : (
          <div ref={wrapRef} data-coop-map={coarse ? '' : undefined} className="relative order-1 min-h-[380px] border border-line lg:order-2 lg:min-h-[560px]">
            <div ref={boxRef} className="absolute inset-0" />

            {/* 한 손가락으로 지도를 밀었을 때 잠깐 뜨는 안내 (구글지도 방식) */}
            {state === 'ready' && coarse && (
              <div
                className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/45 transition-opacity duration-200 ${twoFingerHint ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden
              >
                <p className="flex items-center gap-2 px-6 text-center text-[16px] font-bold text-white">
                  <Hand size={20} /> 지도는 두 손가락으로 움직이고 확대해요
                </p>
              </div>
            )}

            {/* 큰 확대/축소 버튼 (손가락으로 누르기 쉽게) */}
            {state === 'ready' && (
              <div className="absolute right-3 top-3 z-30 flex flex-col overflow-hidden rounded-lg border border-line bg-white shadow-[0_2px_6px_rgba(0,0,0,.2)]">
                <button onClick={() => zoom(-1)} aria-label="확대" className="flex h-11 w-11 items-center justify-center text-navy hover:bg-panel active:bg-panel">
                  <Plus size={20} />
                </button>
                <button onClick={() => zoom(1)} aria-label="축소" className="flex h-11 w-11 items-center justify-center border-t border-line text-navy hover:bg-panel active:bg-panel">
                  <Minus size={20} />
                </button>
              </div>
            )}
            {state === 'ready' && active && (
              <button
                onClick={() => setActive(null)}
                className="absolute left-3 top-3 z-30 flex min-h-[44px] items-center rounded-full border border-line bg-white px-4 text-[13px] font-bold text-navy shadow-[0_2px_6px_rgba(0,0,0,.2)] hover:bg-panel"
              >
                ← 전체 코스 보기
              </button>
            )}
            {state === 'ready' && !active && (
              <p className="pointer-events-none absolute left-3 right-16 top-3 z-30 w-fit rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-gray-600 shadow">
                {coarse ? '핀을 누르면 그 장소로 · 두 손가락으로 이동' : '핀을 누르면 그 장소로 확대돼요'}
              </p>
            )}
            {state === 'loading' && <p className="absolute inset-0 flex items-center justify-center text-[13px] text-gray-500">지도 불러오는 중…</p>}
          </div>
        )}
      </div>
      <p className="mt-3 text-center text-[12px] text-gray-500">
        ※ 위치는 카카오맵 장소검색 결과입니다. 실제 방문 전 각 장소 운영시간·예약 여부를 확인하세요.
      </p>
    </div>
  );
}
