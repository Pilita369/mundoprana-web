/* =======================================================
   PEDIDO DE CONGELADOS — cálculo, formato y mensajes
   Todos los importes se manejan en centavos para evitar
   errores de redondeo. La seña es el 30% redondeado al
   centavo y el saldo es total - seña, así siempre suman
   exactamente el total.
======================================================= */

const PEDIDO = (() => {
  const PORCENTAJE_SENA = 30;

  const CARTAS = {
    clasica: { nombre: "Carta de congelados", precioCentavos: 12000 * 100 },
    premium: { nombre: "Congelados Premium", precioCentavos: 17000 * 100 },
  };

  const DATOS_TRANSFERENCIA = {
    moneda: "Pesos",
    banco: "Brubank",
    titular: "Rocío del Pilar Alvarado Barrera",
    alias: "mundoprana.nqn",
    cbu: "1430001713026188890019",
  };

  /* lineas: [{ carta: "clasica" | "premium", nombre, cantidad }]
     descuentoCentavos: descuentos o cupones ya validados (hoy 0). */
  function calcular(lineas, descuentoCentavos = 0) {
    const validas = lineas
      .filter(l => CARTAS[l.carta] && Number.isInteger(l.cantidad) && l.cantidad > 0)
      .map(l => ({
        ...l,
        precioCentavos: CARTAS[l.carta].precioCentavos,
        importeCentavos: l.cantidad * CARTAS[l.carta].precioCentavos,
      }));

    const grupos = Object.keys(CARTAS)
      .map(carta => {
        const items = validas.filter(l => l.carta === carta);
        return {
          carta,
          nombre: CARTAS[carta].nombre,
          precioCentavos: CARTAS[carta].precioCentavos,
          items,
          cantidad: items.reduce((a, l) => a + l.cantidad, 0),
          subtotalCentavos: items.reduce((a, l) => a + l.importeCentavos, 0),
        };
      })
      .filter(g => g.items.length > 0);

    const subtotal = grupos.reduce((a, g) => a + g.subtotalCentavos, 0);
    const descuento = Math.min(Math.max(0, Math.round(descuentoCentavos)), subtotal);
    const total = subtotal - descuento;
    const sena = Math.round((total * PORCENTAJE_SENA) / 100);
    const saldo = total - sena;

    return {
      grupos,
      cantidad: grupos.reduce((a, g) => a + g.cantidad, 0),
      subtotal,
      descuento,
      total,
      sena,
      saldo,
    };
  }

  function formatearPesos(centavos) {
    const conDecimales = centavos % 100 !== 0;
    return "$" + (centavos / 100).toLocaleString("es-AR", {
      minimumFractionDigits: conDecimales ? 2 : 0,
      maximumFractionDigits: 2,
    });
  }

  function detalleTexto(p) {
    const bloques = p.grupos.map(g => {
      const items = g.items.map(l => `- ${l.cantidad} × ${l.nombre}`).join("\n");
      return `${g.nombre} (${formatearPesos(g.precioCentavos)} c/u):\n${items}\nSubtotal: ${formatearPesos(g.subtotalCentavos)}`;
    });

    const lineas = [bloques.join("\n\n"), ""];
    if (p.descuento > 0) lineas.push(`Descuentos: -${formatearPesos(p.descuento)}`);
    lineas.push(
      `Total: ${formatearPesos(p.total)}`,
      `Seña ${PORCENTAJE_SENA}% para confirmar: ${formatearPesos(p.sena)}`,
      `Saldo restante ${100 - PORCENTAJE_SENA}%: ${formatearPesos(p.saldo)}`,
      "Envío: a coordinar (no incluido en el total)",
      "Estado: Pendiente de seña"
    );
    return lineas.join("\n");
  }

  function mensajePedido(p) {
    const t = DATOS_TRANSFERENCIA;
    return [
      "Hola, quiero realizar un pedido de congelados 🍱",
      "",
      detalleTexto(p),
      "",
      `Para confirmar voy a transferir la seña a ${t.banco} (alias ${t.alias}) y les envío el comprobante por acá.`,
      "",
      "📍 Mi ubicación/dirección (para revisar si aplica el envío sin cargo):",
      "🕒 Horario en el que puedo recibir el pedido:",
    ].join("\n");
  }

  function mensajeConsulta(p) {
    if (p.cantidad === 0) return "Hola, tengo una consulta sobre los congelados 🍱";
    return [
      "Hola, tengo una consulta sobre este pedido de congelados 🍱",
      "",
      detalleTexto(p),
      "",
      "Mi consulta:",
    ].join("\n");
  }

  return {
    PORCENTAJE_SENA,
    CARTAS,
    DATOS_TRANSFERENCIA,
    calcular,
    formatearPesos,
    mensajePedido,
    mensajeConsulta,
  };
})();

if (typeof module !== "undefined") module.exports = PEDIDO;
