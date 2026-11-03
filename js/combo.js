

/* =======================================================
   CONGELADOS — Carta de congelados + Congelados Premium
   Precios, seña y mensajes en js/pedido.js.
   Ambas cartas comparten un mismo pedido (pedidos mixtos).
======================================================= */

const NUMERO_WHATSAPP = "5492996060776";

/* ------------ CARTA DE CONGELADOS ------------ */
const modalCong = document.getElementById("modalCong");
const abrirCong = document.getElementById("btnCong");
const cerrarCong = document.getElementById("cerrarCong");

const congImg = document.getElementById("congImg");
const congPrev = document.getElementById("congPrev");
const congNext = document.getElementById("congNext");

const tablaCongBody = document.querySelector("#tablaCongelados tbody");

const hojasCong = [
  "img/carta-congelados/1portadacongelados.webp",
  "./img/carta-congelados/1aa.png",
  "./img/carta-congelados/2ab.png",
];

let congIndex = 0;

const viandasCong = [
  {
    categoria: "Carnes",
    items: [
      "Cuadril a las Hierbas",
      "Carne Desmechada a la Criolla",
      "Guiso de Lentejas con Carne",
      "Wok de vegetales y Carne",
    ],
  },
  {
    categoria: "Pollo",
    items: [
      "Pollo a las Finas Hierbas",
      "Pollo a la Criolla",
      "Milanesa de Pollo",
      "Chop Suey de Pollo",
      "Tarta Integral de pollo Primavera",
      "Tarta Integral de Acelga y pollo",
    ],
  },
  {
    categoria: "Bondiola",
    items: [
      "Bondiola Braseada",
    ],
  },
  {
    categoria: "Vegetariano",
    items: [
      "Hamburguesas Vegetarianas",
      "Wok de vegetales",
      "Tarta Integral de Acelga",
      "Tarta Integral de Brócoli",
    ],
  },
];

/* ------------ Generar tabla con categorías ------------ */
function filaVianda(nombre, carta) {
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${nombre}</td>
    <td><input type="number" min="0" max="50" value="0" inputmode="numeric"
               data-carta="${carta}" data-vianda="${nombre}" aria-label="Cantidad de ${nombre}"></td>
  `;
  return fila;
}

function generarTablaCategorizada(tbody, categorias) {
  tbody.innerHTML = "";
  categorias.forEach(cat => {
    const filaCategoria = document.createElement("tr");
    filaCategoria.className = "modal-cong__categoria";
    filaCategoria.innerHTML = `<th colspan="2">${cat.categoria}</th>`;
    tbody.appendChild(filaCategoria);

    cat.items.forEach(nombre => tbody.appendChild(filaVianda(nombre, "clasica")));
  });
}
generarTablaCategorizada(tablaCongBody, viandasCong);

/* ------------ Abrir modal ------------ */
function abrirModalCong() {
  congIndex = 0;
  congImg.src = hojasCong[0];
  modalCongPremium?.classList.remove("activo");
  modalCong.classList.add("activo");
}
abrirCong?.addEventListener("click", abrirModalCong);

/* ------------ Cerrar modal ------------ */
cerrarCong?.addEventListener("click", () => modalCong.classList.remove("activo"));
modalCong?.addEventListener("click", e => {
  if (e.target === modalCong) modalCong.classList.remove("activo");
});

/* ------------ Flechas ------------ */
congNext?.addEventListener("click", () => {
  congIndex = (congIndex + 1) % hojasCong.length;
  congImg.src = hojasCong[congIndex];
});

congPrev?.addEventListener("click", () => {
  congIndex = (congIndex - 1 + hojasCong.length) % hojasCong.length;
  congImg.src = hojasCong[congIndex];
});

/* =======================================================
   CONGELADOS PREMIUM
======================================================= */

const modalCongPremium = document.getElementById("modalCongPremium");
const abrirCongPremium = document.getElementById("btnCongPremium");
const cerrarCongPremium = document.getElementById("cerrarCongPremium");

const tablaCongPremiumBody = document.querySelector("#tablaCongPremium tbody");

const viandasPremium = [
  "Vacío Braseado",
  "Matambre a la Pizza",
  "Pollo Relleno",
];

tablaCongPremiumBody.innerHTML = "";
viandasPremium.forEach(nombre => tablaCongPremiumBody.appendChild(filaVianda(nombre, "premium")));

function abrirModalPremium() {
  modalCong?.classList.remove("activo");
  modalCongPremium.classList.add("activo");
}
abrirCongPremium?.addEventListener("click", abrirModalPremium);

cerrarCongPremium?.addEventListener("click", () => modalCongPremium.classList.remove("activo"));
modalCongPremium?.addEventListener("click", e => {
  if (e.target === modalCongPremium) modalCongPremium.classList.remove("activo");
});

/* =======================================================
   PRECIOS PUBLICADOS — salen de las mismas constantes
   que se usan para calcular el pedido
======================================================= */
document.querySelectorAll("[data-precio-carta]").forEach(el => {
  const carta = PEDIDO.CARTAS[el.dataset.precioCarta];
  if (carta) el.textContent = `${PEDIDO.formatearPesos(carta.precioCentavos)} c/u`;
});

/* =======================================================
   PEDIDO COMPARTIDO (Carta de congelados + Premium)
======================================================= */
const panelesPedido = document.querySelectorAll("[data-pedido-panel]");
let pedidoPreparado = false;

function leerPedido() {
  const lineas = [...document.querySelectorAll("input[data-carta]")].map(inp => {
    const cantidad = Math.min(50, Math.max(0, parseInt(inp.value, 10) || 0));
    return { carta: inp.dataset.carta, nombre: inp.dataset.vianda, cantidad };
  });
  return PEDIDO.calcular(lineas);
}

function htmlResumen(p) {
  const $ = PEDIDO.formatearPesos;

  if (p.cantidad === 0) {
    return `<p class="pedido__vacio">Seleccioná tus viandas 👆 Podés combinar la Carta de congelados y Premium en un mismo pedido.</p>`;
  }

  const grupos = p.grupos.map(g => `
    <div class="pedido__grupo">
      <p class="pedido__grupo-titulo">${g.nombre} <span>${$(g.precioCentavos)} c/u</span></p>
      <ul>
        ${g.items.map(l => `<li><span>${l.cantidad} × ${l.nombre}</span><span>${$(l.importeCentavos)}</span></li>`).join("")}
      </ul>
      <p class="pedido__fila"><span>Subtotal (${g.cantidad})</span><span>${$(g.subtotalCentavos)}</span></p>
    </div>`).join("");

  const descuento = p.descuento > 0
    ? `<p class="pedido__fila"><span>Descuentos</span><span>-${$(p.descuento)}</span></p>`
    : "";

  return `
    <h4 class="pedido__titulo">Resumen de tu pedido</h4>
    ${grupos}
    ${descuento}
    <p class="pedido__fila pedido__fila--total"><span>Total final</span><span>${$(p.total)}</span></p>
    <p class="pedido__sena"><span>Seña ${PEDIDO.PORCENTAJE_SENA}% para confirmar</span><strong>${$(p.sena)}</strong></p>
    <p class="pedido__fila"><span>Saldo restante ${100 - PEDIDO.PORCENTAJE_SENA}%</span><span>${$(p.saldo)}</span></p>
    <p class="pedido__nota">🚚 Envío a coordinar: no está incluido en el total.</p>
    <p class="pedido__estado">Estado: <strong>Pendiente de seña</strong></p>`;
}

function htmlPanel(otraCarta) {
  const t = PEDIDO.DATOS_TRANSFERENCIA;
  const sumar = otraCarta === "premium"
    ? `<button type="button" class="pedido__link" data-accion="ir-premium">+ Sumar viandas Premium a este pedido</button>`
    : `<button type="button" class="pedido__link" data-accion="ir-clasica">+ Sumar viandas de la Carta de congelados</button>`;

  return `
    <div class="pedido__resumen" data-pedido-resumen aria-live="polite"></div>
    ${sumar}

    <div class="pedido__transferencia">
      <p class="pedido__texto-sena">Para confirmar tu pedido, realizá una seña del ${PEDIDO.PORCENTAJE_SENA}% por transferencia y envianos el comprobante por WhatsApp. Si tenés alguna consulta, podés escribirnos antes de transferir.</p>
      <p class="pedido__datos-titulo">Datos para transferir en ${t.moneda.toLowerCase()}</p>
      <dl class="pedido__datos">
        <dt>Banco</dt><dd>${t.banco}</dd>
        <dt>Titular</dt><dd>${t.titular}</dd>
        <dt>Alias</dt><dd>${t.alias}</dd>
        <dt>CBU</dt><dd class="pedido__cbu">${t.cbu}</dd>
      </dl>
      <div class="pedido__copiar">
        <button type="button" class="pedido__btn-copiar" data-copiar="${t.alias}" data-etiqueta="Copiar alias">Copiar alias</button>
        <button type="button" class="pedido__btn-copiar" data-copiar="${t.cbu}" data-etiqueta="Copiar CBU">Copiar CBU</button>
      </div>
    </div>

    <p class="pedido__confirmacion" data-pedido-confirmacion hidden>
      Abrimos WhatsApp con tu pedido para que lo envíes. Tu pedido queda <strong>Pendiente de seña</strong> hasta que confirmemos la recepción del pago.
    </p>

    <div class="pedido__acciones">
      <button type="button" class="btn-carta" data-accion="enviar">Enviar pedido por WhatsApp</button>
      <button type="button" class="btn-carta btn-carta--secundario" data-accion="consultar">Consultar por WhatsApp</button>
    </div>`;
}

panelesPedido.forEach(panel => {
  panel.innerHTML = htmlPanel(panel.dataset.pedidoPanel === "premium" ? "clasica" : "premium");
});

function actualizarPedido() {
  const p = leerPedido();
  const hayItems = p.cantidad > 0;

  panelesPedido.forEach(panel => {
    panel.querySelector("[data-pedido-resumen]").innerHTML = htmlResumen(p);
    panel.querySelector('[data-accion="enviar"]').disabled = !hayItems;
    panel.querySelector("[data-pedido-confirmacion]").hidden = !(pedidoPreparado && hayItems);
  });

  return p;
}

document.addEventListener("input", e => {
  if (e.target.matches("input[data-carta]")) actualizarPedido();
});

/* ------------ WhatsApp: abre el mensaje, el cliente lo envía ------------ */
function abrirWhatsApp(texto) {
  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const ventana = window.open(url, "_blank", "noopener");
  if (!ventana) location.href = url;
}

/* ------------ Copiar alias / CBU ------------ */
function copiarTexto(texto) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(texto);
  }
  return new Promise((resolve, reject) => {
    const area = document.createElement("textarea");
    area.value = texto;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    ok ? resolve() : reject();
  });
}

document.addEventListener("click", e => {
  const copiar = e.target.closest("[data-copiar]");
  if (copiar) {
    copiarTexto(copiar.dataset.copiar)
      .then(() => {
        copiar.textContent = "✓ ¡Copiado!";
        copiar.classList.add("copiado");
      })
      .catch(() => {
        copiar.textContent = "No se pudo copiar";
      })
      .finally(() => {
        setTimeout(() => {
          copiar.textContent = copiar.dataset.etiqueta;
          copiar.classList.remove("copiado");
        }, 2000);
      });
    return;
  }

  const accion = e.target.closest("[data-accion]");
  if (!accion) return;

  switch (accion.dataset.accion) {
    case "enviar": {
      const p = leerPedido();
      if (p.cantidad === 0) return;
      pedidoPreparado = true;
      actualizarPedido();
      abrirWhatsApp(PEDIDO.mensajePedido(p));
      break;
    }
    case "consultar":
      abrirWhatsApp(PEDIDO.mensajeConsulta(leerPedido()));
      break;
    case "ir-premium":
      abrirModalPremium();
      break;
    case "ir-clasica":
      abrirModalCong();
      break;
  }
});

actualizarPedido();
