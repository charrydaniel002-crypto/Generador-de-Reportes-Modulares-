// format/text.js
export function renderReport({ total, avg, byCat, meta }) {
  let out = "===== REPORTE DE VENTAS =====\n";
  out += `Fecha: ${meta.fecha}\n`;
  out += `Registros procesados: ${meta.registros}\n\n`;

  out += "---- Totales ----\n";
  out += `Total general: $${total}\n`;
  out += `Promedio por registro: $${avg.toFixed(2)}\n\n`;

  out += "---- Por categoría ----\n";
  if (byCat.length === 0) {
    out += "No hay categorías para mostrar.\n";
  } else {
    byCat.forEach(c => {
      out += `• ${c.categoria}: $${c.total}\n`;
    });
  }

  return out;
}
