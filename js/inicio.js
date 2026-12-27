/* =======================================================
   PORTADA DE MUNDO PRANA
   Para cambiar platos, detalles, precios, comentarios o
   preguntas, editá las listas de acá abajo.
======================================================= */
const ALIAS = 'mundoprana.nqn';
const TITULAR = 'Rocío del Pilar Alvarado B.';

// Cada pestaña del inicio tiene su propia rueda de viandas
const MENUS = {
  mediodia: [
    { nombre: 'Tarta integral de acelga', detalle: 'Con masa casera y queso gratinado.', foto: 'img/inicio/tarta-acelga.webp' },
    { nombre: 'Canelones de verdura', detalle: 'Con salsa de tomate y sésamo.', foto: 'img/inicio/canelones.webp' },
    { nombre: 'Sándwich de carne desmechada', detalle: 'En pan integral, con mayonesa de zanahoria y papas.', foto: 'img/inicio/sandwich.webp' },
    { nombre: 'Pollo al horno con puré', detalle: 'Con costra de vegetales y semillas.', foto: 'img/inicio/pollo-pure.webp' },
    { nombre: 'Medallón con ensalada y palta', detalle: 'Hojas verdes, remolacha, rabanito y semillas.', foto: 'img/inicio/medallon-palta.webp' },
    { nombre: 'Ensalada completa con pollo', detalle: 'Remolacha, zanahoria, huevo y limón.', foto: 'img/inicio/ensalada-completa.webp' },
    { nombre: 'Ensalada con pollo y huevo', detalle: 'Con brócoli, coliflor y remolacha.', foto: 'img/inicio/ensalada-pollo-huevo.webp' },
    { nombre: 'Pollo relleno al horno', detalle: 'Con vegetales, hierbas y semillas.', foto: 'img/inicio/pollo-relleno.webp' }
  ],
  congelados: [
    { nombre: 'Carne con vegetales asados', detalle: 'Zanahoria, zapallito, morrón y berenjena.', foto: 'img/inicio/congelado-carne-vegetales.webp' },
    { nombre: 'Tarta integral de brócoli', detalle: 'Con queso y masa integral.', foto: 'img/inicio/congelado-tarta-brocoli.webp' },
    { nombre: 'Matambre a la pizza', detalle: 'Con salsa de tomate, mozzarella y puré de papas.', foto: 'img/inicio/congelado-matambre-pizza.webp' },
    { nombre: 'Wok de vegetales', detalle: 'Con su guarnición de arroz.', foto: 'img/inicio/congelado-wok.webp' },
    { nombre: 'Matambre relleno', detalle: 'Con huevo, zanahoria y verdura.', foto: 'img/inicio/congelado-matambre.webp' },
    { nombre: 'Carne con puré', detalle: 'Con zanahoria, berenjena y morrón asados.', foto: 'img/inicio/congelado-carne-pure.webp' },
    { nombre: 'Pollo con papas rústicas', detalle: 'Dorado y listo para calentar.', foto: 'img/inicio/congelado-pollo-papas.webp' },
    { nombre: 'Tarta integral de pollo', detalle: 'Con vegetales y queso.', foto: 'img/inicio/congelado-tarta-pollo.webp' }
  ]
};
// Carta de congelados: mismos nombres y precios que la web
const CARTA = [
  { titulo: 'Carnes', precio: 12000, items: ['Cuadril a las hierbas', 'Carne desmechada a la criolla', 'Guiso de lentejas con carne', 'Wok de vegetales y carne'] },
  { titulo: 'Bondiola', precio: 12000, items: ['Bondiola braseada'] },
  { titulo: 'Vegetariano y vegano', precio: 12000, items: ['Hamburguesas vegetarianas', 'Wok de vegetales', 'Tarta integral de acelga', 'Tarta integral de brócoli'] },
  { titulo: 'Pollo', precio: 12000, items: ['Pollo a las finas hierbas', 'Pollo a la criolla', 'Milanesa de pollo', 'Chop suey de pollo', 'Tarta integral de pollo primavera', 'Tarta integral de acelga y pollo'] },
  { titulo: 'Premium', precio: 17000, items: ['Vacío braseado', 'Matambre a la pizza', 'Pollo relleno'] }
];
// Qué trae cada plato, según la carta de congelados
const DETALLES = {
  'Cuadril a las hierbas': 'Bife de cuadril con mix mediterráneo de vegetales asados.',
  'Carne desmechada a la criolla': 'Braseada lentamente con cebolla, morrón y tomate. Con puré de papas.',
  'Guiso de lentejas con carne': 'Lentejas cocidas lentamente con carne vacuna y vegetales.',
  'Wok de vegetales y carne': 'Trozos de carne salteados con cebolla, morrón, zanahoria y zucchini, con salsa de soja.',
  'Bondiola braseada': 'Con puré de batatas y mix mediterráneo de vegetales asados.',
  'Hamburguesas vegetarianas': 'Dos hamburguesas artesanales con mix mediterráneo de vegetales asados. Son veganas.',
  'Wok de vegetales': 'Berenjena, cebolla, morrón, zanahoria y zucchini salteados con salsa de soja. Con arroz yamaní. Es vegano.',
  'Tarta integral de acelga': 'Acelga, cebolla, huevo y mozzarella, en masa integral.',
  'Tarta integral de brócoli': 'Brócoli, cebolla, huevo y mozzarella, en masa integral.',
  'Pollo a las finas hierbas': 'Bife de pollo con mix mediterráneo de vegetales asados.',
  'Pollo a la criolla': 'Pollo desmechado con salsa criolla y puré de papas.',
  'Milanesa de pollo': 'Con papas rústicas y mix mediterráneo de vegetales asados.',
  'Chop suey de pollo': 'Trozos de pollo salteados con cebolla, morrón, zanahoria y zucchini, con salsa de soja. Con arroz.',
  'Tarta integral de pollo primavera': 'Pollo, mix de vegetales, mozzarella y huevo.',
  'Tarta integral de acelga y pollo': 'Acelga, cebolla, pollo, huevo y mozzarella, en masa integral.',
  'Vacío braseado': 'Cocido a fuego lento, con papas rústicas y mix mediterráneo de vegetales asados.',
  'Matambre a la pizza': 'Matambre vacuno con salsa de tomate y mozzarella. Con puré de papas.',
  'Pollo relleno': 'Pechuga rellena de vegetales y mozzarella. Con puré de batatas.'
};
const PORCENTAJE_SENA = 30;
// Comentarios publicados en mundoprana.com.ar
const OPINIONES = [
  ['Cumpliste horarios establecidos, la comida fresca, en forma, nos diste lo solicitado. ¡Muchas gracias por todo!', 'Noe Muñoz', 'Campeonato Argentino de Selecciones, Neuquén'],
  ['¡Mundo Prana tiene el mejor menú saludable! Yo lo recomiendo 100%. […] Ro es un amor, súper cálida y amable su atención.', 'Tamara Dias', ''],
  ['Gracias a Mundo Prana, comer saludable dejó de ser un esfuerzo. Es placer puro.', 'Pablo R.', ''],
  ['Excelente atención y calidad. Se nota el amor en cada preparación.', 'Lucía V.', ''],
  ['Me ayudaron a organizar mis comidas semanales sin complicaciones. ¡Un 10!', 'Nicolás P.', ''],
  ['Ideal para mi rutina, saludable y con mucho sabor. ¡Recomiendo 100%!', 'Esteban L.', ''],
  ['Probé una vez y ya soy fan. ¡Se nota la dedicación en cada plato!', 'Florencia A.', ''],
  ['La mejor opción para comer sano sin perder tiempo en la cocina.', 'Camila S.', ''],
  ['Viandas equilibradas, sabrosas y con ingredientes de calidad. ¡Felicitaciones!', 'Andrés M.', '']
];
const PREGUNTAS = [
  { titulo: 'Viandas congeladas', alto: true, items: [
    ['¿Dónde entregan?', 'En Neuquén, Cipolletti, Plottier y Centenario.'],
    ['¿Qué días y en qué horario entregan?', 'Los días y horarios los coordinamos con cada cliente. Al hacer el pedido, contanos cuándo podés recibir.'],
    ['¿Cuánto cuesta el envío?', 'Se cobra aparte y depende de la zona, también dentro de Neuquén. Pasanos tu dirección por WhatsApp y te lo cotizamos.'],
    ['¿Hay un pedido mínimo?', 'No, podés pedir desde una sola vianda.'],
    ['¿Cómo se paga?', 'Con una seña del 30% por transferencia para confirmar el pedido. El resto lo pagás al recibirlo, preferentemente también por transferencia y enviándonos el comprobante. Si necesitás pagar esa parte en efectivo, avisanos antes de la entrega.'],
    ['¿Cómo se descongelan y se calientan?', 'Lo ideal es pasar la vianda del freezer a la heladera la noche anterior y calentarla al mediodía, en el microondas o a baño María. Si usás el microondas, pinchá o abrí la bolsa antes. A baño María va cerrada.'],
    ['¿Puedo llevarla congelada al trabajo?', 'Sí. Podés llevarla congelada o a medio descongelar y calentarla allá en el microondas, con la bolsa pinchada o abierta. Lo importante es que no pierda la cadena de frío: mantenela refrigerada hasta el momento de calentarla.'],
    ['¿Cuánto duran en el freezer?', 'Aproximadamente 3 meses. Recomendamos consumirlas antes de ese plazo.']
  ] },
  { titulo: 'Viandas del mediodía', items: [
    ['¿Dónde entregan?', 'Solo en Neuquén.'],
    ['¿Llegan a mi zona? ¿Se cobra el envío?', 'Depende de dónde estés. En algunas zonas el envío ya está incluido en el valor de la vianda y en otras se cobra aparte. Como repartimos todo en el horario del almuerzo, no llegamos a todos los barrios. Pasanos tu dirección por WhatsApp y te confirmamos si llegamos y cuánto sale.'],
    ['¿Qué días y en qué horario entregan?', 'De lunes a viernes, al mediodía.'],
    ['¿Cuánto salen?', 'La vianda suelta, $\u00a014.000. Con el plan mensual, $\u00a012.000 cada una. Consultanos si en tu zona el envío es sin cargo o si se suma un adicional.'],
    ['¿Cómo funciona el plan mensual?', 'Podés empezar en cualquier momento del mes. También elegís los días: de lunes a viernes o algunos fijos, por ejemplo tres por semana. Se paga el total del mes por transferencia antes de empezar, y cada vianda te queda a $\u00a012.000, sean cinco días por semana o tres. Consultanos por tu zona: te decimos si ahí el envío es sin cargo o si se suma un adicional.'],
    ['¿Qué pasa si un día no necesito la vianda del plan?', 'Avisanos con un día de anticipación y no la perdés: te queda a favor para usarla dentro del mismo mes. Coordinamos por WhatsApp qué día querés recibirla. Si renovás el plan para el mes siguiente, las viandas que no usaste te quedan a favor.'],
    ['¿Cómo se paga el almuerzo suelto?', 'Por transferencia bancaria, enviándonos el comprobante. No hace falta seña. Si necesitás pagar en efectivo, avisanos antes y te lo cobramos al entregarlo.'],
    ['¿Cómo y hasta qué hora puedo pedir?', 'Por WhatsApp. Podés pedir el día anterior o el mismo día, hasta las 8 de la mañana.']
  ] },
  { titulo: 'Para todas las viandas', items: [
    ['¿Tienen viandas sin TACC?', 'Por el momento no. En nuestra cocina usamos harina integral y avena, así que ninguna vianda es apta para personas celíacas.'],
    ['¿Puedo pasar a retirar mi pedido?', 'No, trabajamos solo con envíos. Pasanos tu dirección por WhatsApp y te confirmamos si llegamos a tu zona.'],
    ['¿Puedo pedir viandas personalizadas?', 'Sí, con cotización previa. Contanos qué necesitás en “Viandas a tu medida” y te decimos si lo podemos hacer.']
  ] }
];
const pesos = (n) => '$\u00a0' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const PROFUNDIDAD = [
  { tamano: 1.24, capa: 3, sombra: '0 20px 26px -4px rgba(43, 52, 37, .5)' },
  { tamano: 1.04, capa: 2, sombra: '0 12px 18px -2px rgba(43, 52, 37, .34)' },
  { tamano: .95, capa: 1, sombra: '0 7px 12px rgba(43, 52, 37, .22)' },
  { tamano: .9, capa: 1, sombra: '0 4px 8px rgba(43, 52, 37, .16)' }
];

/* =======================================================
   MOTOR DE LA PÁGINA: dibuja el molde con los datos y
   actualiza solo lo que cambia. No hace falta tocarlo.
======================================================= */
class Pagina {
  constructor(props) { this.props = props || {}; }
  setState(cambios) { Object.assign(this.state, cambios); if (this.lista) this.pintar(); }

  iniciar(raiz, molde) {
    this.raiz = raiz; this.molde = molde; this.lista = true;
    // Aprovecha lo que ya vino escrito en la página, así no parpadea al abrir
    this.adoptar(raiz, this.armar(molde.content, this.renderVals(), ''));
    this.pintar();
    this.componentDidMount();
  }
  pintar() { this.comparar(this.raiz, this.armar(this.molde.content, this.renderVals(), '')); }

  // Busca "item.nombre" adentro de los datos
  valor(ruta, datos) { return ruta.trim().split('.').reduce((o, k) => (o == null ? undefined : o[k]), datos); }
  texto(t, datos) { return t.replace(/{{(.*?)}}/g, (_, ruta) => { const v = this.valor(ruta, datos); return v == null ? '' : v; }); }

  // Arma la lista de elementos que deberían verse ahora
  armar(padre, datos, clave) {
    const salida = [];
    [...padre.childNodes].forEach((nodo, i) => {
      const k = clave + '/' + i;
      if (nodo.nodeType === 3) { if (nodo.data.trim()) salida.push({ k, texto: this.texto(nodo.data, datos) }); return; }
      if (nodo.nodeType !== 1) return;
      const tipo = nodo.localName;
      if (tipo === 'sc-if') { if (this.valor(nodo.getAttribute('value').slice(2, -2), datos)) salida.push(...this.armar(nodo, datos, k)); return; }
      if (tipo === 'sc-for') {
        const como = nodo.getAttribute('as');
        this.valor(nodo.getAttribute('list').slice(2, -2), datos).forEach((uno, n) => salida.push(...this.armar(nodo, { ...datos, [como]: uno }, k + '.' + n)));
        return;
      }
      const el = { k, molde: nodo, atributos: {}, eventos: {} };
      for (const a of nodo.attributes) {
        if (a.name.startsWith('data-al-')) el.eventos[a.name.slice(8)] = this.valor(a.value.slice(2, -2), datos);
        else if (a.name === 'data-visible') { if (!this.valor(a.value, datos)) el.atributos.hidden = ''; }
        else el.atributos[a.name] = this.texto(a.value, datos);
      }
      el.hijos = this.armar(nodo, datos, k);
      salida.push(el);
    });
    return salida;
  }

  escuchar(n, d) {
    n._clave = d.k; n._eventos = d.eventos;
    for (const e of Object.keys(d.eventos || {})) n.addEventListener(e, (ev) => n._eventos[e](ev), { passive: e.startsWith('touch') });
  }
  adoptar(padre, lista) {
    [...padre.childNodes].forEach((n) => { if (n.nodeType === 8 || (n.nodeType === 3 && !n.data.trim())) n.remove(); });
    const hijos = [...padre.childNodes];
    const igual = hijos.length === lista.length && lista.every((d, i) => (d.texto !== undefined ? hijos[i].nodeType === 3 : hijos[i].localName === d.molde.localName));
    if (!igual) return padre.replaceChildren();
    lista.forEach((d, i) => { this.escuchar(hijos[i], d); if (d.molde) this.adoptar(hijos[i], d.hijos); });
  }

  // Compara lo que hay en pantalla con lo que debería haber
  comparar(padre, lista) {
    const actuales = new Map([...padre.childNodes].map((n) => [n._clave, n]));
    let lugar = padre.firstChild;
    for (const d of lista) {
      let n = actuales.get(d.k);
      if (n) actuales.delete(d.k);
      else {
        n = d.texto !== undefined ? document.createTextNode('') : d.molde.cloneNode(false);
        this.escuchar(n, d);
        if (d.molde) for (const a of [...n.attributes]) if (a.value.includes('{{') || a.name.startsWith('data-al-') || a.name === 'data-visible') n.removeAttribute(a.name);
      }
      if (d.texto !== undefined) { if (n.data !== d.texto) n.data = d.texto; }
      else {
        n._eventos = d.eventos;
        for (const [a, v] of Object.entries(d.atributos)) {
          if (a === 'value') { if (n.value !== v) n.value = v; }
          else if (n.getAttribute(a) !== v) n.setAttribute(a, v);
        }
        if (n.hidden && !('hidden' in d.atributos)) n.removeAttribute('hidden');
        this.comparar(n, d.hijos);
      }
      if (n === lugar) lugar = lugar.nextSibling; else padre.insertBefore(n, lugar);
    }
    actuales.forEach((n) => n.remove());
  }
}

class Portada extends Pagina {
  constructor(props) {
    super(props);
    // "paso" crece sin límite para que la rueda siempre gire por el camino corto
    this.state = { paso: 0, girando: true, encima: false, calma: false, menu: false, opcion: 'congelados',
      pedido: (props?.pedidoDeEjemplo ?? true) ? { 'Cuadril a las hierbas': 2, 'Tarta integral de brócoli': 1 } : {}, direccion: '', horario: '', copiado: '', confirmando: false,
      necesita: '', nutri: '', detalle: '', semana: '', pregunta: '0-0', encargo: false, historia: false,
      opinion: 0, saltoOpinion: false, opinionesAndan: true, opinionesQuietas: false };
  }
  componentDidMount() {
    this.consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.alCambiar = () => this.setState({ calma: this.consulta.matches });
    this.alCambiar();
    this.consulta.addEventListener('change', this.alCambiar);
    this.programar();
  }
  componentWillUnmount() {
    clearTimeout(this.reloj);
    clearTimeout(this.aviso);
    clearTimeout(this.ajuste);
    this.consulta.removeEventListener('change', this.alCambiar);
  }
  programar() {
    clearTimeout(this.reloj);
    this.reloj = setTimeout(() => {
      const s = this.state;
      if (s.girando && !s.encima && !s.calma && (this.props.giroAutomatico ?? true)) this.setState({ paso: s.paso + 1 });
      // Los comentarios pasan mas lento que la rueda, para poder leerlos
      this.vueltas = (this.vueltas || 0) + 1;
      if (this.vueltas % 2 === 0 && s.opinionesAndan && !s.opinionesQuietas && !s.calma) this.moverOpinion(1);
      this.programar();
    }, (this.props.segundos ?? 4) * 1000);
  }
  irA(i) {
    const n = MENUS[this.state.opcion].length, actual = ((this.state.paso % n) + n) % n;
    let salto = i - actual;
    if (salto > n / 2) salto -= n;
    if (salto < -n / 2) salto += n;
    this.setState({ paso: this.state.paso + salto, girando: false });
  }
  // Baja suavemente a un sector sin cambiar de página
  bajarA(e, nombre) {
    const pagina = e.currentTarget.closest('[data-pagina]');
    const sector = pagina && pagina.querySelector('[data-sector="' + nombre + '"]');
    this.setState({ menu: false });
    if (!sector) return;
    e.preventDefault();
    sector.scrollIntoView({ behavior: this.state.calma ? 'auto' : 'smooth', block: 'start' });
  }
  // La lista va repetida: al llegar al final vuelve al principio sin que se note
  moverOpinion(paso) {
    const n = OPINIONES.length;
    clearTimeout(this.ajuste);
    let actual = this.state.opinion;
    const enBorde = paso > 0 ? actual >= n : actual <= 0;
    if (!enBorde) return this.setState({ opinion: actual + paso, saltoOpinion: false });
    actual = paso > 0 ? 0 : n;
    this.setState({ opinion: actual, saltoOpinion: true });
    this.ajuste = setTimeout(() => this.setState({ opinion: actual + paso, saltoOpinion: false }), 40);
  }
  cambiar(nombre, cuanto) {
    const pedido = { ...this.state.pedido };
    pedido[nombre] = Math.min(50, Math.max(0, (pedido[nombre] || 0) + cuanto));
    // Si se queda sin viandas, vuelve al primer paso
    const quedan = Object.values(pedido).some((n) => n > 0);
    this.setState({ pedido, confirmando: this.state.confirmando && quedan });
  }
  // Pasa de armar a confirmar (o vuelve) y deja el panel a la vista
  irAlPaso(e, confirmando) {
    const panel = e.currentTarget.closest('[data-sector="resumen"]');
    this.setState({ confirmando });
    if (panel) setTimeout(() => panel.scrollIntoView({ behavior: this.state.calma ? 'auto' : 'smooth', block: 'start' }), 60);
  }
  copiar(cual, texto) {
    const avisar = (estado) => {
      this.setState({ copiado: cual + estado });
      clearTimeout(this.aviso);
      this.aviso = setTimeout(() => this.setState({ copiado: '' }), 2500);
    };
    if (!navigator.clipboard) return avisar(':no');
    navigator.clipboard.writeText(texto).then(() => avisar(':si'), () => avisar(':no'));
  }
  renderVals() {
    const s = this.state, PLATOS = MENUS[s.opcion], n = PLATOS.length, activo = ((s.paso % n) + n) % n, giro = -s.paso * (360 / n);
    const enMarcha = s.girando && !s.calma && (this.props.giroAutomatico ?? true);
    const elegidos = CARTA.flatMap((g) => g.items.map((nombre) => ({ nombre, precio: g.precio, cantidad: s.pedido[nombre] || 0 }))).filter((i) => i.cantidad > 0);
    const suma = elegidos.reduce((t, i) => t + i.cantidad * i.precio, 0), unidades = elegidos.reduce((t, i) => t + i.cantidad, 0);
    const sena = Math.round(suma * PORCENTAJE_SENA / 100), saldo = suma - sena;
    const alias = this.props.alias ?? 'mundoprana.nqn', titular = this.props.titular ?? 'Rocío del Pilar Alvarado B.';
    const mensaje = ['Hola Pilar, quiero hacer este pedido de viandas congeladas:', ...elegidos.map((i) => i.cantidad + ' x ' + i.nombre), '',
      'Total viandas: ' + pesos(suma), 'Seña (30%): ' + pesos(sena), 'Resto al recibir: ' + pesos(saldo) + ', más el envío (a cotizar según la zona)', '',
      'Datos para transferir la seña', 'Alias: ' + alias, 'A nombre de: ' + titular, '',
      'Dirección: ' + (s.direccion.trim() || 'a coordinar'), 'Horarios: ' + (s.horario.trim() || 'a coordinar'), '', 'Te mando el comprobante por acá.'].join('\n');
    const textoCopiar = (cual) => s.copiado === cual + ':si' ? 'Copiado' : s.copiado === cual + ':no' ? 'No se pudo' : 'Copiar';
    const nombres = { congelados: 'Congelados', mediodia: 'Mediodía' };
    // Botones de opción del pedido a medida
    const chips = (campo, lista) => lista.map((nombre) => ({
      nombre, activa: s[campo] === nombre, fondo: s[campo] === nombre ? '#527349' : '#C6CFBE', color: s[campo] === nombre ? '#F5F3EE' : '#30352F',
      elegir: () => this.setState({ [campo]: nombre })
    }));
    const mensajeMedida = ['Hola Pilar, quiero cotizar viandas a mi medida.', s.necesita && 'Necesito: ' + s.necesita, s.nutri && 'Indicación de nutricionista: ' + s.nutri,
      s.detalle.trim() && 'Detalle: ' + s.detalle.trim(), s.semana.trim() && 'Viandas por semana: ' + s.semana.trim()].filter(Boolean).join('\n');
    return {
      necesidades: chips('necesita', ['Más proteína', 'Menos proteína', 'Vegetariana', 'Otra cosa']),
      nutricionista: chips('nutri', ['Sí, la tengo', 'Todavía no']),
      detalleMedida: s.detalle, viandasSemana: s.semana,
      escribirDetalle: (e) => this.setState({ detalle: e.target.value }), escribirSemana: (e) => this.setState({ semana: e.target.value }),
      enlaceMedida: 'https://wa.me/5492996060776?text=' + encodeURIComponent(mensajeMedida),
      enlaceCarta: this.props.enlaceCarta || 'https://wa.me/c/5492996060776',
      opiniones: [...OPINIONES, ...OPINIONES].map(([texto, nombre, detalle], i) => ({ texto: '“' + texto + '”', nombre, detalle, repetida: i >= OPINIONES.length })),
      corrimiento: -s.opinion, transicionOpiniones: s.saltoOpinion || s.calma ? 'none' : 'transform .7s cubic-bezier(.3, .8, .3, 1)',
      opinionAnterior: () => { this.setState({ opinionesAndan: false }); this.moverOpinion(-1); },
      opinionSiguiente: () => { this.setState({ opinionesAndan: false }); this.moverOpinion(1); },
      frenarOpiniones: () => this.setState({ opinionesQuietas: true }), seguirOpiniones: () => this.setState({ opinionesQuietas: false }),
      tocarOpiniones: (e) => { this.toqueX = e.touches[0].clientX; },
      soltarOpiniones: (e) => {
        const corrida = e.changedTouches[0].clientX - this.toqueX;
        if (Math.abs(corrida) < 40) return;
        this.setState({ opinionesAndan: false });
        this.moverOpinion(corrida < 0 ? 1 : -1);
      },
      alternarOpiniones: () => this.setState({ opinionesAndan: !s.opinionesAndan }),
      textoOpiniones: s.opinionesAndan && !s.calma ? 'Pausar' : 'Que pasen solos',
      preguntas: PREGUNTAS.map((g, gi) => ({
        titulo: g.titulo, alto: g.alto ? 'span 2' : 'auto',
        items: g.items.map(([pregunta, respuesta], i) => {
          const id = gi + '-' + i, abierta = s.pregunta === id;
          return {
            pregunta, respuesta, abierta, giro: abierta ? 45 : 0, linea: i < g.items.length - 1 ? '1px solid #C6CFBE' : '0',
            alternar: () => this.setState({ pregunta: abierta ? '' : id })
          };
        })
      })),
      encargo: s.encargo, giroEncargo: s.encargo ? 45 : 0, alternarEncargo: () => this.setState({ encargo: !s.encargo }),
      historia: s.historia, giroHistoria: s.historia ? 45 : 0, textoHistoria: s.historia ? 'Ver menos' : 'Saber más sobre mí', alternarHistoria: () => this.setState({ historia: !s.historia }),
      irAInicio: (e) => this.bajarA(e, 'inicio'),
      anio: new Date().getFullYear(),
      irAPreguntas: (e) => this.bajarA(e, 'preguntas'),
      irAPilar: (e) => this.bajarA(e, 'pilar'), irAMedida: (e) => this.bajarA(e, 'medida'),
      giro,
      platos: PLATOS.map((p, i) => {
        const a = (90 + i * (360 / n)) * Math.PI / 180;
        return {
          foto: p.foto, alt: i === activo ? p.nombre : '', etiqueta: 'Ver ' + p.nombre, activo: i === activo,
          x: 50 + 41 * Math.cos(a) - 8.5, y: 50 + 41 * Math.sin(a) - 8.5,
          // Al acercarse a la parte de abajo, la burbuja crece y su sombra se alarga
          ...PROFUNDIDAD[Math.min(Math.abs(i - activo), n - Math.abs(i - activo), 3)],
          opacidad: i === activo ? 1 : 0, escala: i === activo ? 1 : 1.12,
          borde: i === activo ? '#527349' : '#F5F3EE', contragiro: -giro, elegir: () => this.irA(i)
        };
      }),
      nombrePlato: PLATOS[activo].nombre, detallePlato: PLATOS[activo].detalle,
      anterior: () => this.setState({ paso: s.paso - 1, girando: false }),
      siguiente: () => this.setState({ paso: s.paso + 1, girando: false }),
      alternarGiro: () => this.setState({ girando: !s.girando }),
      textoGiro: enMarcha ? 'Pausar la rueda' : 'Hacer girar la rueda',
      entrar: () => this.setState({ encima: true }), salir: () => this.setState({ encima: false }),
      opciones: Object.keys(nombres).map((id) => ({
        nombre: nombres[id], activa: s.opcion === id, fondo: s.opcion === id ? '#F5F3EE' : 'transparent',
        color: s.opcion === id ? '#30352F' : '#454C41', elegir: () => this.setState({ opcion: id, paso: 0 })
      })),
      grupos: CARTA.map((g) => ({
        titulo: g.titulo,
        items: g.items.map((nombre) => ({
          nombre, detalle: DETALLES[nombre], precio: pesos(g.precio), cantidad: s.pedido[nombre] || 0, elegido: (s.pedido[nombre] || 0) > 0,
          textoSumar: 'Sumar ' + nombre, textoQuitar: 'Quitar ' + nombre,
          sumar: () => this.cambiar(nombre, 1), quitar: () => this.cambiar(nombre, -1)
        }))
      })),
      lineas: elegidos.map((i) => ({ texto: i.cantidad + ' x ' + i.nombre, importe: pesos(i.cantidad * i.precio) })),
      sena: pesos(sena), saldo: pesos(saldo), alias, titular,
      armando: elegidos.length > 0 && !s.confirmando, confirmando: elegidos.length > 0 && s.confirmando,
      hacerPedido: (e) => this.irAlPaso(e, true), modificarPedido: (e) => this.irAlPaso(e, false),
      textoUnidades: unidades + (unidades === 1 ? ' vianda' : ' viandas'),
      textoBarra: unidades + (unidades === 1 ? ' vianda, ' : ' viandas, ') + pesos(suma),
      copiarAlias: () => this.copiar('alias', alias),
      textoAlias: textoCopiar('alias'),
      direccion: s.direccion, horario: s.horario,
      escribirDireccion: (e) => this.setState({ direccion: e.target.value }), escribirHorario: (e) => this.setState({ horario: e.target.value }),
      vacio: elegidos.length === 0, conItems: elegidos.length > 0, total: pesos(suma),
      enlacePedido: 'https://wa.me/5492996060776?text=' + encodeURIComponent(mensaje),
      irACongelados: (e) => this.bajarA(e, 'congelados'), irAMediodia: (e) => this.bajarA(e, 'mediodia'), irAResumen: (e) => this.bajarA(e, 'resumen'), irACocina: (e) => this.bajarA(e, 'cocina'), irAEmpresas: (e) => this.bajarA(e, 'empresas'),
      menuAbierto: s.menu, alternarMenu: () => this.setState({ menu: !s.menu })
    };
  }
}

const portada = new Portada({ pedidoDeEjemplo: false, alias: ALIAS, titular: TITULAR });

// Guarda el pedido mientras la pestaña esté abierta, por si la persona va a WhatsApp y vuelve
const GUARDADO = 'pedido-mundo-prana';
try { Object.assign(portada.state, JSON.parse(sessionStorage.getItem(GUARDADO) || '{}')); } catch (e) { /* sin guardado */ }
const pintar = portada.pintar.bind(portada);
portada.pintar = () => {
  pintar();
  const { pedido, direccion, horario } = portada.state;
  try { sessionStorage.setItem(GUARDADO, JSON.stringify({ pedido, direccion, horario })); } catch (e) { /* sin guardado */ }
};
portada.iniciar(document.getElementById('portada'), document.getElementById('molde'));

// Botón fijo de WhatsApp: se esconde en el celular durante el pedido
const flotante = document.querySelector('.boton-whatsapp');
const zonaPedido = document.querySelector('[data-sector="congelados"]');
if (flotante && zonaPedido && 'IntersectionObserver' in window) {
  new IntersectionObserver(([v]) => flotante.classList.toggle('escondido', v.isIntersecting), { rootMargin: '-45% 0px 0px 0px' }).observe(zonaPedido);
}
