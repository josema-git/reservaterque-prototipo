// Convierte filas en texto CSV (RFC 4180): los campos con comas, comillas
// o saltos de línea van entre comillas y las comillas internas se duplican.
export function toCsv(headers, rows) {
  const escape = (value) => {
    const text = String(value ?? '');
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [headers, ...rows].map((row) => row.map(escape).join(',')).join('\r\n');
}
