// "İ".toLowerCase() Türkçe dışında "i" + birleşen nokta üretir; arama ve slug bu yüzden "tr" ile yapılır.
export const lower = (value) => String(value ?? "").toLocaleLowerCase("tr");

export const matches = (query, ...fields) =>
  fields.some((field) => lower(field).includes(lower(query).trim()));

export const slugify = (value) =>
  lower(value)
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// 0 geçerli bir sıra numarasıdır ve en üste gelir; boş değer en sona gider.
export const orderOf = (item) => {
  const { order } = item;
  return order === "" || order == null || Number.isNaN(Number(order)) ? 999 : Number(order);
};

export const byOrder = (a, b) => orderOf(a) - orderOf(b);
