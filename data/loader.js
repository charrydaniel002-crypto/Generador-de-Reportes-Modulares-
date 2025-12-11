// data/loader.js
export function normalize(entries) {
  if (!Array.isArray(entries)) {
    throw new Error("El dataset debe ser un arreglo.");
  }

  return entries.map((item, index) => {
    const { categoria, monto } = item;

    if (typeof categoria !== "string" || categoria.trim() === "") {
      throw new Error(`Registro ${index}: 'categoria' debe ser un string no vacío.`);
    }

    if (typeof monto !== "number" || isNaN(monto) || monto < 0) {
      throw new Error(`Registro ${index}: 'monto' debe ser un número >= 0.`);
    }

    return {
      categoria: categoria.trim().toLowerCase(),
      monto
    };
  });
}
