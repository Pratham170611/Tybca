export const BUSINESS_DAYS = [1, 2, 3, 4, 5, 6]; // Mon-Sat, 0=Sun

export function generateSlotsForDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const day = date.getDay();
  if (!BUSINESS_DAYS.includes(day)) return [];
  const slots = [];
  for (let hour = 10; hour <= 17; hour++) {
    // 30-min slots: :00 and :30 (last ends at 18:00)
    const h = hour.toString().padStart(2, '0');
    slots.push(`${h}:00`, `${h}:30`);
  }
  return slots;
}


