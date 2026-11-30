import { MASCOT_NAME } from './config';

// ─────────────────────────────────────────────
// 사이트 문구 전부 여기. 팀 회의 결과 나오면 여기만 고치면 됨.
// 교통·기온 정보는 2026년 조회 기준 → 발표 전 재확인!
// 레퍼런스: kiiikiii.kr (2000년대 여행사 홈페이지를 정색하고 따라 하는 톤)
// ─────────────────────────────────────────────

export const SLOGAN =
  '스위스를 동결건조해서 평창의 동결건조 상황을 뒤엎어버리는 우리는 쿠팡산스위스다 이것들아ㅏㅏㅏ';

export const NAV = [
  { href: '#ticket', label: '예매하기' },
  { href: '#courses', label: '투어 코스' },
  { href: '#guides', label: '투어 가이드' },
  { href: '#map', label: '지도' },
  { href: '#info', label: '교통 정보' },
  { href: '#reviews', label: '후기' },
];

export const BOOKING = {
  origins: ['내 침대에서', '서울', '경기 · 인천', '그 외 (먼 곳)'],
  types: ['VIP', 'VVIP', 'VVVIP', 'VVVVIP'],
  agree: '여기가 스위스가 아닐 수도 있음을 확인했습니다.',
  button: '티켓 구매 »',
  breakfast: '조식(곤드레밥) 패키지 포함',
  signText: '평스위스',
  // 부제: B급 영화 제목처럼 길게 → "...더보기". 팀이 독스에 이어 쓰는 대로 교체
  subtitleShort:
    '스위스를 동결건조해서 옮겨놓은 듯한 느낌을 받을 수 있는 평창. 이 평창에 저희 평스투어가 엄선한 관광상품들을 즐기면서 저가로 유럽감성을 느낄 수 있는 이 기회가 단 돈 팔',
  subtitleRest:
    '만구천원…이 아니라 구만구천원 (입문 코스, 스위스 대비 98% 할인). 비행기 12시간 대신 서울에서 버스 한 번, 한여름 밤에도 겉옷 필수, 양은 스위스산이라고 우기는 꿈의 여름 피서 패키지 (연락바람)',
};

/** 패키지 이동수단 = 왕복 전용 버스 (피그마 코스 원문 기준). KTX·시외버스는 Travel Info의 "따로 가는 법" */
export const PASS = {
  route: '서울 → 평창 · 평스투어 전용 버스',
  duration: '시차 0시간',
  fare: '패키지 포함 (99,000원부터)',
  gate: '서울 집결지',
  seat: '아무데나 (농담, 지정석임)',
  realDest: 'PYEONGCHANG',
  realDestKo: '강원특별자치도 평창군',
  note: '본 탑승권은 기념용으로, 실제 탑승은 안 됩니다. 직접 가실 분은 Travel Info의 KTX·시외버스 정보를 확인하세요.',
};

/** 출발일은 여름 시즌만 (코스 태그: 여름 출발). 지금이 10월 이후면 내년 여름 */
export const SUMMER = (() => {
  const now = new Date();
  const y = now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear();
  return { min: `${y}-06-01`, max: `${y}-09-15`, def: `${y}-07-15` };
})();

export type Tour = {
  id: string;
  time: string;
  name: string; // 영어 상품명 (키키처럼)
  category: string;
  blurb: string; // 카드 한 줄 (B급)
  real: string; // 실제 장소
  where: string;
  desc: string;
  guide: string;
  weather: string;
  weatherIcon: 'sun' | 'cloud' | 'wind' | 'moon' | 'fog';
  photo: string;
  pinColor: string;
  map: { x: number; y: number }; // 일러스트 약도 좌표 %
  courses: CourseId[]; // 포함된 코스
  query: string; // 카카오맵 검색어 (길찾기)
  tips: string[]; // 투어 페이지 "알아두세요"
  photoNote?: string; // 그 장소 사진이 아니라 근처 풍경일 때 표시 (예: 대관령 일대 풍경)
  program: string[]; // 투어 진행 순서 (COURSES 일정과 맞출 것)
  expect: string; // 고객님이 상상한 스위스
  reality: string; // 실제로 보게 될 평창
  guideSays: string; // 가이드(평치양) 한마디
  bubble: string; // 평치양 말풍선 (짧게, 투어 가이드 사진 위)
};

// 키키의 "Start Tour" 개별 페이지처럼 /spot/<id> 페이지가 하나씩 생김
// 가이드는 팀원. 사실 정보(위치·시간)는 COURSES 원문과 같게 유지
export const TOURS: Tour[] = [
  {
    id: 'sheep',
    time: 'DAY1 오전',
    name: 'Swiss Sheep',
    category: 'Nature',
    blurb: '스위스산 양 관람\n(원산지: 대관령)',
    real: '대관령 양떼목장',
    where: '대관령면',
    desc: '스위스 양을 보여드린다고 했지만 대관령 양입니다. 솔직히 구분 안 됨. 초원 산책 후 양에게 건초를 직접 줄 수 있어요.',
    guide: MASCOT_NAME,
    weather: 'Sunny',
    weatherIcon: 'sun',
    photo: 'sheep3',
    pinColor: '#fdd835',
    map: { x: 80, y: 40 },
    courses: ['intro', 'master'],
    query: '대관령양떼목장',
    tips: ['건초주기 체험 포함', '초원 길이 경사져서 운동화 추천'],
    program: ['서울 출발, 대관령 양떼목장 도착', `가이드 ${MASCOT_NAME}와 인사 (친척 소개 포함)`, '울타리 따라 초원 산책로 한 바퀴', '양에게 건초 주기 체험', '자유 시간 · 초원 인증샷'],
    expect: '알프스 초원에서 요들송 들으며 양 떼와 산책',
    reality: '대관령 초원에서 바람 소리 들으며 양 떼와 산책. 요들송은 가이드가 부릅니다 (거절 가능)',
    guideSays: '여기 양들은 전부 제 친척입니다. 스위스 억양은 못 알아들으니 질문은 한국어로 해주세요.',
    bubble: '제 친척들 보러 가요!',
  },
  {
    id: 'fondue',
    time: 'DAY1 점심',
    name: 'Not Fondue',
    category: 'Food',
    blurb: '알프스 정식\n퐁듀인 줄 알았던 분들 죄송합니다\n곤드레밥이 더 맛있음',
    real: '곤드레밥',
    where: '평창 일대 식당',
    desc: `스위스 퐁듀 품절로 곤드레밥으로 대체되었습니다. ${MASCOT_NAME}가 직접 고른 맛집으로 모십니다.`,
    guide: MASCOT_NAME,
    weather: 'Sunniest',
    weatherIcon: 'sun',
    photo: 'gondre',
    pinColor: '#7cb342',
    map: { x: 58, y: 62 },
    courses: ['intro', 'master'],
    query: '평창 곤드레밥',
    tips: ['패키지 식사 포함', '양념장 듬뿍이 정석'],
    program: ['식당 도착 · 퐁듀 품절 공식 사과', '곤드레밥 + 양념장 제공', '가이드의 비비는 법 시범', '식사 후 발왕산으로 이동'],
    expect: '치즈 냄비에 빵을 콕 찍어 먹는 알프스 정식',
    reality: '곤드레 나물밥에 양념장을 슥슥 비벼 먹는 평창 정식. 찍는 대신 비빕니다',
    guideSays: '퐁듀 기대하셨던 분들 죄송합니다. 근데 한 숟갈 드시면 그 사과 취소하겠습니다.',
    bubble: '퐁듀는 품절이에요',
  },
  {
    id: 'balwang',
    time: 'DAY1 오후',
    name: 'Not Jungfrau',
    category: 'Nature',
    blurb: '융프라우 산악열차 대신\n발왕산 케이블카\n(국내 최장 7.4km)',
    real: '발왕산 관광케이블카 · 스카이워크',
    where: '대관령면',
    desc: '융프라우 산악열차를 예약하려 했으나 평창에 없어서 발왕산 케이블카로 대체했습니다. 7.4km 케이블카를 타고 해발 1,458m 정상까지 올라가 스카이워크에서 대관령 일대를 내려다봐요.',
    guide: MASCOT_NAME,
    weather: 'Above Clouds',
    weatherIcon: 'cloud',
    photo: 'balwangsan',
    pinColor: '#5c6bc0',
    map: { x: 66, y: 58 },
    courses: ['intro', 'master'],
    query: '발왕산관광케이블카',
    tips: ['매월 둘째·넷째 월요일 정기휴장 (시즌에 따라 휴장 없이 운영하기도 함)', '강풍·낙뢰가 있으면 운행이 멈출 수 있음', '정상은 한여름에도 쌀쌀하니 겉옷 챙기기'],
    program: ['케이블카 탑승장 도착', '7.4km 케이블카 타고 정상으로', '해발 1,458m 정상 · 스카이워크 산책', '대관령 일대 내려다보며 인증샷', '하산 후 올림픽기념관으로 이동'],
    expect: '융프라우 산악열차 타고 알프스 정상까지',
    reality: '7.4km 케이블카 타고 해발 1,458m 정상까지. 레일은 없지만 줄은 있습니다',
    guideSays: '케이블카 안에서 "여기 스위스 아니냐"는 질문은 받지 않습니다. 대답은 늘 "평창입니다"예요.',
    bubble: '정상까지 7.4km 출발!',
  },
  {
    id: 'skijump',
    time: 'DAY1 오후',
    name: 'Olympic Legacy',
    category: 'Sports',
    blurb: '진짜 스위스엔 없는 것\n동계올림픽 개최지 견학',
    real: '평창올림픽기념관 · 알펜시아 스키점프대',
    where: '대관령면',
    desc: 'VR로 즐기는 여름 동계스포츠. 여름엔 축구장이 되는 스키점프대 앞에서 인증샷을 남겨요.',
    guide: MASCOT_NAME,
    weather: 'Clear',
    weatherIcon: 'sun',
    photo: 'skijump',
    pinColor: '#ec407a',
    map: { x: 72, y: 48 },
    courses: ['intro', 'master'],
    query: '알펜시아 스키점프센터',
    tips: ['선수 훈련·경기 일정은 방문 전 확인', '발왕산 케이블카와 같은 날 진행'],
    program: ['발왕산 케이블카 하산 후 이동', '평창올림픽기념관 관람', 'VR로 동계스포츠 체험 (여름에)', '알펜시아 스키점프대 앞 포토타임'],
    expect: '스위스 알프스의 고급 스키 리조트',
    reality: '2018 동계올림픽이 실제로 열린 경기장. 이건 스위스도 못 따라 합니다',
    guideSays: '여름엔 점프대 아래가 잔디밭이에요. 사진은 마음껏, 점프는 금지입니다.',
    bubble: '여기서 올림픽 했어요!',
  },
  {
    id: 'stars',
    time: 'DAY1 저녁',
    name: 'Swiss Night Sky',
    category: 'Healing',
    blurb: '알프스 별밤 무료 제공\n(흐리면 환불 불가)',
    real: '평창 스위스마을 펜션 · 별 보기',
    where: '대관령면',
    desc: '바비큐로 배를 채우고 도시에선 못 보는 대관령 밤하늘을 봅니다. 한여름에도 밤엔 쌀쌀하니 겉옷 필수!',
    guide: MASCOT_NAME,
    weather: 'Starry',
    weatherIcon: 'moon',
    photo: 'sheep2',
    pinColor: '#ab47bc',
    map: { x: 62, y: 18 },
    courses: ['intro', 'master'],
    query: '평창스위스마을',
    tips: ['흐린 날은 별이 안 보일 수 있음 (환불 불가)', '대관령 7~8월 평균 최저 16~17℃'],
    program: ['평창 스위스마을 펜션 체크인', '바비큐 저녁', '마당 불 끄고 별 보기', '추우신 분은 방에서 별 상상하기'],
    expect: '알프스 산장 창밖으로 쏟아지는 은하수',
    reality: '대관령 펜션 마당에서 보는 별. 도시보다 확실히 많습니다 (날씨 협조 시)',
    guideSays: '구름 끼는 건 제 탓이 아닙니다. 대신 별 안 보이는 날엔 별자리 얘기를 두 배로 해드려요.',
    bubble: '오늘 밤 별 무료 제공!',
  },
  {
    id: 'seonja',
    time: 'DAY2 오전',
    name: 'Alps Trekking (Lite)',
    category: 'Healing',
    blurb: '알프스 트레킹 맛보기\n(입구 숲길만, 진짜 짧음)',
    real: '선자령',
    where: '대관령면',
    desc: '선자령 전체 코스는 4~5시간이라 정복 코스에서는 입구 숲길만 가볍게 걷습니다. 능선 위로 풍력발전기가 줄지어 선 대관령 바람길이에요.',
    guide: MASCOT_NAME,
    weather: 'Windy',
    weatherIcon: 'wind',
    photo: 'seonjaryeong',
    photoNote: '사진: 대관령 능선 풍력발전기 (선자령 일대)',
    pinColor: '#26a69a',
    map: { x: 92, y: 34 },
    courses: ['master'],
    query: '선자령',
    tips: ['정복 코스 전용', '전체 코스는 4~5시간이라 입구 숲길만 산책', '바람이 세니 모자 끈 필수'],
    program: ['들머리 도착 · 가볍게 몸 풀기', '숲길 따라 산책', '능선 너머 풍력발전기 감상', '삼양라운드힐로 이동'],
    expect: '알프스 트레킹 코스 완주',
    reality: '선자령 입구 숲길 산책. 완주는 다음 기회에 (전체 4~5시간)',
    guideSays: '정상까지 가고 싶은 분은 혼자 가셔야 합니다. 버스는 안 기다려줘요. 저 성격 급한 거 아시죠?',
    bubble: '여기까지만 걸을게요!',
  },
  {
    id: 'samyang',
    time: 'DAY2 오전',
    name: 'Windmill Hill',
    category: 'Snapshot',
    blurb: '스위스 풍차 언덕\n(풍력발전기임)\n막 찍어도 인생샷★',
    real: '삼양라운드힐',
    where: '대관령면',
    desc: '네덜란드 풍차 아니냐고요? 풍력발전기입니다. 능선을 따라 돌아가는 발전기와 양몰이 공연을 봐요.',
    guide: MASCOT_NAME,
    weather: 'Windy',
    weatherIcon: 'wind',
    photo: 'samyangranch',
    pinColor: '#90a4ae',
    map: { x: 86, y: 22 },
    courses: ['intro', 'master'],
    query: '삼양라운드힐',
    tips: ['바람이 세서 모자는 꽉 잡기', '정복 코스는 선자령 산책 후 방문'],
    program: ['삼양라운드힐 도착 · 능선 위로 이동', '풍력발전기 능선 산책', '양몰이 공연 관람', '내려오며 목장 인증샷'],
    expect: '네덜란드 풍차가 도는 꽃밭 언덕',
    reality: '풍력발전기가 도는 대관령 능선. 돌아가는 건 똑같고, 밀가루 대신 전기를 만듭니다',
    guideSays: '모자 쓰고 오시면 그 모자는 강원도에 기부하시게 됩니다. 꽉 잡으세요.',
    bubble: '모자 꽉 잡으세요!',
  },
  {
    id: 'cheese',
    time: 'DAY2',
    name: 'Swiss Cheese Lab',
    category: 'Activity',
    blurb: '스위스 치즈 공방 체험\n(우유는 대관령산)',
    real: '바람마을 치즈체험장',
    where: '대관령면',
    desc: '스위스 치즈 공방에 온 기분으로, 대관령 목장 우유를 이용한 치즈 만들기 체험을 해요. 구멍 숭숭 에멘탈은 아니지만 내 손으로 만든 치즈입니다.',
    guide: MASCOT_NAME,
    weather: 'Mild',
    weatherIcon: 'cloud',
    photo: 'daegwallyeong-cows',
    photoNote: '사진: 대관령 목장 젖소 (치즈 재료 제공자)',
    pinColor: '#ffb300',
    map: { x: 76, y: 30 },
    courses: ['intro', 'master'],
    query: '바람마을 치즈체험장',
    tips: ['입문·정복 코스 모두 포함 (입문은 오전, 정복은 오후)', '체험 내용·시간은 체험장 사정에 따라 달라질 수 있음'],
    program: ['치즈체험장 도착 · 손 씻기', '대관령 우유로 치즈 만들기', '완성된 치즈 맛보기', '고랭지배추 농원으로 이동'],
    expect: '알프스 산장에서 에멘탈 치즈 만들기',
    reality: '대관령 체험장에서 대관령 우유로 치즈 만들기. 구멍은 없지만 정은 있습니다',
    guideSays: '치즈 늘어나는 거 보고 퐁듀 생각나도 참아주세요. 퐁듀는 아직 품절입니다.',
    bubble: '퐁듀는 여전히 품절!',
  },
  {
    id: 'cabbage',
    time: 'DAY2 오후',
    name: 'Alpine Cabbage Farm',
    category: 'Activity',
    blurb: '알프스 양배추 농장 체험\n(고랭지배추임)',
    real: '대관령 수레마을 (고랭지배추)',
    where: '대관령면',
    desc: '서늘한 대관령에서 자라는 고랭지배추를 체험하고 배추 모양 만두를 빚어요. 양배추 아니냐고요? 배추입니다.',
    guide: MASCOT_NAME,
    weather: 'Cool',
    weatherIcon: 'cloud',
    photo: 'daegwallyeong-hills',
    photoNote: '사진: 대관령 고원 풍경 (참고용)',
    pinColor: '#8bc34a',
    map: { x: 70, y: 36 },
    courses: ['intro', 'master'],
    query: '고랭지만두체험휴양마을',
    tips: ['입문·정복 코스 모두 포함', '배추모양 만두 빚기 체험 포함', '입문 코스는 체험 후 서울로 출발'],
    program: ['수레마을 도착', '고랭지배추 이야기 듣기', '배추모양 만두 빚기', '입문 코스는 서울로 · 정복 코스는 슬라이딩파크로'],
    expect: '알프스 산비탈의 양배추 농장',
    reality: '대관령 고랭지배추. 양배추보다 김치에 진심입니다',
    guideSays: '만두가 배추 모양으로 안 나와도 괜찮아요. 제 첫 만두는 양 모양으로 나왔습니다.',
    bubble: '만두는 배추 모양으로!',
  },
  {
    id: 'sliding',
    time: 'DAY2 오후',
    name: 'Not Bobsleigh',
    category: 'Activity',
    blurb: '봅슬레이 국가대표 체험\n(튜브썰매임)',
    real: '알펜시아 슬라이딩파크',
    where: '대관령면',
    desc: '올림픽 썰매 경기장 옆에서 봅슬레이 대신 튜브썰매를 탑니다. 기분만은 국가대표.',
    guide: MASCOT_NAME,
    weather: 'Breezy',
    weatherIcon: 'cloud',
    photo: 'alpensia',
    pinColor: '#29b6f6',
    map: { x: 40, y: 52 },
    courses: ['master'],
    query: '알펜시아 슬라이딩센터',
    tips: ['정복 코스 전용', '튜브썰매 이용료 패키지 포함'],
    program: ['알펜시아 슬라이딩센터 도착', '올림픽 썰매 트랙 구경', '안전 교육', '튜브썰매 탑승 · 국가대표 포즈로 기념사진'],
    expect: '스위스 생모리츠의 봅슬레이 트랙을 질주',
    reality: '2018 올림픽 썰매 경기장 옆에서 튜브썰매. 속도는 덜하지만 비명 소리는 비슷합니다',
    guideSays: '국가대표 "체험"이라고 했지 국가대표가 된다고는 안 했습니다. 그래도 표정은 국가대표로 부탁드려요.',
    bubble: '국가대표 체험 출발!',
  },
  {
    id: 'yukbaek',
    time: 'DAY3 오전',
    name: 'Sky Meadow',
    category: 'Nature',
    blurb: '알프스 하늘 초원\n해발 1,256m\n(고랭지 채소밭임)',
    real: '육백마지기',
    where: '미탄면',
    desc: '해발 1,256m, 국내 최초 고랭지 채소단지. 풍력발전기가 선 초원 위로 하늘이 가까워요. 6월~7월 초 출발이면 샤스타데이지 꽃밭도 함께 봐요.',
    guide: MASCOT_NAME,
    weather: 'Sky High',
    weatherIcon: 'sun',
    photo: 'daegwallyeong-wind',
    photoNote: '사진: 평창 고원 풍력발전기 풍경 (참고용)',
    pinColor: '#ef5350',
    map: { x: 30, y: 82 },
    courses: ['master'],
    query: '육백마지기',
    tips: ['정복 코스 전용', '진입로 공사로 간헐적 통제될 수 있음', '6월~7월 초 출발이면 샤스타데이지 시즌'],
    program: ['펜션 체크아웃', '육백마지기 도착 · 초원 산책', '풍력발전기 앞 인증샷', '봉평으로 이동해 메밀 점심'],
    expect: '알프스 꼭대기 하늘 목장',
    reality: '해발 1,256m 고랭지 채소단지. 하늘이랑 가까운 건 진짜입니다',
    guideSays: '여기서 소리치면 메아리 대신 바람이 대답해요. 모자는 이번에도 꽉 잡으세요.',
    bubble: '하늘이랑 제일 가까운 곳!',
  },
  {
    id: 'bongpyeong',
    time: 'DAY3 오후',
    name: 'Buckwheat Plain',
    category: 'Culture',
    blurb: '알프스 메밀 평원\n「메밀꽃 필 무렵」 그 동네\n9월이 절정',
    real: '봉평 이효석문화마을',
    where: '봉평면',
    desc: '『메밀꽃 필 무렵』 배경지. 메밀은 스위스 곡물이냐고요? 아닙니다. 막국수·전병까지 먹고 서울로 귀국(?)합니다.',
    guide: MASCOT_NAME,
    weather: 'Blooming',
    weatherIcon: 'cloud',
    photo: 'buckwheat',
    pinColor: '#ff7043',
    map: { x: 16, y: 36 },
    courses: ['master'],
    query: '이효석문화마을',
    tips: ['정복 코스 전용', '8월 말~9월 초 출발이면 효석문화제 추가'],
    program: ['봉평 이효석문화마을 도착', '「메밀꽃 필 무렵」 배경 따라 마을 산책', '메밀 막국수 · 전병으로 마지막 식사', '서울로 귀국(?)'],
    expect: '알프스 들판을 하얗게 덮은 에델바이스',
    reality: '봉평 들판을 하얗게 덮은 메밀꽃. "소금을 뿌린 듯" 하다는 그 문장, 진짜입니다',
    guideSays: '국어 시간에 배운 그 소설 배경입니다. 걱정 마세요, 시험은 안 봅니다.',
    bubble: '소금 뿌린 듯한 메밀꽃!',
  },
];

export const GUIDES_INTRO = {
  // 키키는 멤버가 가이드. 우리는 팀원 + 마스코트가 가이드
  mascots: [
    {
      id: 'dwaegwalyang',
      name: MASCOT_NAME,
      role: '메인 가이드 · 스위스산(이라고 주장)',
      desc: '대관령 출신. 성격이 급해서 일정 늦으면 버스 안 기다려줌.',
    },
  ],
};

// 가상 협찬사 (전부 패러디 · 실존 기업/인물과 무관). 키키처럼 흐르는 로고 띠
// logo = components/PartnerLogos.tsx 의 로고 이름
export const PARTNERS = [
  { name: '양윙칩', logo: 'yangwingchip' },
  { name: 'MC 메에에', logo: 'mcmeee' },
  { name: '양털은행', logo: 'woolbank' },
  { name: '대관양 시계', logo: 'watch' },
  { name: '에어 평창', logo: 'air' },
  { name: '융프라양 산악열차', logo: 'bahn' },
  { name: '맥가이양 숟가락', logo: 'spoon' },
  { name: '곤드레 퐁듀', logo: 'fondue' },
];

export const PARTNERS_NOTE = '※ 상기 협찬사는 전부 가상이며 실존 기업·인물과 무관합니다. 양은 실존합니다.';

export const INFO = {
  howTo: {
    title: '평스위스',
    accent: '가는 법',
    sub: '패키지는 서울에서 전용 버스로 모십니다. 따로 오실 분은 아래로 → "버스가 있는데 검색하면 안 나와요" (현지인 인터뷰) 그래서 여기 다 적어둠',
    rows: [
      {
        kind: 'KTX',
        title: 'KTX-이음 강릉선',
        route: '청량리역 → 평창역',
        time: '약 1시간 10~22분',
        fare: '18,000원',
        extra: '청량리 출발 평일 14회 · 주말 15회 (05:27 첫차 ~ 21:52 막차) · 진부(오대산)역도 정차',
        // 네이버 기차 조회·예매: 청량리역 → 평창역이 선택된 채로 시간표가 바로 뜸 (2026-11-30 확인)
        href: 'https://pt.map.naver.com/end-train/bridges/schedule-board/web/home?dsId=3300251&asId=3300343&showResult=true',
        cta: '청량리 → 평창 바로 예매',
        ctaNote: '열면 시간표가 바로 나와요 (네이버 기차 예매)',
      },
      {
        kind: 'BUS',
        title: '시외버스 (우등)',
        route: '동서울터미널 → 장평터미널',
        time: '약 1시간 50분',
        fare: '17,800원 (우등)',
        extra: '하루 8회, 전부 우등 (06:40 첫차 ~ 20:20 막차) · 봉평과 가까움',
        // 티머니는 외부에서 출발·도착을 미리 넣을 수 없음 (보안 토큰 필요) → 선택 안내만
        href: 'https://txbus.t-money.co.kr',
        cta: '시외버스 예매',
        ctaNote: '출발 "동서울" · 도착 "장평" 선택',
      },
    ],
    caution: '※ 2026년 11월 30일 시간표·요금 조회 기준 (코레일·티머니). 출발 전 예매 사이트에서 꼭 다시 확인하세요.',
  },
  compare: {
    title: '왜',
    accent: '평스위스?',
    sub: '진짜 스위스 vs 쿠팡산 스위스. 정직하게 비교해 드립니다.',
    rows: [
      { item: '가는 법', swiss: '비행기 10시간 넘게', pc: '서울에서 버스 한 번 (KTX면 약 1시간 15분)' },
      { item: '여행 경비', swiss: '항공권 생각만 해도 더워짐', pc: '1박2일 99,000원 (버스·숙박·식사 포함)' },
      { item: '한여름 밤', swiss: '시원함', pc: '대관령 7~8월 평균 최저 16~17℃' },
      { item: '양', swiss: '스위스 양', pc: '대관령 양 (구분 불가)' },
      { item: '동계 스포츠', swiss: '가능', pc: '2018 동계올림픽 개최지' },
      { item: '시차 적응', swiss: '필요', pc: '없음' },
    ],
  },
};

// 후기 규칙: 사람 후기 = 실제 인터뷰 발췌만 (kind: 'interview'). 지어낸 사람 후기 금지.
// 웃긴 후기는 누가 봐도 사람이 아닌 리뷰어(동물·사물·마스코트)만, kind: 'fiction' 으로 표시됨
export type Review = { text: string; who: string; initial: string; stars: number; kind: 'interview' | 'fiction' | 'mascot'; avatar?: string; color?: string };
export const REVIEWS: { avg: string; count: string; source: string; items: Review[] } = {
  avg: '4.6',
  count: '(사람 응답자 1명은 5.0 · 나머지는 사람 아님)',
  source: '사람 후기는 평창 거주 경험자 실제 인터뷰 발췌. "가상 후기"는 사람이 아닌 분들이 쓴 설정입니다',
  items: [
    { text: '스위스 갔었는데, 진짜 평창이랑 똑같아요', who: '평창 거주 경험 20대', initial: '평', stars: 5, kind: 'interview' },
    // 화난 평치양 (첫 화면에 보이게 앞쪽에)
    { text: '평스 투어에 환불이 어딨어? 여름 시원하잖아. 좋다며?', who: MASCOT_NAME, initial: '양', stars: 5, kind: 'mascot', avatar: '/characters/pyeongchiyang-angry-cut.png' },
    { text: '사람들이 자꾸 저보고 알프스 양이래요. 저 대관령 토박이인데요. 건초는 맛있었음', who: '대관령 양떼목장 양 3호', initial: '양', stars: 5, kind: 'fiction', color: '#8a9a5b' },
    { text: '여름에 30도 넘는 경우가 거의 없어요', who: '평창 거주 경험 20대', initial: '평', stars: 5, kind: 'interview' },
    { text: '주인이 평창 다녀온 뒤로 저를 안 틀어요. 여름 내내 창고에 있음. 별 하나 드립니다', who: '선풍기 (서울 거주)', initial: '풍', stars: 1, kind: 'fiction', color: '#5b8fb9' },
    { text: '한여름인데 밤엔 추워서 겉옷 입을 정도', who: '평창 거주 경험 20대', initial: '평', stars: 5, kind: 'interview' },
    { text: '우리 동네랑 너무 똑같아서 기분이 좀 나쁨. 근데 비행기 안 타도 된다는 건 인정', who: '스위스 소 (취리히 근교)', initial: '소', stars: 3, kind: 'fiction', color: '#b5835a' },
    { text: '7.4km 올라가는 내내 다들 "여기 스위스 아니냐"고 함. 아닙니다. 저 국산입니다', who: '발왕산 케이블카', initial: '케', stars: 5, kind: 'fiction', color: '#c8102e' },
    { text: '유럽 감성 느끼고 싶은데 돈이 부족하다? 평창 오세요', who: '평창 거주 경험 20대', initial: '평', stars: 5, kind: 'interview' },
    { text: '치즈 퐁듀 자리에 제가 나왔는데 아무도 항의 안 함. 오히려 한 그릇 더 시킴', who: '곤드레밥', initial: '곤', stars: 5, kind: 'fiction', color: '#6b8e23' },
    { text: '유명해지기 전에 지금 저점 매수하세요', who: '평창 거주 경험 20대', initial: '평', stars: 5, kind: 'interview' },
    { text: '여권 챙겼는데 한 번도 안 꺼냄. 서운해서 별 넷', who: '여권 (미사용)', initial: '여', stars: 4, kind: 'fiction', color: '#1d3b6e' },
  ],
};

// ─────────────────────────────────────────────
// 투어 코스 (피그마 node 19:197 / 20:166 / 20:422) — FIGMA_HANDOFF.md 원문 그대로
// ─────────────────────────────────────────────
export type CourseId = 'intro' | 'master';
export type Slot = '오전' | '점심' | '오후' | '저녁';
export type ScheduleItem = { slot: Slot; title: string; desc?: string; photo?: string };
export type CourseDay = { day: string; note?: string; items: ScheduleItem[] };

export type Course = {
  id: CourseId;
  path: string;
  short: string; // 셀렉트·티켓 표기
  promo: string;
  title: string;
  subtitle: string;
  photo: string;
  priceOrig: string;
  price: string;
  discount: string;
  tags: string[];
  origin: string;
  period: string;
  places: string;
  stay: string;
  meals: string;
  leader: string;
  pax: string;
  route: string[];
  included: string[];
  excluded: string[];
  notices: string[];
  days: CourseDay[];
};

const INTRO_DAY1: ScheduleItem[] = [
  { slot: '오전', title: '서울 출발 → 대관령 양떼목장', desc: '한국의 알프스, 아니 평창의 스위스 초원 산책 / 양떼 건초주기 체험', photo: 'sheep3' },
  { slot: '점심', title: '곤드레밥', desc: '스위스 퐁듀 품절로 대체', photo: 'gondre' },
  { slot: '오후', title: '발왕산 케이블카 + 스카이워크', desc: '국내 최장 7.4km 케이블카로 해발 1,458m 정상까지 / 융프라우 산악열차 대신 탑승' },
  { slot: '오후', title: '평창올림픽기념관 → 알펜시아 스키점프대', desc: 'VR로 즐기는 여름 동계스포츠 / 여름엔 축구장이 되는 스키점프대 포토타임', photo: 'skijump' },
  { slot: '저녁', title: '스위스마을 펜션 체크인 → 바비큐 → 별 보기', desc: '도시에선 못 보는 대관령 밤하늘 무료 제공', photo: 'sheep2' },
];

const COMMON_EXCLUDED = ['여권(필요 없음)', '스위스 프랑', '개인경비', '여행자보험'];

export const COURSES: Course[] = [
  {
    id: 'intro',
    path: '/tour/intro',
    short: '입문 코스 (1박2일)',
    promo: '[쿠팡산특가]',
    title: '[평스투어 입문 코스] 양떼목장+발왕산+별보기 (1박2일)',
    subtitle: '양떼목장+발왕산+별보기',
    photo: 'sheep2',
    priceOrig: '199,000원',
    price: '99,000원',
    discount: '스위스 대비 98% 할인',
    tags: ['여름 출발', '1박2일', '서울출발', '버스여행'],
    origin: '서울',
    period: '1박 2일',
    places: '대관령 양떼목장, 발왕산 케이블카, 평창올림픽기념관, 알펜시아 스키점프대, 삼양라운드힐, 치즈체험장, 고랭지배추 농원',
    stay: '평창 스위스마을 펜션 (진짜 스위스 아님)',
    meals: '3식 포함 (곤드레밥 / 펜션 바비큐 / 황태구이 정식)',
    leader: `있음 (마스코트 ${MASCOT_NAME})`,
    pax: '최소 출발인원 2명 / 총인원 40명',
    route: ['서울', '양떼목장', '발왕산', '올림픽기념관', '스키점프대', '펜션(1박, 별 보기)', '삼양라운드힐', '치즈체험', '배추농원', '서울'],
    included: ['왕복 버스', '숙박 1박', '식사 3회', '발왕산 케이블카', '치즈체험', '배추농원 체험', '별 (무료)'],
    excluded: COMMON_EXCLUDED,
    notices: [
      '본 상품은 스위스가 아닌 평창에서 진행됩니다.',
      '매월 둘째·넷째 월요일은 발왕산 케이블카 정기휴장이라 출발이 어렵습니다. (시즌에 따라 휴장 없이 운영하기도 함)',
      '한여름에도 대관령 밤은 쌀쌀합니다. 겉옷 필수!',
      '흐린 날에는 별이 안 보일 수 있습니다. (환불 불가)',
      '현지 날씨 및 사정에 따라 일정이 변경될 수 있습니다.',
    ],
    days: [
      { day: '1일차', items: INTRO_DAY1 },
      {
        day: '2일차',
        items: [
          { slot: '오전', title: '삼양라운드힐', desc: '풍력발전기 능선 + 양몰이 공연', photo: 'samyangranch' },
          { slot: '오전', title: '치즈 만들기 체험', desc: '스위스 치즈 공방 체험 (대관령 우유 사용)' },
          { slot: '점심', title: '황태구이 정식' },
          { slot: '오후', title: '고랭지배추 농원', desc: '알프스 양배추 농장 체험, 배추모양 만두 빚기' },
          { slot: '오후', title: '서울 도착' },
        ],
      },
    ],
  },
  {
    id: 'master',
    path: '/tour/master',
    short: '정복 코스 (2박3일)',
    promo: '[쿠팡산특가]',
    title: '[평스투어 정복 코스] 발왕산+육백마지기+봉평 (2박3일)',
    subtitle: '발왕산+육백마지기+봉평',
    photo: 'buckwheat',
    priceOrig: '349,000원',
    price: '149,000원',
    discount: '스위스 대비 97% 할인',
    tags: ['여름 출발', '2박3일', '서울출발', '버스여행'],
    origin: '서울',
    period: '2박 3일',
    places: '입문 코스 전 일정 + 선자령, 슬라이딩파크, 육백마지기, 봉평 이효석문화마을',
    stay: '평창 스위스마을 펜션 2박 (연박이라 짐 안 옮겨도 됨)',
    meals: '5식 포함 (곤드레밥 / 바비큐 / 삼양라면+한우버거 / 대관령 한우 / 봉평 메밀)',
    leader: `있음 (마스코트 ${MASCOT_NAME})`,
    pax: '최소 출발인원 2명 / 총인원 40명',
    route: ['서울', '양떼목장', '발왕산', '올림픽기념관', '스키점프대', '펜션(1박)', '선자령', '삼양라운드힐', '치즈체험', '배추농원', '슬라이딩파크', '펜션(2박)', '육백마지기', '봉평', '서울'],
    included: ['왕복 버스', '숙박 2박', '식사 5회', '발왕산 케이블카', '치즈체험', '배추농원 체험', '튜브썰매', '별 (무료)'],
    excluded: COMMON_EXCLUDED,
    notices: [
      '본 상품은 스위스가 아닌 평창에서 진행됩니다.',
      '매월 둘째·넷째 월요일은 발왕산 케이블카 정기휴장이라 출발이 어렵습니다. (시즌에 따라 휴장 없이 운영하기도 함)',
      '선자령은 전체 코스가 4~5시간이라 입구 숲길만 산책합니다.',
      '육백마지기 진입로는 공사로 간헐적 통제될 수 있습니다.',
      '한여름에도 대관령 밤은 쌀쌀합니다. 겉옷 필수!',
    ],
    days: [
      { day: '1일차', note: '입문 코스 1일차와 동일', items: INTRO_DAY1 },
      {
        day: '2일차',
        items: [
          { slot: '오전', title: '선자령 산책', desc: '알프스 트레킹 코스 맛보기, 풍력발전기 능선길' },
          { slot: '오전', title: '삼양라운드힐', desc: '풍력발전기 능선 + 양몰이 공연', photo: 'samyangranch' },
          { slot: '점심', title: '삼양라면 + 한우버거', desc: '알프스 정상에서 먹는 라면' },
          { slot: '오후', title: '치즈 만들기 체험 → 고랭지배추 농원', desc: '스위스 치즈 공방 + 알프스 양배추 농장 체험' },
          { slot: '오후', title: '알펜시아 슬라이딩파크', desc: '봅슬레이 대신 튜브썰매 국가대표 체험', photo: 'alpensia' },
          { slot: '저녁', title: '대관령 한우 → 펜션 별 보기' },
        ],
      },
      {
        day: '3일차',
        items: [
          { slot: '오전', title: '육백마지기', desc: '해발 1,256m, 국내 최초 고랭지 채소단지 / 고랭지 배추밭 + 풍력발전기 초원' },
          { slot: '점심', title: '봉평 메밀 (막국수·전병)' },
          { slot: '오후', title: '봉평 이효석문화마을', desc: '『메밀꽃 필 무렵』 배경지 / 메밀 = 스위스 곡물? (아님)', photo: 'buckwheat' },
          { slot: '오후', title: '서울 도착' },
        ],
      },
    ],
  },
];

export const courseById = (id: CourseId) => COURSES.find((c) => c.id === id)!;

/** 시즌 한정 추가 일정 (두 코스 공통) */
export const SEASON_EXTRAS = [
  { when: '6월~7월 초 출발', what: '육백마지기 샤스타데이지 + 은하수 관측', photo: 'samyangranch' },
  { when: '7월 말 출발', what: '평창대관령음악제 + 더위사냥축제(땀띠공원)', photo: 'alpensia' },
  { when: '8월 말~9월 초 출발', what: '휘닉스파크 몽블랑 메밀꽃밭 + 효석문화제', photo: 'buckwheat' },
];

/** 상단 홈쇼핑 영상 섹션 (피그마 node 18:197) */
export const HOMESHOPPING = {
  channel: '평스홈쇼핑 CH.1458',
  live: 'LIVE',
  countdownLabel: '방송 종료까지',
  urgent: '마감임박',
  priceOrig: '199,000원',
  price: '99,000원',
  caption: '[평스투어 입문 코스] 양떼목장+발왕산+별보기 1박2일',
  poster: 'sheep2',
  noVideo: '지금은 방송 시간이 아닙니다. 재방송을 기다려 주세요',
};

// ─────────────────────────────────────────────
// (직구) Duty Free 굿즈샵 (피그마 node 6:197 / 25:359 / 25:520 / 2:39)
// ⚠ 상품명·가격은 임시값. 피그마 확정본 나오면 여기만 고치면 됨
// 이미지: public/goods/<이름>.jpg 넣고 각 상품 images 에 이름 추가 (첫 장이 대표)
// ─────────────────────────────────────────────
export const GOODS_CATEGORIES = ['전체', '마스코트', '의류·잡화', '먹거리', '기념품'] as const;
export type GoodsCategory = Exclude<(typeof GOODS_CATEGORIES)[number], '전체'> | '세트';
export type GoodsBadge = 'BEST' | 'NEW' | 'MD추천' | '한정';
/** image: 그 옵션을 고르면 바뀌는 사진 (public/goods/ 파일명, 확장자 제외) */
export type GoodsOption = { name: string; values: { label: string; delta?: number; image?: string }[] };

export type Goods = {
  id: string;
  name: string;
  category: GoodsCategory;
  price: number; // 원
  badge?: GoodsBadge;
  popularity: number; // 인기순 정렬용
  soldOut?: boolean;
  options?: GoodsOption;
  summary: string; // 카드 한 줄
  description: string[]; // 상세 설명
  course?: CourseId; // 코스 고객 전용 세트
  images: string[]; // public/goods/<이름>.jpg (첫 장이 대표). 성민 시안
};

const SIZES: GoodsOption = { name: '사이즈', values: [{ label: 'S' }, { label: 'M' }, { label: 'L' }, { label: 'XL', delta: 2000 }] };

// 성민 굿즈 시안 기준 (2026-11-23). 가격은 임시값 → 확정되면 price만 수정
export const GOODS: Goods[] = [
  {
    id: 'set-intro',
    name: '[입문 코스 고객 전용] 평스 웰컴 세트',
    category: '세트',
    price: 17000,
    badge: '한정',
    popularity: 90,
    course: 'intro',
    summary: `${MASCOT_NAME} 인형 키링 + 평스 스티커팩`,
    description: ['입문 코스 탑승권 소지자만 살 수 있다고 우기는 세트입니다. (확인은 안 합니다)', `구성: ${MASCOT_NAME} 인형 키링(기본) 1 + 평스 스티커팩 1`, '따로 사는 것보다 2,000원 저렴합니다.'],
    images: ['plush-basic', 'sticker-pack'],
  },
  {
    id: 'set-master',
    name: '[정복 코스 고객 전용] 평스 정복자 세트',
    category: '세트',
    price: 64000,
    badge: '한정',
    popularity: 85,
    course: 'master',
    summary: '인형 키링 + 무드등 키링 + 창좋다 티셔츠 + 하스카프 시리얼',
    description: [
      '2박 3일을 버틴 정복자에게 드리는 풀세트입니다.',
      `구성: ${MASCOT_NAME} 인형 키링 1 + 동결건조 ${MASCOT_NAME} 무드등 키링 1 + "평창 창좋다~" 티셔츠 1 + 하스카프 동결건조칩 시리얼 1`,
      '따로 사는 것보다 7,000원 저렴합니다.',
    ],
    images: ['moodlight-keyring', 'plush-basic', 'tshirt-changjota', 'haskap-cereal'],
  },
  {
    id: 'plush',
    name: `${MASCOT_NAME} 인형 키링`,
    category: '마스코트',
    price: 15000,
    badge: 'BEST',
    popularity: 100,
    options: {
      name: '표정',
      values: [
        { label: '기본', image: 'plush-basic' },
        { label: '화남', image: 'plush-angry' },
      ],
    },
    summary: `평스투어 메인 가이드, 가방에 달고 다니는 ${MASCOT_NAME}`,
    description: [
      `평스투어 메인 가이드 ${MASCOT_NAME}를 그대로 옮긴 복슬복슬 인형 키링.`,
      '표정 2종: 기본 / 화남(일정 늦으면 나오는 표정)',
      '원산지: 대관령 (스위스 아님)',
    ],
    images: ['plush-basic', 'plush-angry'],
  },
  {
    id: 'moodlight',
    name: `동결건조 ${MASCOT_NAME} 무드등 키링`,
    category: '마스코트',
    price: 18000,
    badge: 'NEW',
    popularity: 88,
    summary: `리모컨을 누르면 유리병 속 ${MASCOT_NAME}이 파랗게 빛남`,
    description: [
      `유리병 안에 동결건조(?)된 ${MASCOT_NAME}가 들어 있는 키링.`,
      '함께 달린 리모컨의 빨간 버튼을 누르면 병이 파랗게 빛납니다.',
      '스위스를 동결건조해 옮겨온 평스투어의 컨셉을 그대로 담았습니다.',
    ],
    images: ['moodlight-keyring'],
  },
  {
    id: 'tshirt-changjota',
    name: '"평창 창좋다~" 티셔츠',
    category: '의류·잡화',
    price: 29000,
    badge: 'BEST',
    popularity: 80,
    options: SIZES,
    summary: '평창 → 창좋다. 세로로 읽어도 가로로 읽어도 평창',
    description: ['흰 티셔츠에 "평창 / 창좋다~" 문구.', '한여름에도 대관령 밤은 쌀쌀하니 위에 겉옷 필수!'],
    images: ['tshirt-changjota'],
  },
  {
    id: 'tshirt-more',
    name: '"…(더보기)" 티셔츠',
    category: '의류·잡화',
    price: 29000,
    badge: 'MD추천',
    popularity: 75,
    options: SIZES,
    summary: '사이트 부제를 통째로 입는 티셔츠. 결말은 더보기',
    description: ['평스투어 사이트의 그 긴 부제가 앞판에 그대로.', '"단 돈…(더보기)"에서 끝나서 사람들이 뒷말을 궁금해합니다.'],
    images: ['tshirt-more'],
  },
  {
    id: 'haskap-cereal',
    name: '평창 특산물 하스카프 동결건조칩 시리얼',
    category: '먹거리',
    price: 9000,
    badge: 'MD추천',
    popularity: 70,
    summary: '평창산 하스카프 동결건조칩 함유 · 300g',
    description: ['평창의 자연이 키운 하스카프를 동결건조칩으로 넣은 시리얼.', '구성: 300g', '스위스 뮤즐리 대신 평창 시리얼.'],
    images: ['haskap-cereal'],
  },
  {
    id: 'sticker',
    name: '평스 스티커팩',
    category: '기념품',
    price: 4000,
    badge: 'BEST',
    popularity: 92,
    summary: `"평창… 창좋다", 동결건조, ${MASCOT_NAME} 등 스티커 한 장`,
    description: [
      `${MASCOT_NAME}, 평스투어 로고, "평창… 창좋다", "동결건조", "시원해!" 등이 들어간 스티커 시트.`,
      '캐리어에 붙이면 스위스 다녀온 것처럼 보입니다.',
    ],
    images: ['sticker-pack', 'sticker-sheet'],
  },
  {
    id: 'wakppu',
    name: '평창 동결 건조 왁뿌 (12개입)',
    category: '기념품',
    price: 12000,
    badge: '한정',
    popularity: 65,
    summary: '하늘색·민트·흰색 캡슐 12개입 박스',
    description: ['평창 동결 건조 왁뿌 12개입 박스.', '하늘색·민트·흰색 캡슐이 4개씩 들어 있습니다.'],
    images: ['wakppu'],
  },
];

export const goodsById = (id: string) => GOODS.find((g) => g.id === id);

export const SHOP = {
  title: '평스',
  accent: '면세점',
  sub: '해외(같은 국내)에서 직구해온 스위스(보다 더 좋은) 굿즈.',
  setTitle: '코스 고객 전용 세트',
  shipping: [
    '배송: 실제로 배송되지 않습니다. 마음으로 보내드립니다.',
    '배송비: 0원 (스위스에서 오지 않으므로)',
    '교환·반품: 상품을 받지 않으셨으므로 교환·반품할 것도 없습니다.',
    '결제는 절대 일어나지 않습니다. 실제로 판매하지 않는 상품입니다.',
  ],
  receiptNote: '실제 결제는 일어나지 않았습니다. 돈도 빠져나가지 않았습니다.',
};

// ── 쿠팡산 스위스 = 쿠팡 같은 쇼핑몰 패러디 요소 (실제 쿠팡 로고·상표 X, 전부 양 버전) ──
export const SHOP_PARODY = {
  delivery: '양켓배송', // 로켓배송 패러디
  arrive: '내일(이론상) 도착 보장',
  arriveDetail: '지금 주문하면 양이 대관령에서 출발합니다 (걸어서)',
  member: '메에회원', // 와우회원 패러디
  memberPerks: ['양켓배송 무료', '무료 반품 (받은 게 없으니까)', '30일 무료체험 (양이 30일 따라다님)'],
  memberCta: '메에회원 가입하기',
  memberJoined: '가입 완료! 이제 양이 30일 동안 따라다닙니다',
  seller: '판매자: 평스투어 직구센터 (대관령 1호점)',
  // 정가 대신 "스위스 현지가" (스위스에서 사면 이 정도라는 설정)
  swissLabel: '스위스 현지가',
  // 카드 광고 슬롯 (상품 id)
  sponsoredId: 'haskap-cereal',
  ads: [
    { logo: 'watch', name: '대관양 시계', copy: '스위스 시계보다 정확합니다', sub: '(대관령 기준 · 양이 직접 맞춤)' },
    { logo: 'yangwingchip', name: '양윙칩', copy: '신제품 알프스맛 출시', sub: '(원재료: 대관령 감자 100%)' },
  ],
  searchPlaceholder: '찾고 싶은 스위스를 검색하세요 (평창만 나옴)',
};

// ── 면세점 상품평 (쿠팡 구매 리뷰 패러디) ──
// AGENTS.md 규칙: 지어낸 사람 후기 금지 → 리뷰어는 전부 사람이 아닌 분들 (이름은 쇼핑몰처럼 가운데 가림)
// reply = 판매자(화난 평치양) 답변
export type GoodsReview = { who: string; from: string; initial: string; color: string; stars: number; date: string; option?: string; text: string; helpful: number; reply?: string };
const R = (who: string, from: string, initial: string, color: string, stars: number, date: string, text: string, helpful: number, extra: Partial<GoodsReview> = {}): GoodsReview => ({ who, from, initial, color, stars, date, text, helpful, ...extra });

export const GOODS_REVIEWS: Record<string, GoodsReview[]> = {
  plush: [
    R('양*3호', '대관령 양떼목장', '양', '#8a9a5b', 5, '2026.07.21', '제 얼굴이랑 똑같아서 샀습니다. 근데 왜 이름이 제가 아니라 평치양이죠? 그래도 귀여워서 별 다섯.', 128, { option: '기본' }),
    R('선*기', '서울 거주', '풍', '#5b8fb9', 2, '2026.08.03', '화남 옵션 샀더니 표정이 저희 주인이랑 똑같아요. 평창 다녀온 뒤로 저를 안 틀 때 그 표정.', 87, { option: '화남', reply: '화남 옵션 정상 출고된 것 맞습니다. 환불은 없습니다. 여름 시원하잖아.' }),
    R('캐*어', '24인치', '캐', '#d17b2f', 5, '2026.08.11', '저한테 달아줬길래 공항 가는 줄 알고 설렜는데 평창 갔어요. 근데 좋았음. 바퀴가 안 뜨거웠어요.', 54, { option: '기본' }),
  ],
  moodlight: [
    R('여*권', '미사용', '여', '#1d3b6e', 4, '2026.07.30', '켜면 파랗게 빛나서 스위스 호수 같아요. 저는 이번 여행에도 안 쓰였습니다.', 73),
    R('에*컨 리모컨', '거실 거주', '리', '#7a7a7a', 1, '2026.08.14', '이거 켜놓고 주인이 "시원해 보인다"면서 저를 안 찾아요. 일자리 잃음.', 61, { reply: '평창 바람이 원래 그렇습니다. 리모컨님도 한번 오세요.' }),
  ],
  'tshirt-changjota': [
    R('스*스 소', '취리히 근교', '소', '#b5835a', 3, '2026.07.18', '"창좋다"를 세로로 읽어도 평창이라 반박을 못 하겠음. 사이즈는 소한테 작아요.', 66, { option: 'XL', reply: 'XL이 최대 사이즈입니다. 소 사이즈는 없습니다.' }),
    R('빨*줄', '베란다 건조대', '줄', '#c94f7c', 5, '2026.08.06', '이 티 널 때마다 대관령 바람 냄새 남. 제일 빨리 마름.', 40, { option: 'M' }),
  ],
  'tshirt-more': [
    R('스*롤바', '스마트폰', '스', '#4a6fa5', 4, '2026.07.25', '사람들이 티셔츠 보고 자꾸 저를 내려요. 근데 안 펼쳐짐. 티셔츠라서.', 58, { option: 'L' }),
    R('세*기', '드럼형', '세', '#3d8f8f', 5, '2026.08.09', '40분 돌리다 보니 앞판 글 다 읽었습니다. 결말은 저도 모름. 감동.', 33, { option: 'M' }),
  ],
  'haskap-cereal': [
    R('우*팩', '대관령산 1L', '우', '#2a7fc9', 5, '2026.08.01', '제가 부어지니까 비로소 완성됐어요. 스위스 뮤즐리보다 제 궁합이 낫습니다.', 47),
    R('숟*락', '스테인리스', '숟', '#8c8c8c', 4, '2026.08.12', '하스카프가 뭔지 모르고 떠먹었는데 맛있음. 아직도 뭔지 모름.', 29),
  ],
  sticker: [
    R('노*북', '뚜껑', '노', '#555555', 5, '2026.07.22', '붙이고 카페 갔더니 다들 스위스 다녀왔냐고 물어봐요. 아니라고 하기 귀찮아서 끄덕임.', 91),
    R('냉*고', '양문형', '냉', '#6aa5c9', 4, '2026.08.02', '자석이 아니라 아쉽지만 제 몸에 착 붙어요. "시원해!" 스티커는 저한테 좀 뻔한 말.', 35),
  ],
  wakppu: [
    R('얼*틀', '냉동실 거주', '얼', '#9ccfe8', 2, '2026.08.05', '동결 건조라더니 저보다 시원해 보임. 질투 나서 별 둘.', 44, { reply: '얼음틀님은 얼리는 거고 저희는 건조하는 겁니다. 경쟁 상대 아닙니다.' }),
    R('택*상자', '우체국 5호', '택', '#b08a5a', 5, '2026.08.16', '12개입이라 꽉 찼어요. 안에서 달그락 소리 나서 행복.', 22),
  ],
};
/** 세트 등 따로 없는 상품 */
export const GOODS_REVIEWS_DEFAULT: GoodsReview[] = [
  R('택*상자', '우체국 5호', '택', '#b08a5a', 5, '2026.08.10', '세트라서 제가 두 배로 무거웠습니다. 뿌듯했어요.', 31),
  R('캐*어', '24인치', '캐', '#d17b2f', 4, '2026.08.18', '세트 다 넣으니까 지퍼가 겨우 잠김. 스위스 갔으면 못 닫았을 듯.', 18, { reply: '스위스 안 가셔서 다행입니다.' }),
];

/** 사이트 만들 때 쓴 도구 (푸터 맨 아래 "이 사이트는 이렇게 만들었어요") */
export const MADE_WITH: { group: string; tools: { name: string; use: string }[] }[] = [
  {
    group: '기획 · 디자인',
    tools: [
      { name: 'Figma', use: '화면 디자인 시안 (홈쇼핑, 투어 코스, 발권 애니메이션 등)' },
    ],
  },
  {
    group: 'AI 코딩',
    tools: [
      { name: 'Claude Code', use: '디자인을 코드로 옮기고 기능 구현·수정 (Anthropic)' },
      { name: 'Antigravity', use: 'AI 코딩 에이전트로 사이트 작업 (Google)' },
    ],
  },
  {
    group: '개발',
    tools: [
      { name: 'React · TypeScript', use: '사이트 화면과 기능' },
      { name: 'Vite', use: '개발 서버 · 빌드' },
      { name: 'Tailwind CSS', use: '스타일 (색·레이아웃)' },
      { name: 'Motion', use: '발권기·말풍선 애니메이션' },
    ],
  },
  {
    group: '외부 서비스 · API',
    tools: [
      { name: 'Kakao Maps API', use: 'Map of PyeongSwiss 실제 지도와 코스 핀' },
      { name: 'YouTube', use: '홈쇼핑 패러디 영상' },
      { name: '네이버 기차 예매 · 티머니', use: '교통 정보 예매 연결, 시간표·요금 조회' },
      { name: 'Google Fonts · Lucide', use: '글꼴 · 아이콘' },
      { name: 'Wikimedia Commons', use: '평창 풍경 사진 (CC 라이선스)' },
    ],
  },
  {
    group: '배포',
    tools: [
      { name: 'GitHub', use: '코드 저장 · 팀 협업' },
      { name: 'Vercel', use: '웹사이트 배포 (GitHub에 올리면 자동 반영)' },
    ],
  },
];

export const POLAROID_QUOTE = { a: '1박', b: '하는데', c: '비행기', d: '0번' };

export const DUTY_FREE = {
  banner: '기념품 찾으세요? 해외(같은 국내)에서 직구해온 스위스(보다 더 좋은) 굿즈를 만나보세요',
  link: '평스투어 (직구) 면세점',
  cta: '쇼핑하러 가기 »',
};

export const FOOTER = {
  disclaimer:
    '평창 스위스 투어(평스투어)는 실존하지 않는 가상 여행사이며, 실제 상품을 판매하거나 예약을 받지 않습니다. 교통·관광지 정보는 실제 정보입니다.',
  team: '',
};

// ─────────────────────────────────────────────
// Map of PyeongSwiss — 실제 지도 (카카오맵)
// 좌표는 지어내지 않고, query를 카카오 장소검색에 넣어서 실제 위치를 받아옴.
// query가 빈 칸('')인 곳은 실제 업체가 정해지지 않은 곳 → 지도에 핀 없이 목록에만 "장소 확정 전"으로 표시.
// 업체가 정해지면 query에 카카오맵 검색어(예: '대관령치즈스쿨')만 넣으면 핀이 생김.
// ─────────────────────────────────────────────
/** address: 카카오 장소명 검색이 실패할 때 쓰는 실제 주소 (출처 확인된 주소만) */
export type MapSpot = { id: string; name: string; query: string; when: string; desc?: string; address?: string };
export type MapRoute = { id: CourseId | 'season'; label: string; color: string; spots: MapSpot[] };

const SPOT = {
  sheep: { id: 'sheep', name: '대관령 양떼목장', query: '대관령양떼목장', when: '1일차 오전', desc: '평창의 스위스 초원 산책 + 양떼 건초주기' },
  balwang: { id: 'balwang', name: '발왕산 케이블카 + 스카이워크', query: '발왕산관광케이블카', when: '1일차 오후', desc: '국내 최장 7.4km 케이블카, 해발 1,458m' },
  olympic: { id: 'olympic', name: '평창올림픽기념관', query: '평창올림픽기념관', when: '1일차 오후', desc: 'VR로 즐기는 여름 동계스포츠' },
  skijump: { id: 'skijump', name: '알펜시아 스키점프대', query: '알펜시아 스키점프센터', when: '1일차 오후', desc: '여름엔 축구장이 되는 스키점프대' },
  // 숙소·치즈·배추: 팀 확정 (2026-11-23). 평창 스위스마을 / 바람마을 치즈체험장 / 대관령 수레마을
  pension: { id: 'pension', name: '평창 스위스마을 (숙소)', query: '평창스위스마을', when: '1일차 저녁', desc: '양떼목장 도보 3분 독채 · 바비큐 + 별 보기' },
  samyang: { id: 'samyang', name: '삼양라운드힐', query: '삼양라운드힐', when: '2일차 오전', desc: '풍력발전기 능선 + 양몰이 공연' },
  cheese: { id: 'cheese', name: '바람마을 치즈체험장', query: '바람마을 치즈체험장', when: '2일차', desc: '대관령 목장 우유로 만드는 스위스 치즈(?)' },
  cabbage: { id: 'cabbage', name: '대관령 수레마을 (고랭지배추)', query: '고랭지만두체험휴양마을', address: '강원특별자치도 평창군 대관령면 갈골길 33-5', when: '2일차 오후', desc: '고랭지배추 체험 + 배추모양 만두 빚기' },
  seonja: { id: 'seonja', name: '선자령', query: '선자령', when: '2일차 오전', desc: '입구 숲길만 산책 (전체 코스 4~5시간)' },
  sliding: { id: 'sliding', name: '알펜시아 슬라이딩파크', query: '알펜시아 슬라이딩센터', when: '2일차 오후', desc: '봅슬레이 대신 튜브썰매' },
  yukbaek: { id: 'yukbaek', name: '육백마지기', query: '육백마지기', when: '3일차 오전', desc: '해발 1,256m 고랭지 채소단지 + 풍력발전기 초원' },
  bongpyeong: { id: 'bongpyeong', name: '봉평 이효석문화마을', query: '이효석문화마을', when: '3일차 오후', desc: '『메밀꽃 필 무렵』 배경지' },
} satisfies Record<string, MapSpot>;

export const MAP_ROUTES: MapRoute[] = [
  {
    id: 'intro',
    label: '입문 코스 (1박2일)',
    color: '#2a6db5',
    spots: [SPOT.sheep, SPOT.balwang, SPOT.olympic, SPOT.skijump, SPOT.pension, SPOT.samyang, SPOT.cheese, SPOT.cabbage],
  },
  {
    id: 'master',
    label: '정복 코스 (2박3일)',
    color: '#f58300',
    spots: [
      SPOT.sheep, SPOT.balwang, SPOT.olympic, SPOT.skijump, SPOT.pension,
      SPOT.seonja, SPOT.samyang, { ...SPOT.cheese, when: '2일차 오후' }, SPOT.cabbage, SPOT.sliding,
      { ...SPOT.yukbaek }, SPOT.bongpyeong,
    ],
  },
  {
    id: 'season',
    label: '시즌 한정',
    color: '#5fbf37',
    spots: [
      { id: 'daisy', name: '육백마지기 샤스타데이지', query: '육백마지기', when: '6월~7월 초 출발', desc: '샤스타데이지 + 은하수 관측' },
      { id: 'music', name: '평창대관령음악제', query: '알펜시아 콘서트홀', when: '7월 말 출발', desc: '알펜시아 일대에서 열림' },
      { id: 'ttamtti', name: '더위사냥축제 (땀띠공원)', query: '평창 땀띠공원', when: '7월 말 출발', desc: '평창읍 땀띠공원 일대' },
      { id: 'montblanc', name: '휘닉스파크 몽블랑 메밀꽃밭', query: '휘닉스파크', when: '8월 말~9월 초 출발', desc: '메밀꽃밭' },
      { id: 'hyoseok', name: '효석문화제', query: '이효석문화마을', when: '8월 말~9월 초 출발', desc: '봉평 일대' },
    ],
  },
];
