

/* =======================================================
   CONGELADOS — Carta de congelados + Congelados Premium
   Precios, seña, mensajes y enlace de WhatsApp en js/pedido.js.
   Ambas cartas comparten un mismo pedido (pedidos mixtos).
======================================================= */

const MAX_UNIDADES = 50;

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

/* ------------ CONGELADOS PREMIUM ------------ */
const modalCongPremium = document.getElementById("modalCongPremium");
const abrirCongPremium = document.getElementById("btnCongPremium");
const cerrarCongPremium = document.getElementById("cerrarCongPremium");

const tablaCongPremiumBody = document.querySelector("#tablaCongPremium tbody");

const viandasPremium = [
  "Vacío Braseado",
  "Matambre a la Pizza",
  "Pollo Relleno",
];

/* =======================================================
   TABLAS — cada vianda con botones − / + y cantidad en 0
======================================================= */
function filaVianda(nombre, carta) {
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${nombre}</td>
    <td>
      <div class="cantidad">
        <button type="button" class="cantidad__btn" data-paso="-1" aria-label="Quitar una ${nombre}">−</button>
        <input type="number" min="0" max="${MAX_UNIDADES}" value="0" inputmode="numeric" autocomplete="off"
               data-carta="${carta}" data-vianda="${nombre}" aria-label="Cantidad de ${nombre}">
        <button type="button" class="cantidad__btn" data-paso="1" aria-label="Sumar una ${nombre}">+</button>
      </div>
    </td>
  `;
  return fila;
}

function generarTablaCategorizada(tbody, categorias, carta) {
  tbody.innerHTML = "";
  categorias.forEach(cat => {
    const filaCategoria = document.createElement("tr");
    filaCategoria.className = "modal-cong__categoria";
    filaCategoria.innerHTML = `<th colspan="2">${cat.categoria}</th>`;
    tbody.appendChild(filaCategoria);

    cat.items.forEach(nombre => tbody.appendChild(filaVianda(nombre, carta)));
  });
}

if (tablaCongBody) generarTablaCategorizada(tablaCongBody, viandasCong, "clasica");
if (tablaCongPremiumBody) {
  tablaCongPremiumBody.innerHTML = "";
  viandasPremium.forEach(nombre => tablaCongPremiumBody.appendChild(filaVianda(nombre, "premium")));
}

/* =======================================================
   ABRIR / CERRAR MODALES
======================================================= */
function abrirModal(modal) {
  if (!modal) return;
  [modalCong, modalCongPremium].forEach(m => m?.classList.remove("activo"));
  // Al cambiar o reabrir una carta se vuelve al paso 1; el pedido y los datos se conservan
  document.querySelectorAll("[data-pedido-panel]").forEach(panel => {
    if (panel.querySelector('[data-paso-pedido="confirmar"]')) volverAArmar(panel);
  });
  modal.classList.add("activo");
  modal.scrollTop = 0;
  document.body.classList.add("modal-abierto");
}

function cerrarModal(modal) {
  modal?.classList.remove("activo");
  if (!document.querySelector(".modal-cong.activo")) document.body.classList.remove("modal-abierto");
}

function abrirModalCong() {
  congIndex = 0;
  if (congImg) congImg.src = hojasCong[0];
  abrirModal(modalCong);
}

function abrirModalPremium() {
  abrirModal(modalCongPremium);
}

abrirCong?.addEventListener("click", abrirModalCong);
abrirCongPremium?.addEventListener("click", abrirModalPremium);

cerrarCong?.addEventListener("click", () => cerrarModal(modalCong));
cerrarCongPremium?.addEventListener("click", () => cerrarModal(modalCongPremium));

[modalCong, modalCongPremium].forEach(m => m?.addEventListener("click", e => {
  if (e.target === m) cerrarModal(m);
}));

document.addEventListener("keydown", e => {
  if (e.key === "Escape") [modalCong, modalCongPremium].forEach(cerrarModal);
});

/* ------------ Flechas del carrusel ------------ */
congNext?.addEventListener("click", () => {
  congIndex = (congIndex + 1) % hojasCong.length;
  congImg.src = hojasCong[congIndex];
});

congPrev?.addEventListener("click", () => {
  congIndex = (congIndex - 1 + hojasCong.length) % hojasCong.length;
  congImg.src = hojasCong[congIndex];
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

function cantidadValida(valor) {
  const n = parseInt(valor, 10);
  return Number.isFinite(n) ? Math.min(MAX_UNIDADES, Math.max(0, n)) : 0;
}

function leerPedido() {
  const lineas = [...document.querySelectorAll("input[data-carta]")].map(inp => ({
    carta: inp.dataset.carta,
    nombre: inp.dataset.vianda,
    cantidad: cantidadValida(inp.value),
  }));
  return PEDIDO.calcular(lineas);
}

function htmlResumen(p) {
  const $ = PEDIDO.formatearPesos;

  if (p.cantidad === 0) {
    return `<p class="pedido__vacio">Todavía no elegiste viandas. Usá los botones + para sumar. Podés combinar la Carta de congelados y Premium en un mismo pedido.</p>`;
  }

  const grupos = p.grupos.map(g => `
    <div class="pedido__grupo">
      <p class="pedido__grupo-titulo">${g.nombre} <span>${$(g.precioCentavos)} c/u</span></p>
      <ul>
        ${g.items.map(l => `<li><span>${l.cantidad} x ${l.nombre}</span><span>${$(l.importeCentavos)}</span></li>`).join("")}
      </ul>
      <p class="pedido__fila pedido__fila--subtotal"><span>Subtotal ${g.nombre} (${PEDIDO.unidades(g.cantidad)})</span><span>${$(g.subtotalCentavos)}</span></p>
    </div>`).join("");

  const descuento = p.descuento > 0
    ? `<p class="pedido__fila"><span>Descuentos</span><span>-${$(p.descuento)}</span></p>`
    : "";

  return `
    <h4 class="pedido__titulo">Resumen de tu pedido</h4>
    ${grupos}
    <p class="pedido__fila pedido__fila--cantidad"><span>Cantidad total</span><span>${PEDIDO.unidades(p.cantidad)}</span></p>
    ${descuento}
    <p class="pedido__total"><span>Total del pedido</span><strong>${$(p.total)}</strong></p>
    <p class="pedido__sena"><span>Seña para confirmar (${PEDIDO.PORCENTAJE_SENA}%)</span><strong>${$(p.sena)}</strong></p>
    <p class="pedido__fila"><span>Saldo restante (${100 - PEDIDO.PORCENTAJE_SENA}%)</span><span>${$(p.saldo)}</span></p>
    <p class="pedido__nota">🚚 Envío a coordinar: no está incluido en el total.</p>
    <p class="pedido__estado">Estado: <strong>Pendiente de seña</strong></p>`;
}

/* ------------ Datos de entrega (mismos valores en ambas cartas) ------------ */
const AYUDA_ENTREGA = {
  direccion: { tipo: "input", ejemplo: "Ej.: Av. Argentina 1234", autocompletar: "street-address" },
  referencias: { tipo: "input", ejemplo: "Ej.: Piso 2, depto. B. Portón verde", autocompletar: "off" },
  barrio: { tipo: "input", ejemplo: "Ej.: Centro Oeste, Neuquén", autocompletar: "address-level2" },
  horarios: { tipo: "textarea", ejemplo: "Ej.: Lunes a viernes de 18 a 21 h. Sábados de 10 a 13 h", autocompletar: "off" },
};

const ETIQUETAS_ENTREGA = {
  direccion: "Dirección de entrega (calle y número)",
  referencias: "Piso, departamento o referencias",
  barrio: "Barrio y localidad",
  horarios: "Horarios en los que podés recibir",
};

function htmlEntrega(carta) {
  const campos = Object.entries(PEDIDO.CAMPOS_ENTREGA).map(([campo, def]) => {
    const id = `${carta}-entrega-${campo}`;
    const ayuda = AYUDA_ENTREGA[campo];
    const atributos = `id="${id}" name="${campo}" data-entrega="${campo}" maxlength="${def.max}"
      placeholder="${ayuda.ejemplo}" autocomplete="${ayuda.autocompletar}"
      aria-describedby="${id}-error" ${def.obligatorio ? 'required aria-required="true"' : ""}`;
    const control = ayuda.tipo === "textarea"
      ? `<textarea ${atributos} rows="3"></textarea>`
      : `<input type="text" ${atributos}>`;
    return `
      <div class="campo">
        <label for="${id}">${ETIQUETAS_ENTREGA[campo]} <span class="campo__marca">${def.obligatorio ? "*" : "(opcional)"}</span></label>
        ${control}
        <p class="campo__error" id="${id}-error" data-error-entrega="${campo}" hidden></p>
      </div>`;
  }).join("");

  return `
    <fieldset class="entrega">
      <legend>Datos de entrega</legend>
      <p class="entrega__nota">El día y horario de entrega se confirman por WhatsApp. Revisamos tu dirección para confirmar si corresponde algún adicional de envío.</p>
      ${campos}
      <p class="entrega__obligatorios">* Campos obligatorios</p>
    </fieldset>`;
}

function leerEntrega(panel) {
  const entrega = {};
  panel.querySelectorAll("[data-entrega]").forEach(c => { entrega[c.dataset.entrega] = c.value; });
  return entrega;
}

function mostrarErrorEntrega(panel, campo, mensaje) {
  const control = panel.querySelector(`[data-entrega="${campo}"]`);
  const error = panel.querySelector(`[data-error-entrega="${campo}"]`);
  control.setAttribute("aria-invalid", mensaje ? "true" : "false");
  control.closest(".campo").classList.toggle("campo--error", Boolean(mensaje));
  error.textContent = mensaje || "";
  error.hidden = !mensaje;
}

/* Valida los obligatorios del panel; si falta alguno, muestra el aviso
   junto a cada campo y lleva el foco al primero. No toca el pedido. */
function validarEntregaPanel(panel) {
  const errores = PEDIDO.validarEntrega(leerEntrega(panel));
  Object.keys(PEDIDO.CAMPOS_ENTREGA).forEach(campo => mostrarErrorEntrega(panel, campo, errores[campo]));

  const primero = Object.keys(PEDIDO.CAMPOS_ENTREGA).find(campo => errores[campo]);
  if (primero) {
    const control = panel.querySelector(`[data-entrega="${primero}"]`);
    control.scrollIntoView({ behavior: "smooth", block: "center" });
    control.focus({ preventScroll: true });
    return false;
  }
  return true;
}

/* Paso 1 (armar): viandas, datos de entrega y resumen. No incluye
   datos bancarios: solo el aviso de que se piden al continuar. */
function htmlPanel(carta) {
  const sumar = carta === "clasica"
    ? `<button type="button" class="pedido__link" data-accion="ir-premium">+ Sumar viandas Premium a este pedido</button>`
    : `<button type="button" class="pedido__link" data-accion="ir-clasica">+ Sumar viandas de la Carta de congelados</button>`;

  return `
    <div class="pedido__paso" data-paso-pedido="armar">
      <div class="pedido__resumen" data-pedido-resumen aria-live="polite"></div>
      ${sumar}

      ${htmlEntrega(carta)}

      <p class="pedido__aviso-transferencia">Para confirmar tu pedido solicitamos una seña del ${PEDIDO.PORCENTAJE_SENA}%. Al continuar te mostraremos los datos para transferir.</p>
      <p class="pedido__aviso-vacio" data-pedido-aviso hidden>Elegí al menos una vianda para continuar.</p>

      <div class="pedido__acciones">
        <button type="button" class="btn-carta" data-accion="continuar">Continuar para confirmar pedido</button>
        <button type="button" class="btn-carta btn-carta--secundario" data-accion="consultar">Consultar por WhatsApp</button>
      </div>
      <button type="button" class="pedido__link pedido__link--vaciar" data-accion="vaciar">Vaciar pedido</button>
    </div>

    <div class="pedido__paso pedido__confirmar" data-paso-pedido="confirmar" hidden></div>`;
}

/* Paso 2 (confirmar): se arma recién al presionar "Continuar". Hasta ese
   momento los datos bancarios no están en la página ni se descargaron. */
function htmlTransferencia(t) {
  if (!t) {
    return `
      <div class="pedido__transferencia">
        <p class="pedido__texto-sena">No pudimos cargar los datos para transferir. Enviá el pedido por WhatsApp y te los pasamos por ese medio.</p>
      </div>`;
  }
  return `
    <div class="pedido__transferencia">
      <p class="pedido__texto-sena">Transferí la seña y envianos el pedido por WhatsApp junto con el comprobante. Si tenés alguna consulta, podés escribirnos antes de transferir.</p>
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
    </div>`;
}

function htmlConfirmar(t) {
  return `
    <h4 class="pedido__titulo" tabindex="-1" data-confirmar-titulo>Confirmá tu pedido</h4>
    <p class="pedido__fila pedido__fila--cantidad"><span>Cantidad total</span><span data-confirmar="cantidad"></span></p>
    <p class="pedido__fila"><span>Total del pedido</span><span data-confirmar="total"></span></p>
    <p class="pedido__sena"><span>Seña a transferir (${PEDIDO.PORCENTAJE_SENA}%)</span><strong data-confirmar="sena"></strong></p>
    <p class="pedido__fila"><span>Saldo restante (${100 - PEDIDO.PORCENTAJE_SENA}%)</span><span data-confirmar="saldo"></span></p>

    ${htmlTransferencia(t)}

    <p class="pedido__confirmacion" data-pedido-confirmacion hidden>
      Abrimos WhatsApp con tu pedido para que lo envíes. Tu pedido queda <strong>Pendiente de seña</strong> hasta que confirmemos la recepción del pago.
    </p>

    <div class="pedido__acciones">
      <button type="button" class="btn-carta" data-accion="enviar">Enviar pedido por WhatsApp</button>
      <button type="button" class="btn-carta btn-carta--secundario" data-accion="consultar">Consultar por WhatsApp</button>
    </div>
    <p class="pedido__estado">Estado: <strong>Pendiente de seña</strong></p>
    <button type="button" class="pedido__link" data-accion="volver">&larr; Volver y modificar el pedido</button>`;
}

function rellenarConfirmar(panel, p) {
  const $ = PEDIDO.formatearPesos;
  const valores = { cantidad: PEDIDO.unidades(p.cantidad), total: $(p.total), sena: $(p.sena), saldo: $(p.saldo) };
  panel.querySelectorAll("[data-confirmar]").forEach(el => { el.textContent = valores[el.dataset.confirmar]; });
}

/* Se descarga una sola vez y solo después de presionar "Continuar". */
let datosTransferencia = null;
function cargarTransferencia() {
  if (!datosTransferencia) {
    datosTransferencia = fetch(PEDIDO.URL_TRANSFERENCIA, { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .catch(() => {
        datosTransferencia = null; // permite reintentar
        return null;
      });
  }
  return datosTransferencia;
}

function pasoActual(panel) {
  return panel.querySelector('[data-paso-pedido="confirmar"]').hidden ? "armar" : "confirmar";
}

async function irAConfirmar(panel, boton) {
  boton.disabled = true;
  const etiqueta = boton.textContent;
  boton.textContent = "Cargando...";
  const t = await cargarTransferencia();
  boton.disabled = false;
  boton.textContent = etiqueta;

  const confirmar = panel.querySelector('[data-paso-pedido="confirmar"]');
  confirmar.innerHTML = htmlConfirmar(t);
  rellenarConfirmar(panel, leerPedido());
  panel.querySelector('[data-paso-pedido="armar"]').hidden = true;
  confirmar.hidden = false;

  const titulo = confirmar.querySelector("[data-confirmar-titulo]");
  titulo.scrollIntoView({ behavior: "smooth", block: "start" });
  titulo.focus({ preventScroll: true });
}

/* Vuelve al paso 1 sin tocar cantidades ni datos de entrega. Los datos
   bancarios se sacan de la página. */
function volverAArmar(panel, enfocar = false) {
  const confirmar = panel.querySelector('[data-paso-pedido="confirmar"]');
  if (confirmar.hidden) return;
  confirmar.hidden = true;
  confirmar.innerHTML = "";
  panel.querySelector('[data-paso-pedido="armar"]').hidden = false;
  if (enfocar) {
    const boton = panel.querySelector('[data-accion="continuar"]');
    boton.scrollIntoView({ behavior: "smooth", block: "center" });
    boton.focus({ preventScroll: true });
  }
}

function htmlBarra() {
  return `
    <p class="pedido-barra__info"><span data-barra-cantidad>0 viandas</span><strong data-barra-total>$0</strong></p>
    <button type="button" class="pedido-barra__btn" data-accion="ver-resumen">Ver resumen</button>`;
}

panelesPedido.forEach(panel => {
  const carta = panel.dataset.pedidoPanel;
  panel.innerHTML = htmlPanel(carta);

  const barra = document.createElement("div");
  barra.className = "pedido-barra";
  barra.dataset.pedidoBarra = carta;
  barra.innerHTML = htmlBarra();
  panel.closest(".modal-cong__box")?.appendChild(barra);
});

function actualizarPedido() {
  const p = leerPedido();
  const hayItems = p.cantidad > 0;

  panelesPedido.forEach(panel => {
    panel.querySelector("[data-pedido-resumen]").innerHTML = htmlResumen(p);
    panel.querySelector('[data-accion="vaciar"]').hidden = !hayItems;
    if (hayItems) panel.querySelector("[data-pedido-aviso]").hidden = true;

    // Si cambian las cantidades durante la confirmación, se actualiza la seña;
    // si el pedido queda vacío, se vuelve al paso 1.
    if (pasoActual(panel) === "confirmar") {
      if (hayItems) rellenarConfirmar(panel, p);
      else volverAArmar(panel);
    }
  });

  document.querySelectorAll("[data-pedido-barra]").forEach(barra => {
    barra.querySelector("[data-barra-cantidad]").textContent = PEDIDO.unidades(p.cantidad);
    barra.querySelector("[data-barra-total]").textContent = PEDIDO.formatearPesos(p.total);
  });

  return p;
}

function cambiarCantidad(input, valor) {
  input.value = cantidadValida(valor);
  actualizarPedido();
}

document.addEventListener("input", e => {
  if (e.target.matches("input[data-carta]")) actualizarPedido();

  // Copia el dato de entrega a la otra carta y quita el aviso al corregirlo
  if (e.target.matches("[data-entrega]")) {
    const campo = e.target.dataset.entrega;
    document.querySelectorAll(`[data-entrega="${campo}"]`).forEach(c => {
      if (c !== e.target) c.value = e.target.value;
    });
    panelesPedido.forEach(panel => {
      const error = panel.querySelector(`[data-error-entrega="${campo}"]`);
      if (error && !error.hidden && !PEDIDO.validarEntrega(leerEntrega(panel))[campo]) {
        mostrarErrorEntrega(panel, campo, "");
      }
    });
  }
});

// Al salir del campo, normaliza valores vacíos, negativos o mayores al máximo
document.addEventListener("change", e => {
  if (e.target.matches("input[data-carta]")) cambiarCantidad(e.target, e.target.value);
});

/* ------------ WhatsApp: abre el mensaje, el cliente lo envía ------------ */
function abrirWhatsApp(texto) {
  const url = PEDIDO.enlaceWhatsApp(texto);
  const ventana = window.open(url, "_blank");
  if (ventana) {
    ventana.opener = null;
  } else {
    location.href = url;
  }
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
  const paso = e.target.closest("[data-paso]");
  if (paso) {
    const input = paso.parentElement.querySelector("input[data-carta]");
    cambiarCantidad(input, cantidadValida(input.value) + Number(paso.dataset.paso));
    return;
  }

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
  const panel = accion.closest("[data-pedido-panel]");

  switch (accion.dataset.accion) {
    case "continuar": {
      if (!panel) return;
      if (leerPedido().cantidad === 0) {
        const aviso = panel.querySelector("[data-pedido-aviso]");
        aviso.hidden = false;
        aviso.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (!validarEntregaPanel(panel)) return;
      irAConfirmar(panel, accion);
      break;
    }
    case "enviar": {
      if (!panel) return;
      const p = leerPedido();
      // Control de seguridad: el botón solo existe en el paso 2
      if (p.cantidad === 0 || Object.keys(PEDIDO.validarEntrega(leerEntrega(panel))).length) {
        volverAArmar(panel);
        validarEntregaPanel(panel);
        return;
      }
      abrirWhatsApp(PEDIDO.mensajePedido(p, leerEntrega(panel)));
      panel.querySelector("[data-pedido-confirmacion]").hidden = false;
      break;
    }
    case "volver":
      if (panel) volverAArmar(panel, true);
      break;
    case "consultar":
      abrirWhatsApp(PEDIDO.mensajeConsulta(leerPedido()));
      break;
    case "vaciar":
      document.querySelectorAll("input[data-carta]").forEach(inp => { inp.value = 0; });
      actualizarPedido();
      break;
    case "ver-resumen":
      accion.closest(".modal-cong__box")
        ?.querySelector("[data-pedido-panel]")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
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
