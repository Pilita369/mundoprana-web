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

  /* Los datos de transferencia NO están en este archivo: se piden a
     js/transferencia.json recién cuando la persona presiona
     "Continuar para confirmar pedido". Ese archivo sigue siendo
     público (cualquiera puede abrirlo), solo no se carga con la página. */
  const URL_TRANSFERENCIA = "./js/transferencia.json?v=20261105-1";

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

  /* ------------ Datos de entrega ------------ */
  const CAMPOS_ENTREGA = {
    direccion: { etiqueta: "Dirección", obligatorio: true, max: 120 },
    referencias: { etiqueta: "Piso, depto. o referencias", obligatorio: false, max: 200 },
    barrio: { etiqueta: "Barrio y localidad", obligatorio: true, max: 120 },
    horarios: { etiqueta: "Horarios para recibir", obligatorio: true, max: 300 },
  };

  // Recorta espacios y une varios renglones (p. ej. franjas horarias) con " / "
  function limpiarTexto(valor, max) {
    return String(valor || "")
      .split(/\r?\n/)
      .map(l => l.replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join(" / ")
      .slice(0, max);
  }

  function normalizarEntrega(entrega = {}) {
    const limpia = {};
    for (const [campo, def] of Object.entries(CAMPOS_ENTREGA)) limpia[campo] = limpiarTexto(entrega[campo], def.max);
    return limpia;
  }

  /* Devuelve { campo: mensaje } con los campos obligatorios que faltan,
     en el orden en que aparecen en el formulario. */
  function validarEntrega(entrega) {
    const e = normalizarEntrega(entrega);
    const errores = {};
    if (!e.direccion) errores.direccion = "Ingresá la calle y el número.";
    else if (!/\d/.test(e.direccion)) errores.direccion = "Agregá el número de la calle.";
    if (!e.barrio) errores.barrio = "Ingresá el barrio y la localidad.";
    if (!e.horarios) errores.horarios = "Indicá en qué horarios podés recibir el pedido.";
    return errores;
  }

  function entregaTexto(entrega) {
    const e = normalizarEntrega(entrega);
    const lineas = ["DATOS DE ENTREGA", `${CAMPOS_ENTREGA.direccion.etiqueta}: ${e.direccion}`];
    if (e.referencias) lineas.push(`${CAMPOS_ENTREGA.referencias.etiqueta}: ${e.referencias}`);
    lineas.push(
      `${CAMPOS_ENTREGA.barrio.etiqueta}: ${e.barrio}`,
      `${CAMPOS_ENTREGA.horarios.etiqueta}: ${e.horarios}`
    );
    return lineas.join("\n");
  }

  function mensajePedido(p, entrega) {
    return [
      "Hola, quiero realizar este pedido:",
      "",
      detalleTexto(p),
      "",
      entregaTexto(entrega),
      "",
      "Envío a coordinar.",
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
    URL_TRANSFERENCIA,
    calcular,
    formatearPesos,
    unidades,
    CAMPOS_ENTREGA,
    normalizarEntrega,
    validarEntrega,
    mensajePedido,
    mensajeConsulta,
    enlaceWhatsApp,
  };
})();

if (typeof module !== "undefined") module.exports = PEDIDO;
