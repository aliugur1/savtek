const MONTHS = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];

// Etkinlik tarihi "2027-02-18" ya da eski kayıtlardaki gibi "13 Aralık 2025" olabilir.
export function parseEventDate(value) {
  const text = String(value ?? "").trim();
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  const tr = text.toLocaleLowerCase("tr").match(/^(\d{1,2})\s+(\p{L}+)\s+(\d{4})/u);
  const month = tr ? MONTHS.indexOf(tr[2]) : -1;
  return month >= 0 ? new Date(Number(tr[3]), month, Number(tr[1])) : null;
}

export function formatEventDate(value) {
  const date = parseEventDate(value);
  if (!date) return value || "";
  return date.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

export function toDateInput(value) {
  const date = parseEventDate(value);
  if (!date) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const today = () => new Date(new Date().setHours(0, 0, 0, 0));
export const isUpcoming = (event) => (parseEventDate(event.date) ?? 0) >= today();

// Önce yaklaşanlar (en yakın başta), sonra geçmiş etkinlikler (en yeni başta).
export function sortEvents(events) {
  const time = (event) => parseEventDate(event.date)?.getTime() ?? 0;
  const upcoming = events.filter(isUpcoming).sort((a, b) => time(a) - time(b));
  const past = events.filter((event) => !isUpcoming(event)).sort((a, b) => time(b) - time(a));
  return [...upcoming, ...past];
}
