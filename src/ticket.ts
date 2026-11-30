export type TicketData = {
  name: string;
  from: string;
  course: string; // 예: 입문 코스 (1박2일)
  date: string;
  grade: string;
  bookingNo: string;
};

export const makeBookingNo = () => {
  const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const n = String(Math.floor(Math.random() * 1_000_000)).padStart(6, '0');
  return `PS-${n}-${L[Math.floor(Math.random() * L.length)]}${L[Math.floor(Math.random() * L.length)]}`;
};
