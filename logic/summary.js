// logic/summary.js

// total general y promedio
export function totals(rows) {
  const total = rows.reduce((acc, r) => acc + r.monto, 0);
  const avg = rows.length > 0 ? total / rows.length : 0;

  return { total, avg };
}

// agrupamiento y ranking descendente
export function byCategory(rows) {
  const map = rows.reduce((acc, r) => {
    acc[r.categoria] = (acc[r.categoria] || 0) + r.monto;
    return acc;
  }, {});

  return Object.entries(map)
    .map(([categoria, total]) => ({ categoria, total }))
    .sort((a, b) => b.total - a.total);
}
