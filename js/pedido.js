/* =======================================================
   PEDIDO DE CONGELADOS — precios, cálculo y mensajes
   Única fuente de precios: lo que se muestra y lo que se
   calcula sale de CARTAS.
   Todos los importes se manejan en centavos para evitar
   errores de redondeo. La seña es el 30% redondeado al
   centavo y el saldo es total - seña, así siempre suman
   exactamente el total.
======================================================= */

const PEDIDO = (() => {
  const PORCENTAJE_SENA = 30;
  const NUMERO_WHATSAPP = "5492996060776"; // +54 9 299 606-0776

  const CARTAS = {
    clasica: { nombre: "Carta de congelados", tituloMensaje: "CARTA DE CONGELADOS", precioCentavos: 12000 * 100 },
    premium: { nombre: "Congelados Premium", tituloMensaje: "PREMIUM", precioCentavos: 17000 * 100 },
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

  function unidades(n) {
    return `${n} ${n === 1 ? "vianda" : "viandas"}`;
  }

  /* Texto plano, sin emojis ni símbolos especiales: algunos clientes
     de WhatsApp los muestran como "�" cuando llegan por enlace. */
  function detalleTexto(p) {
    const bloques = p.grupos.map(g => [
      CARTAS[g.carta].tituloMensaje,
      ...g.items.map(l => `${l.cantidad} x ${l.nombre}`),
      `Subtotal: ${formatearPesos(g.subtotalCentavos)}`,
    ].join("\n"));

    const totales = [`Cantidad total: ${unidades(p.cantidad)}`];
    if (p.descuento > 0) totales.push(`Descuentos: -${formatearPesos(p.descuento)}`);
    totales.push(
      `Total del pedido: ${formatearPesos(p.total)}`,
      `Seña para confirmar (${PORCENTAJE_SENA}%): ${formatearPesos(p.sena)}`,
      `Saldo restante (${100 - PORCENTAJE_SENA}%): ${formatearPesos(p.saldo)}`
    );

    return [...bloques, totales.join("\n")].join("\n\n");
  }

  function mensajePedido(p) {
    return [
      "Hola, quiero realizar este pedido:",
      "",
      detalleTexto(p),
      "",
      "Envío a coordinar.",
      "Mi dirección:",
      "Horario en el que puedo recibir:",
    ].join("\n");
  }

  function mensajeConsulta(p) {
    if (p.cantidad === 0) return "Hola, tengo una consulta sobre los congelados.";
    return [
      "Hola, tengo una consulta sobre este pedido:",
      "",
      detalleTexto(p),
      "",
      "Mi consulta:",
    ].join("\n");
  }

  /* encodeURIComponent codifica en UTF-8 y convierte cada salto
     de línea en %0A, así el mensaje llega con sus renglones. */
  function enlaceWhatsApp(texto) {
    return `https://api.whatsapp.com/send?phone=${NUMERO_WHATSAPP}&text=${encodeURIComponent(texto)}`;
  }

  return {
    PORCENTAJE_SENA,
    NUMERO_WHATSAPP,
    CARTAS,
    DATOS_TRANSFERENCIA,
    calcular,
    formatearPesos,
    unidades,
    mensajePedido,
    mensajeConsulta,
    enlaceWhatsApp,
  };
})();

if (typeof module !== "undefined") module.exports = PEDIDO;
