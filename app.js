/* ==========================================================
   CUENTAS v2 — Apple Liquid Glass + Burbujas Flotantes
   100% offline con localStorage. Sin dependencias externas.
   ========================================================== */

const STORAGE_KEY = 'cuentas_app_v1';

const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];
const MONTHS_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

// SF Symbols–style crisp vector icons (zero raw emojis)
const ICONS = {
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/>',
  shirt: '<path d="M20.4 7.3L16 4l-2 2.5h-4L8 4 3.6 7.3a1 1 0 0 0-.2 1.4l2 2.5 1.6-1V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9.8l1.6 1 2-2.5a1 1 0 0 0-.2-1.4z"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M4 8.5v7M20 8.5v7M6.5 12h11"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2.5l2 11h10l2-8H6.5"/>',
  sparkles: '<path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.7L12 3z"/><path d="M19 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><line x1="11" y1="18.5" x2="13" y2="18.5"/>',
  car: '<path d="M5 13l1.5-5A2 2 0 0 1 8.4 6.5h7.2a2 2 0 0 1 1.9 1.5L19 13"/><rect x="3" y="13" width="18" height="5.5" rx="2"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/>',
  tag: '<path d="M12 3H5a2 2 0 0 0-2 2v7l9 9 9-9-9-9z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3 8.2-7.5 9.5-4.5-1.3-7.5-5-7.5-9.5V6L12 3z"/><path d="M9 12l2 2 4-4"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/>',
  gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M3.5 13h17M12 9v11.5M12 9c-1.5-3-5-3-5-1s3.5 1 5 1zm0 0c1.5-3 5-3 5-1s-3.5 1-5 1z"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  chevron: '<polyline points="9 18 15 12 9 6"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><line x1="3.5" y1="10" x2="20.5" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/>',
  repeat: '<path d="M17 2l3 3-3 3"/><path d="M3 11V9a4 4 0 0 1 4-4h13"/><path d="M7 22l-3-3 3-3"/><path d="M21 13v2a4 4 0 0 1-4 4H4"/>',
  note: '<path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><line x1="7.5" y1="9" x2="16.5" y2="9"/><line x1="7.5" y1="13" x2="13.5" y2="13"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  layers: '<polygon points="12 3 3 8 12 13 21 8 12 3"/><polyline points="3 13 12 18 21 13"/>',
  star: '<polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.7 12 3"/>',
  heart: '<path d="M12 20s-7-4.5-9-9a5.2 5.2 0 0 1 9-4.5A5.2 5.2 0 0 1 21 11c-2 4.5-9 9-9 9z"/>',
  bolt: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/>',
  paw: '<circle cx="11" cy="5.5" r="1.8"/><circle cx="16.5" cy="7.5" r="1.8"/><circle cx="6.5" cy="8.5" r="1.8"/><circle cx="18.5" cy="13" r="1.6"/><path d="M8.2 15.8c0-2.5 2.1-4.3 4.3-4.3s4.3 1.8 4.3 4.3c0 1.8-1.4 3.2-3 3.2-.5 0-1-.1-1.3-.3-.3.2-.8.3-1.3.3-1.6 0-3-1.4-3-3.2z"/>',
  plane: '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.2-2.2 2.4-2.4z"/>',
  filter: '<polygon points="3 5 21 5 14 13 14 19 10 21 10 13 3 5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/>',
  camera: '<path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>'
};

function iconSvg(name, size = 19, sw = 2.05) {
  const path = ICONS[name] || ICONS.tag;
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}

function renderIconBox(cat, sizeCls = '') {
  const iconKey = ICONS[cat.icon] ? cat.icon : 'tag';
  const sz = sizeCls === 'xs' ? 14 : sizeCls === 'sm' ? 17 : 20;
  return `<div class="icon-box ${sizeCls}" style="background:${cat.bg}; color:${cat.color}">${iconSvg(iconKey, sz)}</div>`;
}

const DEFAULT_CATEGORIES = [
  {
    id: 'casa', type: 'expense', name: 'Dinero de casa', icon: 'home',
    color: '#F97316', bg: 'var(--orange-soft)',
    subconcepts: ['Aporte mensual', 'Gastos casa', 'Compra para casa', 'Otro'],
    defaultAmounts: [200, 300, 400, 500]
  },
  {
    id: 'ropa', type: 'expense', name: 'Compra de ropa', icon: 'shirt',
    color: '#EC4899', bg: 'var(--pink-soft)',
    subconcepts: ['Ropa', 'Calzado', 'Accesorios', 'Pedido online', 'Otro'],
    defaultAmounts: [25, 45, 60, 100]
  },
  {
    id: 'deporte', type: 'expense', name: 'Compra deportiva', icon: 'dumbbell',
    color: '#0891B2', bg: 'var(--teal-soft)',
    subconcepts: ['Gimnasio / Cuota', 'Ropa deportiva', 'Material / Equipo', 'Suplementos', 'Partido'],
    defaultAmounts: [30, 40, 55, 80]
  },
  {
    id: 'mascota', type: 'expense', name: 'Mascota', icon: 'paw',
    color: '#D97706', bg: 'rgba(217, 119, 6, 0.13)',
    subconcepts: ['Comida / Pienso', 'Veterinario', 'Accesorios / Juguetes', 'Higiene / Peluquería', 'Seguro'],
    defaultAmounts: [15, 30, 50, 80]
  },
  {
    id: 'comida', type: 'expense', name: 'Comida y súper', icon: 'cart',
    color: '#16A34A', bg: 'var(--green-soft)',
    subconcepts: ['Supermercado', 'Restaurante', 'Café / Desayuno', 'A domicilio'],
    defaultAmounts: [12, 25, 45, 70]
  },
  {
    id: 'ocio', type: 'expense', name: 'Ocio y salidas', icon: 'sparkles',
    color: '#9333EA', bg: 'var(--purple-soft)',
    subconcepts: ['Salidas / Plan', 'Cine / Eventos', 'Viaje', 'Capricho'],
    defaultAmounts: [15, 30, 50, 80]
  },
  {
    id: 'suscripciones', type: 'expense', name: 'Suscripciones', icon: 'phone',
    color: '#007AFF', bg: 'rgba(0, 122, 255, 0.12)',
    subconcepts: ['Móvil / Fibra', 'Streaming', 'Apps / Nube', 'Otro'],
    defaultAmounts: [10, 15, 25, 35]
  },
  {
    id: 'transporte', type: 'expense', name: 'Transporte', icon: 'car',
    color: '#64748B', bg: 'var(--slate-soft)',
    subconcepts: ['Gasolina', 'Transporte público', 'Parking / Peaje', 'Mantenimiento'],
    defaultAmounts: [15, 30, 50, 65]
  },
  {
    id: 'gasto_ahorros', type: 'expense', name: 'Gasto ahorros', icon: 'bolt',
    color: '#D97706', bg: 'rgba(217, 119, 6, 0.13)',
    subconcepts: ['Retirada ahorro', 'Imprevisto', 'Compra grande', 'Obra / Casa', 'Viaje'],
    defaultAmounts: [100, 250, 500, 1000],
    fromSavings: true
  },
  {
    id: 'otros', type: 'expense', name: 'Otros', icon: 'tag',
    color: '#64748B', bg: 'var(--slate-soft)',
    subconcepts: ['Varios', 'Regalo', 'Salud / Farmacia'],
    defaultAmounts: [10, 20, 35, 50]
  },
  {
    id: 'ahorro', type: 'savings', name: 'Ahorro', icon: 'shield',
    color: '#16A34A', bg: 'var(--green-soft)',
    subconcepts: ['Ahorro mensual', 'Fondo emergencia', 'Meta personal', 'Extra'],
    defaultAmounts: [100, 200, 300, 500]
  },
  {
    id: 'inversion', type: 'savings', name: 'Inversiones', icon: 'trend',
    color: '#5856D6', bg: 'var(--indigo-soft)',
    subconcepts: ['Fondos / ETFs', 'Acciones', 'Aportación mensual', 'Cripto'],
    defaultAmounts: [50, 100, 150, 300]
  },
  {
    id: 'nomina', type: 'income', name: 'Nómina', icon: 'briefcase',
    color: '#16A34A', bg: 'var(--green-soft)',
    subconcepts: ['Cobro nómina', 'Adelanto', 'Ajuste'],
    defaultAmounts: [1200, 1400, 1600, 1800],
    variableMonthly: true
  },
  {
    id: 'nomina_extra', type: 'income', name: 'Nómina extra', icon: 'sparkles',
    color: '#059669', bg: 'rgba(5, 150, 105, 0.13)',
    subconcepts: ['Paga extra', 'Bonus / Incentivo', 'Horas extra', 'Comisión'],
    defaultAmounts: [200, 400, 800, 1200]
  },
  {
    id: 'extra', type: 'income', name: 'Otros ingresos', icon: 'gift',
    color: '#0891B2', bg: 'var(--teal-soft)',
    subconcepts: ['Bizum / Devolución', 'Regalo', 'Venta', 'Extra'],
    defaultAmounts: [20, 50, 100, 200]
  }
];

const DEFAULT_GOALS = [
  { id: 'goal_piso', name: 'Entrada piso', icon: 'home', color: '#007AFF', bg: 'rgba(0, 122, 255, 0.12)', target: 25000, initialSaved: 0 },
  { id: 'goal_viaje', name: 'Viaje', icon: 'plane', color: '#0891B2', bg: 'var(--teal-soft)', target: 2000, initialSaved: 0 },
  { id: 'goal_obra', name: 'Obra / Reforma', icon: 'wrench', color: '#F97316', bg: 'var(--orange-soft)', target: 6000, initialSaved: 0 }
];

// Configuración pública de Supabase (segura en cliente gracias a RLS por user_id)
const SUPABASE_URL = 'https://etfiyozapjowwxsepgfo.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_koI4XDJrVMpcYUmOaUUumA_UEVogibh';
let sbClient = null;
let sbUser = null;
let sbSyncTimer = null;
let sbSyncStatus = 'offline'; // 'offline' | 'syncing' | 'synced' | 'error'
let sbApplyingRemote = false;

function pad2(n) { return String(n).padStart(2, '0'); }
function getMonthKey(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; }
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function parseMonthKey(key) {
  const [y, m] = key.split('-').map(Number);
  return { year: y, month: m - 1 };
}
function shiftMonthKey(key, delta) {
  const { year, month } = parseMonthKey(key);
  return getMonthKey(new Date(year, month + delta, 1));
}
function formatMonthLong(key) {
  const { year, month } = parseMonthKey(key);
  return `${MONTHS_ES[month]} ${year}`;
}
function formatMonthShort(key) {
  const { year, month } = parseMonthKey(key);
  return `${MONTHS_SHORT[month]} ${year}`;
}
function formatMoney(n) {
  if (state && state.privacyMode) return '•••• €';
  const val = Number(n) || 0;
  return `${val.toLocaleString('es-ES', {
    minimumFractionDigits: val % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  })} €`;
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createSampleData() {
  // Sin datos inventados: si no hay apuntes, no se muestra nada.
  return [];
}

function isLegacyDemoTx(t) {
  // Detecta exclusivamente los apuntes falsos exactos del ejemplo inicial
  const demoSignatures = new Set([
    'nomina|Nómina mensual|1450|',
    'nomina|Cobro nómina|1450|',
    'nomina|Cobro nómina|1520|',
    'casa|Aporte mensual|300|Dinero para casa',
    'ahorro|Ahorro mensual|250|',
    'ahorro|Ahorro mensual|150|',
    'ahorro|Ahorro mensual|100|',
    'inversion|Fondos / ETFs|100|Aportación automática',
    'deporte|Gimnasio / Cuota|39|',
    'suscripciones|Móvil / Fibra|25|',
    'ropa|Ropa|54|Sudadera',
    'comida|Supermercado|68|',
    'ocio|Salidas / Plan|42|Cena con amigos',
    'deporte|Material / Equipo|65|Zapatillas entreno',
    'ropa|Calzado|79|',
    'comida|Restaurante|34|',
    'ropa|Ropa|39.9|Camiseta básica'
  ]);
  const sig = `${t.categoryId}|${t.subconcept || ''}|${Number(t.amount)}|${t.note || ''}`;
  return demoSignatures.has(sig);
}

let state = {
  theme: 'auto',
  categories: structuredClone(DEFAULT_CATEGORIES),
  goals: structuredClone(DEFAULT_GOALS),
  portfolio: { assets: [], eurPerUsd: 0.92, lastRefresh: '' },
  transactions: [],
  customSubconcepts: {},
  skippedHabits: {}, // { 'YYYY-MM': ['habitKey', ...] }
  hiddenHabits: [], // ['habitKey', ...] eliminados de habituales
  forecastDays: {}, // { habitKey: 1..31 } día previsto editable para fijos (HBO, AECC, etc.)
  merchantRules: {}, // { normalizedConcept: { categoryId, type } } aprendizaje del importador
  lastSubByCat: {}, // { catId: 'subconcept' }
  uiLastTab: 'home',
  uiGoalsMode: 'goals', // 'goals' | 'invest'
  uiInvestLayout: 'grid', // 'grid' | 'list'
  uiLastMonth: '',
  privacyMode: false,
  cleanedDemoV10: false,
  sdccAddedV10: false,
  lastUsed: { type: 'expense', categoryId: 'casa', subconcept: 'Aporte mensual' },
  isDemoData: false
};

let ui = {
  activeTab: 'home',
  prevTab: 'home',
  currentMonth: getMonthKey(new Date()),
  openCats: new Set(['casa', 'ahorro']),
  openAssets: new Set(),
  investRange: 'total', // 'total' | 'ytd'
  pfChartRange: 'ytd', // '3m' | '6m' | 'ytd' | 'all'
  pfChartMode: 'total', // 'total' (con aportaciones) | 'organic' (sin aportaciones)
  selectedDonutId: '',
  selectedCatDonutId: '',
  investQuery: '',
  refreshingQuotes: false,
  filters: {
    type: 'all', // 'all' | 'expense' | 'savings' | 'income'
    categoryId: 'all',
    categoryIds: [], // multi-selección (ej. Nómina + Nómina extra)
    months: 6, // 3 | 6 | 12 | 'ytd'
    query: ''
  },
  catFilters: {
    mode: 'month', // 'month' | 'year' | '3m' | '6m' | '12m' | 'range' | 'compare'
    year: new Date().getFullYear(),
    fromMonth: '',
    toMonth: '',
    cmpA: '',
    cmpB: '',
    type: 'all', // 'all' | 'expense' | 'savings' | 'income'
    categoryIds: [], // multi-selección
    query: ''
  },
  addForm: {
    type: 'expense',
    categoryId: 'casa',
    subconcept: 'Aporte mensual',
    customSub: '',
    goalId: '',
    budgetMonth: '', // '' = auto (regla nómina), 'next' = mes siguiente, o 'YYYY-MM'
    photo: '', // base64 comprimido opcional
    amount: '',
    date: todayStr(),
    recurring: false,
    note: ''
  },
  pickerYear: new Date().getFullYear(),
  bubbleOpen: false,
  bubbleClosing: false,
  bubbleOpenedAt: 0,
  bubbleBlockUntil: 0,
  sheetOpen: false,
  sheetOnDone: null,
  toastTimer: null
};

// Normalize legacy emoji icons from v1 if present
function normalizeCategories(cats) {
  const mapById = new Map(DEFAULT_CATEGORIES.map(c => [c.id, c]));
  const normalized = cats.map(c => {
    if (!ICONS[c.icon] && mapById.has(c.id)) {
      const def = mapById.get(c.id);
      return { ...c, icon: def.icon, color: def.color, bg: def.bg };
    }
    if (!ICONS[c.icon]) return { ...c, icon: 'tag' };
    return c;
  });
  // Asegurar Mascota, Nómina variable y Nómina extra sin borrar datos guardados
  if (!normalized.some(c => c.id === 'mascota')) {
    const petDef = mapById.get('mascota');
    const sportIdx = normalized.findIndex(c => c.id === 'deporte');
    if (sportIdx >= 0) normalized.splice(sportIdx + 1, 0, structuredClone(petDef));
    else normalized.push(structuredClone(petDef));
  }
  const nom = normalized.find(c => c.id === 'nomina');
  if (nom) {
    nom.name = 'Nómina';
    nom.variableMonthly = true;
  }
  if (!normalized.some(c => c.id === 'nomina_extra')) {
    const extraDef = mapById.get('nomina_extra');
    const nomIdx = normalized.findIndex(c => c.id === 'nomina');
    if (nomIdx >= 0) normalized.splice(nomIdx + 1, 0, structuredClone(extraDef));
    else normalized.push(structuredClone(extraDef));
  }
  if (!normalized.some(c => c.id === 'gasto_ahorros')) {
    const gaDef = mapById.get('gasto_ahorros');
    const othIdx = normalized.findIndex(c => c.id === 'otros');
    if (othIdx >= 0) normalized.splice(othIdx, 0, structuredClone(gaDef));
    else normalized.push(structuredClone(gaDef));
  }
  const ga = normalized.find(c => c.id === 'gasto_ahorros');
  if (ga) ga.fromSavings = true;
  return normalized;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = {
        ...state,
        ...parsed,
        categories: Array.isArray(parsed.categories) && parsed.categories.length
          ? normalizeCategories(parsed.categories)
          : structuredClone(DEFAULT_CATEGORIES),
        goals: Array.isArray(parsed.goals) && parsed.goals.length
          ? parsed.goals
          : structuredClone(DEFAULT_GOALS),
        portfolio: parsed.portfolio && Array.isArray(parsed.portfolio.assets)
          ? {
              assets: parsed.portfolio.assets,
              eurPerUsd: Number(parsed.portfolio.eurPerUsd) || 0.92,
              lastRefresh: parsed.portfolio.lastRefresh || '',
              lastSession: parsed.portfolio.lastSession || '',
              yearStartBase: Number(parsed.portfolio.yearStartBase) || 0,
              history: Array.isArray(parsed.portfolio.history) ? parsed.portfolio.history : []
            }
          : { assets: [], eurPerUsd: 0.92, lastRefresh: '', lastSession: '', history: [] },
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        customSubconcepts: parsed.customSubconcepts || {},
        hiddenHabits: Array.isArray(parsed.hiddenHabits) ? parsed.hiddenHabits : [],
        forecastDays: parsed.forecastDays && typeof parsed.forecastDays === 'object' ? parsed.forecastDays : {},
        merchantRules: parsed.merchantRules && typeof parsed.merchantRules === 'object' ? parsed.merchantRules : {},
        lastUsed: parsed.lastUsed || state.lastUsed
      };
      // Migración única v10: limpiar los datos falsos de ejemplo y añadir San Diego Comic Con Málaga
      let changed = false;
      if (!state.cleanedDemoV10) {
        if (state.isDemoData) {
          state.transactions = state.transactions.filter(t => !isLegacyDemoTx(t));
          state.isDemoData = false;
        }
        state.cleanedDemoV10 = true;
        changed = true;
      }
      if (!state.sdccAddedV10) {
        state.sdccAddedV10 = true;
        changed = true;
      }
      if (changed) saveState();
    } else {
      state.transactions = [];
      state.goals = structuredClone(DEFAULT_GOALS);
      state.isDemoData = false;
      state.cleanedDemoV10 = true;
      state.sdccAddedV10 = true;
      saveState();
    }
  } catch {
    state.transactions = [];
    state.goals = structuredClone(DEFAULT_GOALS);
    state.isDemoData = false;
  }
  ui.addForm.type = state.lastUsed.type || 'expense';
  ui.addForm.categoryId = state.lastUsed.categoryId || 'casa';
  ui.addForm.subconcept = state.lastUsed.subconcept || '';
  if (state.uiLastTab && ['home', 'categories', 'goals', 'history', 'add'].includes(state.uiLastTab)) {
    ui.activeTab = state.uiLastTab;
  }
  if (state.uiLastMonth && /^\d{4}-\d{2}$/.test(state.uiLastMonth)) {
    ui.currentMonth = state.uiLastMonth;
  }
  applyTheme();
}

function saveState() {
  state._updatedAt = new Date().toISOString();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  if (sbUser && !sbApplyingRemote) {
    scheduleCloudPush();
  }
}

function initSupabase() {
  try {
    if (!window.supabase || !window.supabase.createClient) return;
    sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    sbClient.auth.getSession().then(({ data }) => {
      sbUser = data && data.session ? data.session.user : null;
      if (sbUser) {
        sbSyncStatus = 'synced';
        syncWithCloud('auto');
      }
      if (ui.activeTab === 'history') renderHistory();
    }).catch(() => {});
    sbClient.auth.onAuthStateChange((_event, session) => {
      const nextUser = session ? session.user : null;
      const changed = (nextUser && nextUser.id) !== (sbUser && sbUser.id);
      sbUser = nextUser;
      sbSyncStatus = sbUser ? 'synced' : 'offline';
      if (changed && sbUser) syncWithCloud('auto');
      if (ui.activeTab === 'history') renderHistory();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && sbUser) {
        syncWithCloud('pull');
      }
    });
  } catch {}
}

function scheduleCloudPush() {
  clearTimeout(sbSyncTimer);
  sbSyncTimer = setTimeout(() => { pushStateToCloud(false); }, 1100);
}

async function pushStateToCloud(notify = false) {
  if (!sbClient || !sbUser) return false;
  sbSyncStatus = 'syncing';
  try {
    const cleanPayload = { ...state, _updatedAt: state._updatedAt || new Date().toISOString() };
    const { error } = await sbClient
      .from('user_app_state')
      .upsert({ user_id: sbUser.id, data: cleanPayload, updated_at: cleanPayload._updatedAt }, { onConflict: 'user_id' });
    if (error) throw error;
    sbSyncStatus = 'synced';
    if (notify) showToast('Subido a tu nube privada');
    if (ui.activeTab === 'history') renderHistory();
    return true;
  } catch {
    sbSyncStatus = 'error';
    if (notify) showToast('No se pudo subir · se guardó en local');
    return false;
  }
}

async function syncWithCloud(mode = 'auto') {
  if (!sbClient || !sbUser) return;
  sbSyncStatus = 'syncing';
  try {
    const { data: row, error } = await sbClient
      .from('user_app_state')
      .select('data, updated_at')
      .eq('user_id', sbUser.id)
      .maybeSingle();
    if (error) throw error;

    const localHasData = (state.transactions && state.transactions.length > 0) ||
      (state.portfolio && state.portfolio.assets && state.portfolio.assets.length > 0);
    const remoteData = row && row.data && typeof row.data === 'object' ? row.data : null;
    const remoteTime = row && row.updated_at ? new Date(row.updated_at).getTime() : 0;
    const localTime = state._updatedAt ? new Date(state._updatedAt).getTime() : 0;

    if (mode === 'push') {
      await pushStateToCloud(true);
      return;
    }
    if (mode === 'pull') {
      if (remoteData && (remoteTime > localTime || !localHasData)) {
        applyRemoteState(remoteData, row.updated_at);
        showToast('Actualizado desde tu nube');
      } else {
        sbSyncStatus = 'synced';
      }
      return;
    }
    // Modo auto: si nube está vacía y local tiene datos -> sube; si nube es más nueva -> baja
    if (!remoteData && localHasData) {
      await pushStateToCloud(false);
      showToast('Tus datos ya están guardados en tu nube');
    } else if (remoteData && (remoteTime > localTime || !localHasData)) {
      applyRemoteState(remoteData, row.updated_at);
      showToast('Datos sincronizados desde tu nube');
    } else if (localHasData && localTime > remoteTime) {
      await pushStateToCloud(false);
    } else {
      sbSyncStatus = 'synced';
    }
  } catch {
    sbSyncStatus = 'error';
  }
}

function applyRemoteState(remoteData, updatedAt) {
  sbApplyingRemote = true;
  try {
    state = {
      ...state,
      ...remoteData,
      categories: Array.isArray(remoteData.categories) && remoteData.categories.length
        ? normalizeCategories(remoteData.categories)
        : state.categories,
      goals: Array.isArray(remoteData.goals) && remoteData.goals.length
        ? remoteData.goals
        : state.goals,
      portfolio: remoteData.portfolio && Array.isArray(remoteData.portfolio.assets)
        ? remoteData.portfolio
        : state.portfolio,
      transactions: Array.isArray(remoteData.transactions) ? remoteData.transactions : [],
      _updatedAt: updatedAt || remoteData._updatedAt || new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    applyTheme();
    renderHeader();
    renderActiveView();
    sbSyncStatus = 'synced';
  } finally {
    sbApplyingRemote = false;
  }
}

function openCloudAuthSheet() {
  if (!sbClient) {
    showToast('Sin conexión con Supabase');
    return;
  }
  if (sbUser) {
    openSheet('Tu nube privada', `
      <div class="imp-summary" style="flex-direction:column; align-items:stretch; gap:4px">
        <span style="font-size:11.5px; color:var(--text-secondary)">Conectado como:</span>
        <strong style="color:var(--green)">${escapeHtml(sbUser.email || '')}</strong>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap">
        <button type="button" class="primary-btn" id="sb-push-now" style="height:48px; flex:1">Subir ahora</button>
        <button type="button" class="primary-btn" id="sb-pull-now" style="height:48px; flex:1; background:var(--fill); color:var(--text); box-shadow:none">Bajar ahora</button>
      </div>
      <button type="button" class="primary-btn danger" id="sb-signout">Cerrar sesión</button>
    `, (body) => {
      body.querySelector('#sb-push-now').addEventListener('click', async () => {
        await pushStateToCloud(true);
        closeSheet(false);
      });
      body.querySelector('#sb-pull-now').addEventListener('click', async () => {
        await syncWithCloud('pull');
        closeSheet(false);
      });
      body.querySelector('#sb-signout').addEventListener('click', async () => {
        await sbClient.auth.signOut();
        sbUser = null;
        sbSyncStatus = 'offline';
        closeSheet(false);
        renderHistory();
        showToast('Sesión cerrada');
      });
    });
    return;
  }

  let authMode = 'login';
  const draw = () => {
    openSheet(authMode === 'login' ? 'Entrar en tu nube' : 'Crear cuenta privada', `
      <div class="segmented two" style="margin-bottom:4px">
        <button type="button" class="seg-btn ${authMode === 'login' ? 'active' : ''}" id="sb-tab-in">Iniciar sesión</button>
        <button type="button" class="seg-btn ${authMode === 'signup' ? 'active' : ''}" id="sb-tab-up">Crear cuenta</button>
      </div>
      <div class="bubble-grid">
        <div class="bubble-trigger">
          <span class="bt-caption">Correo</span>
          <input type="email" id="sb-email" class="bt-input" placeholder="tu@correo.com" autocomplete="email">
        </div>
        <div class="bubble-trigger">
          <span class="bt-caption">Contraseña</span>
          <input type="password" id="sb-pass" class="bt-input" placeholder="Mín. 6 caracteres" autocomplete="${authMode === 'login' ? 'current-password' : 'new-password'}">
        </div>
      </div>
      <button type="button" class="primary-btn" id="sb-submit">${authMode === 'login' ? 'Entrar y sincronizar' : 'Crear cuenta'}</button>
      <p style="font-size:11.5px; color:var(--text-tertiary); text-align:center">Tus datos están protegidos por usuario (RLS). Nadie con el enlace puede ver tu cuenta.</p>
    `, (body) => {
      body.querySelector('#sb-tab-in').addEventListener('click', () => { authMode = 'login'; draw(); });
      body.querySelector('#sb-tab-up').addEventListener('click', () => { authMode = 'signup'; draw(); });
      body.querySelector('#sb-submit').addEventListener('click', async () => {
        const email = (body.querySelector('#sb-email').value || '').trim();
        const password = body.querySelector('#sb-pass').value || '';
        if (!email || password.length < 6) {
          showToast('Pon correo válido y contraseña de 6+ caracteres');
          return;
        }
        const btn = body.querySelector('#sb-submit');
        btn.textContent = 'Conectando…';
        try {
          if (authMode === 'signup') {
            const { data, error } = await sbClient.auth.signUp({ email, password });
            if (error) throw error;
            if (data && data.session) {
              sbUser = data.session.user;
              await syncWithCloud('auto');
              closeSheet(false);
              showToast('Cuenta creada y sincronizada');
            } else {
              closeSheet(false);
              showToast('Revisa tu correo para confirmar la cuenta');
            }
          } else {
            const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
            if (error) throw error;
            sbUser = data.user;
            await syncWithCloud('auto');
            closeSheet(false);
            showToast('Sesión iniciada');
          }
          renderHistory();
        } catch (err) {
          btn.textContent = authMode === 'login' ? 'Entrar y sincronizar' : 'Crear cuenta';
          showToast(err && err.message ? err.message.slice(0, 48) : 'Error de autenticación');
        }
      });
    });
  };
  draw();
}

function applyTheme() {
  const root = document.documentElement;
  if (state.theme === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', state.theme);
  const meta = document.getElementById('meta-theme-color');
  if (meta) {
    const isDark = state.theme === 'dark' ||
      (state.theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    meta.setAttribute('content', isDark ? '#07090F' : '#EEF1F8');
  }
}

function getCat(id) {
  return state.categories.find(c => c.id === id) || state.categories[0];
}
function getGoal(id) {
  return state.goals.find(g => g.id === id) || null;
}
function getGoalBreakdown(goalId) {
  const g = getGoal(goalId);
  if (!g) return { available: 0, contributed: 0, spentFromSavings: 0, spentDirect: 0, spentTotal: 0, covered: 0, remaining: 0, pct: 0, movements: [] };
  let contributed = 0, spentFromSavings = 0, spentDirect = 0;
  const movements = [];
  for (const t of state.transactions) {
    if (t.goalId !== goalId) continue;
    const amt = Number(t.amount) || 0;
    if (t.type === 'savings') contributed += amt;
    else if (isFromSavingsCat(t.categoryId)) spentFromSavings += amt;
    else if (t.type === 'expense') spentDirect += amt;
    movements.push(t);
  }
  movements.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const initial = Number(g.initialSaved) || 0;
  const available = initial + contributed - spentFromSavings;
  const spentTotal = spentFromSavings + spentDirect;
  const covered = available + spentTotal;
  const target = Math.max(1, Number(g.target) || 1);
  const remaining = Math.max(0, target - covered);
  const pct = Math.min(100, Math.round((covered / target) * 100));
  return { available, contributed, spentFromSavings, spentDirect, spentTotal, covered, remaining, pct, target, movements };
}
function getGoalSaved(goalId) {
  return getGoalBreakdown(goalId).available;
}
function isFromSavingsCat(catId) {
  const c = getCat(catId);
  return !!(c && (c.fromSavings || c.id === 'gasto_ahorros'));
}
function getCatsByType(type) {
  return state.categories.filter(c => c.type === type);
}
function getSubconceptsForCat(catId) {
  const cat = getCat(catId);
  const base = cat ? (cat.subconcepts || []) : [];
  const learned = state.customSubconcepts[catId] || [];
  const fromTx = state.transactions.filter(t => t.categoryId === catId && t.subconcept).map(t => t.subconcept);
  return [...new Set([...base, ...learned, ...fromTx])];
}
// Regla de ciclo de nómina:
// Si hay una Nómina cobrada a partir del día 20 de un mes M (ej. 30 Dic),
// esa nómina Y todo lo que entre en esa fecha o después en M cuenta para M+1 (ej. Ene).
function getPaydayCutoffForMonth(monthKey) {
  let earliest = null;
  for (const t of state.transactions) {
    if (t.categoryId !== 'nomina' || !t.date) continue;
    if (t.date.slice(0, 7) !== monthKey) continue;
    const day = Number(t.date.slice(8, 10));
    if (day >= 20) {
      if (!earliest || t.date < earliest) earliest = t.date;
    }
  }
  return earliest;
}

function getTxMonth(t) {
  if (!t) return '';
  if (t.budgetMonth) return t.budgetMonth;
  const dateStr = t.date || '';
  const dm = dateStr.slice(0, 7);
  if (!dm) return '';
  const payday = getPaydayCutoffForMonth(dm);
  if (payday && dateStr >= payday) {
    return shiftMonthKey(dm, 1);
  }
  return dm;
}
function getMonthTx(monthKey) {
  return state.transactions
    .filter(t => getTxMonth(t) === monthKey)
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.id.localeCompare(a.id));
}
function getMonthTotals(monthKey) {
  const list = getMonthTx(monthKey);
  let income = 0, expense = 0, savings = 0, spentFromSavings = 0;
  for (const t of list) {
    const amt = Number(t.amount) || 0;
    if (t.type === 'income') income += amt;
    else if (t.type === 'savings') savings += amt;
    else if (isFromSavingsCat(t.categoryId)) spentFromSavings += amt;
    else expense += amt;
  }
  return {
    income,
    expense,
    savings: savings - spentFromSavings,
    grossSavings: savings,
    spentFromSavings,
    balance: income - expense - savings
  };
}

function isHabitSkipped(monthKey, habitKey) {
  const list = state.skippedHabits && state.skippedHabits[monthKey];
  return Array.isArray(list) && list.includes(habitKey);
}
function toggleSkipHabit(monthKey, habitKey, skip) {
  if (!state.skippedHabits) state.skippedHabits = {};
  const list = Array.isArray(state.skippedHabits[monthKey]) ? state.skippedHabits[monthKey] : [];
  if (skip) {
    if (!list.includes(habitKey)) list.push(habitKey);
    state.skippedHabits[monthKey] = list;
  } else {
    state.skippedHabits[monthKey] = list.filter(k => k !== habitKey);
  }
  saveState();
}

function openEditHabitSheet(habit) {
  const cat = getCat(habit.categoryId);
  const saveHabit = () => {
    const body = document.getElementById('sheet-body');
    const newName = (body.querySelector('#h-name').value || '').trim();
    const newAmt = parseFloat(String(body.querySelector('#h-amount').value).replace(',', '.'));
    if (!newName) { showToast('Escribe un nombre'); return false; }
    // Actualiza el concepto y el importe sugerido en sus movimientos recurrentes
    state.transactions.forEach(t => {
      const k = `${t.categoryId}__${(t.subconcept || '').trim().toLowerCase()}`;
      if (k === habit.key) {
        t.subconcept = newName;
        if (newAmt > 0 && t.recurring) t.amount = newAmt;
      }
    });
    saveState();
    renderActiveView();
    showToast('Habitual actualizado');
    return true;
  };

  openSheet('Editar habitual', `
    <div class="bubble-grid">
      <div class="bubble-trigger">
        <div class="bt-left" style="flex:1">
          ${renderIconBox(cat, 'sm')}
          <input type="text" id="h-name" class="bt-input" style="text-align:left" value="${escapeHtml(habit.subconcept)}">
        </div>
      </div>
      <div class="bubble-trigger">
        <span class="bt-caption">Importe habitual (€)</span>
        <input type="number" inputmode="decimal" step="0.01" id="h-amount" class="bt-input" style="font-weight:700; color:var(--accent)" value="${habit.suggestedAmount}">
      </div>
    </div>
    <button type="button" class="primary-btn" id="h-skip-month" style="background:var(--fill); color:var(--text); box-shadow:none">Saltar solo este mes (0 €)</button>
    <button type="button" class="primary-btn danger" id="h-delete-habit">Eliminar de habituales</button>
  `, (body) => {
    body.querySelector('#h-skip-month').addEventListener('click', () => {
      toggleSkipHabit(ui.currentMonth, habit.key, true);
      closeSheet(false);
      renderActiveView();
      showToast('Saltado este mes (0 €)');
    });
    body.querySelector('#h-delete-habit').addEventListener('click', () => {
      if (!Array.isArray(state.hiddenHabits)) state.hiddenHabits = [];
      if (!state.hiddenHabits.includes(habit.key)) state.hiddenHabits.push(habit.key);
      state.transactions.forEach(t => {
        const k = `${t.categoryId}__${(t.subconcept || '').trim().toLowerCase()}`;
        if (k === habit.key) t.recurring = false;
      });
      saveState();
      closeSheet(false);
      renderActiveView();
      showToast(`"${habit.subconcept}" eliminado de habituales`);
    });
  }, saveHabit);
}

// Comprueba si un comercio es una compra puntual de tienda (NO debe marcarse solo como recibo habitual)
function isSporadicMerchant(categoryId, subconcept) {
  const norm = stripAccents(subconcept || '');
  const shopWords = /(farmacia|decathlon|sprinter|fnac|norma|comic|planeta|panini|steam|playstation|nintendo|xbox|zara|primark|pull|bershka|stradivarius|mango|uniqlo|h&m|zalando|shein|amazon|mercadona|carrefour|lidl|aldi|alcampo|eroski|consum|dia |supermerc|restaur|bar |cafe|granier|mcdonald|burger|kfc|glovo|uber|cabify|repsol|cepsa|galp|shell|plenoil|petroprix|gasolin|tiendanimal|kiwoko|zooplus|el corte ingles|ikea|leroy|media\s?markt|pccomp)/;
  if (shopWords.test(norm)) return true;
  if (['ropa', 'deporte', 'comida', 'ocio', 'mascota', 'transporte', 'otros'].includes(categoryId)) return true;
  return false;
}

function isConsistentAmount(amounts) {
  if (!amounts || amounts.length < 2) return false;
  const nums = amounts.map(Number).filter(n => n > 0);
  if (nums.length < 2) return false;
  const avg = nums.reduce((s, x) => s + x, 0) / nums.length;
  // Consideramos importe "fijo/previsible" si la desviación máxima respecto a la media es <= 22%
  return nums.every(n => Math.abs(n - avg) / avg <= 0.22);
}

// ==========================================================
// MOTOR DE APRENDIZAJE
// ==========================================================
function computeLearnedHabits(targetMonth) {
  const groups = new Map();
  for (const t of state.transactions) {
    const key = `${t.categoryId}__${(t.subconcept || '').trim().toLowerCase()}`;
    if (!groups.has(key)) {
      groups.set(key, {
        key, type: t.type, categoryId: t.categoryId,
        subconcept: t.subconcept || getCat(t.categoryId).name,
        amounts: [], months: new Set(), explicitRecurring: false
      });
    }
    const g = groups.get(key);
    g.amounts.push(Number(t.amount) || 0);
    const tmk = getTxMonth(t);
    if (tmk) g.months.add(tmk);
    if (t.recurring) g.explicitRecurring = true;
  }

  const currentKeys = new Set(
    getMonthTx(targetMonth).map(t => `${t.categoryId}__${(t.subconcept || '').trim().toLowerCase()}`)
  );

  const hiddenSet = new Set(Array.isArray(state.hiddenHabits) ? state.hiddenHabits : []);
  const habits = [];
  for (const g of groups.values()) {
    if (hiddenSet.has(g.key)) continue;
    const isBillCat = ['suscripciones', 'casa', 'ahorro', 'inversion', 'nomina'].includes(g.categoryId);
    const sporadic = isSporadicMerchant(g.categoryId, g.subconcept);
    const consistent = isConsistentAmount(g.amounts);
    // Solo consideramos habitual si:
    // - Lo marcaste tú como recurrente, O
    // - Es una categoría de recibo/fijo con >= 2 meses y monto parecido, O
    // - NO es tienda puntual y aparece en >= 3 meses distintos con monto casi idéntico
    const autoHabit = !sporadic && (
      (isBillCat && g.months.size >= 2 && consistent) ||
      (g.months.size >= 3 && consistent)
    );
    if (!g.explicitRecurring && !autoHabit) continue;
    const freq = new Map();
    for (const a of g.amounts) freq.set(a, (freq.get(a) || 0) + 1);
    let suggestedAmount = g.amounts[g.amounts.length - 1];
    let best = 0;
    for (const [val, cnt] of freq.entries()) {
      if (cnt >= best) { best = cnt; suggestedAmount = val; }
    }
    habits.push({
      ...g,
      suggestedAmount,
      monthCount: g.months.size,
      addedThisMonth: currentKeys.has(g.key),
      skippedThisMonth: isHabitSkipped(targetMonth, g.key)
    });
  }

  return habits.sort((a, b) => {
    const aDone = a.addedThisMonth || a.skippedThisMonth;
    const bDone = b.addedThisMonth || b.skippedThisMonth;
    if (aDone !== bDone) return aDone ? 1 : -1;
    if (a.explicitRecurring !== b.explicitRecurring) return a.explicitRecurring ? -1 : 1;
    return b.monthCount - a.monthCount;
  });
}

// Previsión inteligente de cobros (mensuales, trimestrales y anuales como seguro del coche)
// NO crea apuntes falsos: solo predice y se auto-marca como "Verificado ✓" al llegar tu extracto real.
function computeForecastForMonth(targetMonth) {
  const { year: tYear, month: tMonthIdx } = parseMonthKey(targetMonth);
  const annualKeywords = /(seguro|itv|impuesto|ibi|circulacion|anual|asociacion|cancer|aecc|ong|prime|dominio|matricula|revision|colegio|federacion)/;
  const hiddenSet = new Set(Array.isArray(state.hiddenHabits) ? state.hiddenHabits : []);
  const groups = new Map();

  for (const t of state.transactions) {
    if (t.type !== 'expense') continue;
    const key = `${t.categoryId}__${stripAccents(t.subconcept || '').trim()}`;
    if (hiddenSet.has(key)) continue;
    if (!groups.has(key)) {
      groups.set(key, {
        key,
        categoryId: t.categoryId,
        subconcept: t.subconcept || getCat(t.categoryId).name,
        entries: []
      });
    }
    groups.get(key).entries.push(t);
  }

  const currentMonthKeys = new Set(
    getMonthTx(targetMonth)
      .filter(t => t.type === 'expense')
      .map(t => `${t.categoryId}__${stripAccents(t.subconcept || '').trim()}`)
  );

  const forecasts = [];
  for (const g of groups.values()) {
    const sorted = g.entries.slice().sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const distinctMonths = [...new Set(sorted.map(t => (t.date || '').slice(0, 7)).filter(Boolean))];
    const normName = stripAccents(g.subconcept);
    const hasAnnualWord = annualKeywords.test(normName);
    const hasExplicitRec = sorted.some(t => t.recurring);
    const isBillCat = ['suscripciones', 'casa'].includes(g.categoryId);
    const sporadic = isSporadicMerchant(g.categoryId, g.subconcept);
    const amounts = sorted.map(t => Number(t.amount) || 0);
    const consistent = isConsistentAmount(amounts);

    // Ignorar compras puntuales de tiendas (Farmacia, Decathlon, Fnac, Norma, Steam…) salvo que tú las marques fijas
    if (!hasExplicitRec && !hasAnnualWord && sporadic) continue;

    let cadence = null;
    if (distinctMonths.length >= 2) {
      // Comprobar intervalo medio en meses entre cobros + consistencia de importe
      const monthNums = distinctMonths.map(mk => {
        const p = parseMonthKey(mk);
        return p.year * 12 + p.month;
      }).sort((a, b) => a - b);
      const gaps = [];
      for (let i = 1; i < monthNums.length; i++) gaps.push(monthNums[i] - monthNums[i - 1]);
      const avgGap = gaps.reduce((s, x) => s + x, 0) / gaps.length;

      const minMonths = (hasExplicitRec || isBillCat) ? 2 : 3;
      if (distinctMonths.length >= minMonths && avgGap <= 1.45 && (hasExplicitRec || consistent)) {
        cadence = 'Mensual';
      } else if (distinctMonths.length >= 2 && avgGap >= 2.6 && avgGap <= 3.5 && (hasExplicitRec || consistent)) {
        const lastNum = monthNums[monthNums.length - 1];
        const targetNum = tYear * 12 + tMonthIdx;
        if (Math.abs((targetNum - lastNum) % 3) === 0 && targetNum >= lastNum) cadence = 'Trimestral';
      } else if (avgGap >= 11 && avgGap <= 13) {
        const lastM = parseMonthKey(distinctMonths[distinctMonths.length - 1]).month;
        if (lastM === tMonthIdx) cadence = 'Anual';
      }
    } else if (distinctMonths.length === 1 && hasAnnualWord) {
      const prev = parseMonthKey(distinctMonths[0]);
      if (prev.month === tMonthIdx && prev.year < tYear) {
        cadence = 'Anual';
      }
    }

    if (!cadence) continue;

    // Día previsto: si lo fijaste manualmente lo respetamos; si no, mediana histórica
    const days = sorted.map(t => Number((t.date || '').slice(8, 10))).filter(d => d >= 1 && d <= 31).sort((a, b) => a - b);
    const autoDay = days.length ? days[Math.floor(days.length / 2)] : 1;
    const customDay = state.forecastDays && Number(state.forecastDays[g.key]);
    const expectedDay = (customDay >= 1 && customDay <= 31) ? customDay : autoDay;
    // Importe previsto: último valor cobrado
    const expectedAmount = Number(sorted[sorted.length - 1].amount) || 0;
    const paidThisMonth = currentMonthKeys.has(g.key);
    const skipped = isHabitSkipped(targetMonth, g.key);

    forecasts.push({
      key: g.key,
      categoryId: g.categoryId,
      subconcept: g.subconcept,
      cadence,
      expectedDay,
      expectedAmount,
      paidThisMonth,
      skipped
    });
  }

  return forecasts.sort((a, b) => a.expectedDay - b.expectedDay);
}

function getSmartAmountsForCategory(catId) {
  const cat = getCat(catId);
  const freq = new Map();
  for (const t of state.transactions) {
    if (t.categoryId !== catId) continue;
    const a = Number(t.amount);
    if (a > 0) freq.set(a, (freq.get(a) || 0) + 1);
  }
  const learned = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([value]) => ({ value, learned: true }));
  const seen = new Set(learned.map(x => x.value));
  const defaults = (cat.defaultAmounts || [10, 20, 50, 100])
    .filter(v => !seen.has(v))
    .slice(0, Math.max(0, 4 - learned.length))
    .map(value => ({ value, learned: false }));
  return [...learned, ...defaults];
}

function getCategoryAverage(catId) {
  const byMonth = new Map();
  for (const t of state.transactions) {
    if (t.categoryId !== catId) continue;
    const mk = getTxMonth(t);
    byMonth.set(mk, (byMonth.get(mk) || 0) + (Number(t.amount) || 0));
  }
  if (!byMonth.size) return 0;
  let sum = 0;
  for (const v of byMonth.values()) sum += v;
  return sum / byMonth.size;
}

// ==========================================================
// FLOATING BUBBLE PICKER (Zero native <select>!)
// ==========================================================
function openBubblePicker({ title, options, selected, chips = false, onSelect }) {
  const backdrop = document.getElementById('bubble-backdrop');
  const pop = document.getElementById('bubble-popover');
  const header = document.getElementById('bubble-header');
  const list = document.getElementById('bubble-list');

  header.innerHTML = `<span>${escapeHtml(title)}</span>`;
  list.className = `bubble-list ${chips ? 'grid-chips' : ''}`;
  list.innerHTML = options.map((opt, idx) => {
    const isSel = opt.value === selected;
    if (chips) {
      return `
        <button class="bubble-option chip ${isSel ? 'selected' : ''}" data-idx="${idx}">
          ${escapeHtml(opt.label)}
        </button>
      `;
    }
    return `
      <button class="bubble-option ${isSel ? 'selected' : ''}" data-idx="${idx}">
        ${opt.iconHtml || ''}
        <div class="bubble-option-label">
          <span>${escapeHtml(opt.label)}</span>
          ${opt.sub ? `<span class="bubble-option-sub">${escapeHtml(opt.sub)}</span>` : ''}
        </div>
        ${isSel ? `<div class="bubble-check">${iconSvg('check', 13, 3)}</div>` : ''}
      </button>
    `;
  }).join('');

  list.querySelectorAll('.bubble-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (ui.bubbleClosing || Date.now() < ui.bubbleOpenedAt + 140) return;
      const chosen = options[Number(btn.dataset.idx)];
      ui.bubbleClosing = true;
      ui.bubbleBlockUntil = Date.now() + 340;
      closeBubblePicker();
      if (onSelect) {
        setTimeout(() => onSelect(chosen.value), 35);
      }
    });
  });

  ui.bubbleClosing = false;
  ui.bubbleOpenedAt = Date.now();
  backdrop.hidden = false;
  pop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add('open');
    pop.classList.add('open');
  });
  ui.bubbleOpen = true;
}

function closeBubblePicker() {
  const backdrop = document.getElementById('bubble-backdrop');
  const pop = document.getElementById('bubble-popover');
  const list = document.getElementById('bubble-list');
  const header = document.getElementById('bubble-header');
  backdrop.classList.remove('open');
  pop.classList.remove('open');
  // Limpiamos opciones al instante para que nunca queden botones fantasma clicables
  list.innerHTML = '';
  header.innerHTML = '';
  backdrop.hidden = true;
  pop.hidden = true;
  ui.bubbleOpen = false;
  ui.bubbleClosing = false;
}

// ==========================================================
// TOAST & GLASS SHEET
// ==========================================================
function showToast(msg, actionLabel, onAction) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  const btn = document.getElementById('toast-action');
  msgEl.textContent = msg;
  if (actionLabel && onAction) {
    btn.textContent = actionLabel;
    btn.hidden = false;
    btn.onclick = () => { onAction(); hideToast(); };
  } else {
    btn.hidden = true;
    btn.onclick = null;
  }
  toast.classList.add('show');
  clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(hideToast, actionLabel ? 4200 : 2500);
}

function hideToast() { document.getElementById('toast').classList.remove('show'); }

function openSheet(title, html, onReady, onDone = null) {
  const backdrop = document.getElementById('sheet-backdrop');
  const sheet = document.getElementById('bottom-sheet');
  document.getElementById('sheet-title').textContent = title;
  document.getElementById('sheet-body').innerHTML = html;
  ui.sheetOnDone = onDone;
  backdrop.hidden = false;
  sheet.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add('open');
    sheet.classList.add('open');
  });
  ui.sheetOpen = true;
  if (onReady) onReady(document.getElementById('sheet-body'));
}

function closeSheet(triggerDone = false) {
  if (triggerDone && typeof ui.sheetOnDone === 'function') {
    const fn = ui.sheetOnDone;
    const result = fn();
    if (result === false) return; // validación fallida, mantenemos abierto
  }
  ui.sheetOnDone = null;
  const backdrop = document.getElementById('sheet-backdrop');
  const sheet = document.getElementById('bottom-sheet');
  backdrop.classList.remove('open');
  sheet.classList.remove('open');
  ui.sheetOpen = false;
  setTimeout(() => {
    if (!ui.sheetOpen) {
      backdrop.hidden = true;
      sheet.hidden = true;
    }
  }, 280);
}

// ==========================================================
// NAV & HEADER
// ==========================================================
const TAB_META = {
  home: { title: 'Resumen', kicker: 'Mis finanzas' },
  categories: { title: 'Apartados', kicker: 'Desplegables' },
  goals: { title: 'Metas', kicker: 'Objetivos de ahorro' },
  add: { title: 'Añadir', kicker: 'Rápido y sencillo' },
  history: { title: 'Evolución', kicker: 'Filtros y análisis' }
};

function updatePrivacyIcon() {
  const btn = document.getElementById('privacy-toggle');
  const svg = document.getElementById('eye-icon-svg');
  if (!btn || !svg) return;
  const hidden = !!state.privacyMode;
  btn.classList.toggle('active', hidden);
  svg.innerHTML = hidden
    ? '<path d="M9.9 4.2A10.9 10.9 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.2 3.2"/><path d="M6.6 6.6A18.3 18.3 0 0 0 2 12s3.5 8 10 8a10.4 10.4 0 0 0 5.4-1.6"/><line x1="2" y1="2" x2="22" y2="22"/>'
    : '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>';
}

function renderHeader() {
  const meta = TAB_META[ui.activeTab] || TAB_META.home;
  if (ui.activeTab === 'goals' && state.uiGoalsMode === 'invest') {
    document.getElementById('page-title').textContent = 'Inversiones';
    document.getElementById('header-kicker').textContent = 'Acciones y ETFs';
  } else {
    document.getElementById('page-title').textContent = meta.title;
    document.getElementById('header-kicker').textContent = meta.kicker;
  }
  document.getElementById('current-month-label').textContent = formatMonthShort(ui.currentMonth);
  const capsule = document.getElementById('header-month-capsule');
  if (capsule) capsule.hidden = ui.activeTab !== 'home';
  updatePrivacyIcon();
}

function compressImageFile(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 900;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.62);
      callback(dataUrl);
    };
    img.onerror = () => showToast('No se pudo leer la imagen');
    img.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

function openPhotoLightbox(dataUrl) {
  if (!dataUrl) return;
  const existing = document.getElementById('photo-lightbox');
  if (existing) existing.remove();
  const wrap = document.createElement('div');
  wrap.id = 'photo-lightbox';
  wrap.className = 'photo-lightbox';
  wrap.innerHTML = `<img src="${dataUrl}" alt="Ticket adjunto"><button type="button" class="sheet-close" id="lb-close">Cerrar</button>`;
  document.body.appendChild(wrap);
  const close = () => wrap.remove();
  wrap.addEventListener('click', (e) => { if (e.target === wrap || e.target.id === 'lb-close') close(); });
}

function switchTab(tab) {
  if (ui.activeTab !== 'add' && tab === 'add') ui.prevTab = ui.activeTab;
  ui.activeTab = tab;
  state.uiLastTab = tab;
  saveState();

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.getElementById('fab-add').classList.toggle('active', tab === 'add');
  document.querySelectorAll('.view').forEach(v => {
    v.classList.toggle('active', v.id === `view-${tab}`);
  });
  renderHeader();
  renderActiveView();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderActiveView() {
  if (ui.activeTab === 'home') renderHome();
  else if (ui.activeTab === 'categories') renderCategories();
  else if (ui.activeTab === 'goals') renderGoals();
  else if (ui.activeTab === 'add') renderAdd();
  else if (ui.activeTab === 'history') renderHistory();
}

// ==========================================================
// VIEW 1: RESUMEN
// ==========================================================
function renderHome() {
  const el = document.getElementById('view-home');
  const totals = getMonthTotals(ui.currentMonth);
  const txs = getMonthTx(ui.currentMonth);
  const habits = computeLearnedHabits(ui.currentMonth);
  const casaTotal = txs.filter(t => t.categoryId === 'casa').reduce((s, t) => s + Number(t.amount), 0);
  const otherExp = Math.max(0, totals.expense - casaTotal);
  const denom = Math.max(totals.income, totals.expense + totals.savings, 1);

  const casaPct = Math.round((casaTotal / denom) * 100);
  const savPct = Math.round((totals.savings / denom) * 100);
  const othPct = Math.round((otherExp / denom) * 100);

  const pillCls = totals.balance > 0 ? 'pos' : totals.balance < 0 ? 'neg' : '';
  const pillText = totals.income === 0 && totals.expense === 0 && totals.savings === 0
    ? 'Sin movimientos'
    : totals.balance >= 0 ? 'En positivo' : 'Por encima';

  const forecasts = computeForecastForMonth(ui.currentMonth);
  const pendingForecast = forecasts.filter(x => !x.paidThisMonth && !x.skipped);
  const pendingForecastSum = pendingForecast.reduce((s, x) => s + x.expectedAmount, 0);

  const visibleHabits = habits.filter(h => !h.skippedThisMonth);
  el.innerHTML = `
    <div class="hero-card">
      <div class="hero-inner">
        <div class="hero-row">
          <span class="hero-label">Disponible en ${MONTHS_ES[parseMonthKey(ui.currentMonth).month]}</span>
          <span class="hero-pill ${pillCls}">${pillText}</span>
        </div>
        <div class="hero-amount">${formatMoney(totals.balance)}</div>
        <div class="hero-stats">
          <div class="hero-stat">
            <span class="hero-stat-label">Ingresos</span>
            <span class="hero-stat-val inc">${formatMoney(totals.income)}</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">Gastos</span>
            <span class="hero-stat-val">${formatMoney(totals.expense)}</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">Ahorro / Inv.</span>
            <span class="hero-stat-val sav">${formatMoney(totals.savings)}</span>
          </div>
        </div>
        <div class="hero-progress">
          <div class="hero-progress-seg" style="width:${casaPct}%; background:#FB923C"></div>
          <div class="hero-progress-seg" style="width:${savPct}%; background:#818CF8"></div>
          <div class="hero-progress-seg" style="width:${othPct}%; background:#38BDF8"></div>
        </div>
        <div class="hero-legend">
          <span><i class="dot" style="background:#FB923C"></i>Casa ${formatMoney(casaTotal)}</span>
          <span><i class="dot" style="background:#818CF8"></i>Ahorro ${formatMoney(totals.savings)}</span>
          <span><i class="dot" style="background:#38BDF8"></i>Otros ${formatMoney(otherExp)}</span>
        </div>
      </div>
    </div>

    ${pendingForecast.length ? `
      <button type="button" class="merge-banner" id="home-forecast-banner" style="background:rgba(0,122,255,0.09); border-color:rgba(0,122,255,0.2); color:var(--accent); width:100%">
        <span>${pendingForecast.length} cobro${pendingForecast.length === 1 ? '' : 's'} previsto${pendingForecast.length === 1 ? '' : 's'} este mes · ~${formatMoney(pendingForecastSum)}</span>
        <span style="font-size:11.5px; font-weight:700">Ver ›</span>
      </button>
    ` : ''}

    ${visibleHabits.length ? `
      <div class="section-head">
        <span class="section-title">Habituales y pendientes</span>
        <button class="section-link" id="home-see-habits">Gestionar</button>
      </div>
      <div class="bubble-strip">
        ${visibleHabits.slice(0, 6).map(h => {
          const cat = getCat(h.categoryId);
          const isVar = !!cat.variableMonthly;
          return `
            <button class="habit-bubble ${h.addedThisMonth ? 'done' : ''}" data-habit-key="${escapeHtml(h.key)}" ${h.addedThisMonth ? 'disabled' : ''}>
              ${renderIconBox(cat, 'xs')}
              <div class="habit-bubble-text">
                <span class="habit-bubble-title">${escapeHtml(h.subconcept)}</span>
                <span class="habit-bubble-sub">${isVar ? 'Variable · poner €' : formatMoney(h.suggestedAmount)} · ${cat.name}</span>
              </div>
              <div class="habit-bubble-plus">${iconSvg(h.addedThisMonth ? 'check' : 'plus', 13, 2.8)}</div>
            </button>
          `;
        }).join('')}
      </div>
    ` : ''}

    <div class="section-head">
      <span class="section-title">Últimos movimientos</span>
      <div style="display:flex; gap:12px; align-items:center">
        <button class="section-link" id="home-quick-search" style="display:inline-flex; align-items:center; gap:4px">${iconSvg('search', 13, 2.5)} Buscar</button>
        ${txs.length ? `<button class="section-link" id="home-see-all">Apartados</button>` : ''}
      </div>
    </div>

    ${txs.length ? `
      <div class="glass-card compact">
        <div class="tx-list">
          ${txs.slice(0, 6).map(t => renderTxRow(t, false)).join('')}
        </div>
      </div>
    ` : `
      <div class="glass-card empty-state">
        <div class="icon-box" style="margin:0 auto; background:rgba(0,122,255,0.12); color:var(--accent)">${iconSvg('sparkles', 22)}</div>
        <h3>Todo limpio en ${MONTHS_ES[parseMonthKey(ui.currentMonth).month]}</h3>
        <p>Pulsa el botón <strong>+</strong> abajo para añadir un movimiento con burbujas flotantes.</p>
      </div>
    `}
  `;

  el.querySelectorAll('.habit-bubble').forEach(btn => {
    btn.addEventListener('click', () => {
      const h = habits.find(x => x.key === btn.dataset.habitKey);
      if (h && !h.addedThisMonth) addHabitTransaction(h);
    });
  });

  el.querySelectorAll('.tx-row').forEach(row => {
    row.addEventListener('click', () => openEditTxSheet(row.dataset.txId));
  });
  bindSwipeHandlers(el);

  const seeAll = document.getElementById('home-see-all');
  if (seeAll) seeAll.addEventListener('click', () => switchTab('categories'));
  const qSearch = document.getElementById('home-quick-search');
  if (qSearch) qSearch.addEventListener('click', () => {
    switchTab('history');
    setTimeout(() => { const s = document.getElementById('flt-search'); if (s) s.focus(); }, 80);
  });
  const seeHabits = document.getElementById('home-see-habits');
  if (seeHabits) seeHabits.addEventListener('click', () => switchTab('history'));
  const fcBanner = document.getElementById('home-forecast-banner');
  if (fcBanner) fcBanner.addEventListener('click', () => {
    ui.openCats.add('__forecast__');
    switchTab('history');
  });
}

function renderTxRow(t, compact = false) {
  const cat = getCat(t.categoryId);
  const fromSav = isFromSavingsCat(t.categoryId);
  const sign = t.type === 'income' ? '+' : t.type === 'savings' ? '→ ' : '−';
  const day = (t.date || '').slice(8, 10);
  const mIdx = Number((t.date || '').slice(5, 7)) - 1;
  const dateLabel = day && mIdx >= 0 ? `${Number(day)} ${MONTHS_SHORT[mIdx]}` : '';
  const dateMonth = (t.date || '').slice(0, 7);
  const bMonth = getTxMonth(t);
  const shiftedLabel = (bMonth && dateMonth && bMonth !== dateMonth)
    ? `→ ${MONTHS_SHORT[parseMonthKey(bMonth).month]}`
    : '';
  const goalName = t.goalId && getGoal(t.goalId) ? getGoal(t.goalId).name : '';
  const metaParts = [cat.name, goalName, dateLabel, t.note].filter(Boolean);

  return `
    <div class="swipe-wrap ${compact ? 'compact' : ''}" data-swipe-id="${t.id}">
      <div class="swipe-bg" aria-hidden="true"><span>Eliminar</span><span>Eliminar</span></div>
      <div class="swipe-fg">
        <button class="tx-row ${compact ? 'compact' : ''}" data-tx-id="${t.id}">
          ${compact ? '' : renderIconBox(cat, 'sm')}
          <div class="tx-info">
            <div class="tx-title">
              <span>${escapeHtml(t.subconcept || cat.name)}</span>
              ${t.recurring ? '<span class="pill-tag">Fijo</span>' : ''}
              ${shiftedLabel ? `<span class="pill-tag" style="background:var(--green-soft); color:var(--green)">${shiftedLabel}</span>` : ''}
              ${fromSav ? '<span class="pill-tag" style="background:var(--orange-soft); color:var(--orange)">− Ahorros</span>' : ''}
              ${t.photo ? `<span style="color:var(--accent); display:inline-flex" title="Con foto">${iconSvg('camera', 13, 2.2)}</span>` : ''}
            </div>
            <div class="tx-meta">${escapeHtml(metaParts.join(' · '))}</div>
          </div>
          <div class="tx-amount ${t.type}">${sign}${formatMoney(t.amount)}</div>
        </button>
      </div>
    </div>
  `;
}

function bindSwipeHandlers(container) {
  if (!container) return;
  container.querySelectorAll('.swipe-wrap').forEach(wrap => {
    const fg = wrap.querySelector('.swipe-fg');
    const txId = wrap.dataset.swipeId;
    let startX = 0, startY = 0, dx = 0, tracking = false, horizontal = false, didSwipe = false;

    fg.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      dx = 0; tracking = true; horizontal = false; didSwipe = false;
    }, { passive: true });

    fg.addEventListener('touchmove', (e) => {
      if (!tracking) return;
      const curX = e.touches[0].clientX;
      const curY = e.touches[0].clientY;
      const mx = curX - startX;
      const my = curY - startY;
      if (!horizontal) {
        if (Math.abs(mx) > 10 && Math.abs(mx) > Math.abs(my) * 1.2) {
          horizontal = true;
          wrap.classList.add('swiping');
        } else if (Math.abs(my) > 10) {
          tracking = false;
          return;
        }
      }
      if (horizontal) {
        dx = mx;
        fg.style.transform = `translate3d(${dx}px, 0, 0)`;
        didSwipe = Math.abs(dx) > 14;
      }
    }, { passive: true });

    const finish = () => {
      if (!tracking) return;
      tracking = false;
      wrap.classList.remove('swiping');
      if (horizontal && Math.abs(dx) > 92) {
        const dir = dx > 0 ? 1 : -1;
        fg.style.transform = `translate3d(${dir * 420}px, 0, 0)`;
        wrap.style.maxHeight = `${wrap.offsetHeight}px`;
        requestAnimationFrame(() => wrap.classList.add('removing'));
        setTimeout(() => deleteTransactionById(txId), 190);
      } else {
        fg.style.transform = 'translate3d(0, 0, 0)';
      }
      if (didSwipe) {
        wrap.dataset.justSwiped = '1';
        setTimeout(() => { delete wrap.dataset.justSwiped; }, 220);
      }
      horizontal = false;
    };

    fg.addEventListener('touchend', finish, { passive: true });
    fg.addEventListener('touchcancel', finish, { passive: true });

    const btn = wrap.querySelector('.tx-row');
    if (btn) {
      btn.addEventListener('click', (e) => {
        if (wrap.dataset.justSwiped) { e.stopImmediatePropagation(); e.preventDefault(); }
      }, true);
    }
  });
}

function deleteTransactionById(txId) {
  const backup = state.transactions.find(t => t.id === txId);
  if (!backup) return;
  state.transactions = state.transactions.filter(t => t.id !== txId);
  saveState();
  renderActiveView();
  showToast(`Eliminado ${backup.subconcept || ''}`.trim(), 'Deshacer', () => {
    state.transactions.push(backup);
    saveState();
    renderActiveView();
  });
}

function addHabitTransaction(habit) {
  const cat = getCat(habit.categoryId);
  // Si es la Nómina (variable cada mes), abrimos Añadir para poner el importe exacto del mes
  if (cat && cat.variableMonthly) {
    ui.addForm.type = habit.type;
    ui.addForm.categoryId = habit.categoryId;
    ui.addForm.subconcept = habit.subconcept;
    ui.addForm.amount = '';
    ui.addForm.recurring = true;
    ui.addForm.date = `${ui.currentMonth}-${pad2(Math.min(new Date().getDate(), 28))}`;
    switchTab('add');
    setTimeout(() => {
      const inp = document.getElementById('add-amount');
      if (inp) inp.focus();
    }, 80);
    showToast('Introduce el importe de tu nómina de este mes');
    return;
  }

  const { year, month } = parseMonthKey(ui.currentMonth);
  const now = new Date();
  const day = (now.getFullYear() === year && now.getMonth() === month) ? pad2(now.getDate()) : '01';
  const newTx = {
    id: uid(),
    type: habit.type,
    categoryId: habit.categoryId,
    subconcept: habit.subconcept,
    amount: habit.suggestedAmount,
    date: `${ui.currentMonth}-${day}`,
    recurring: true,
    note: ''
  };
  state.transactions.push(newTx);
  saveState();
  renderActiveView();
  showToast(`Añadido ${habit.subconcept} · ${formatMoney(habit.suggestedAmount)}`, 'Deshacer', () => {
    state.transactions = state.transactions.filter(t => t.id !== newTx.id);
    saveState();
    renderActiveView();
  });
}

// ==========================================================
// VIEW 2: APARTADOS (Expandable Glass Cards + Filtros libres)
// ==========================================================
function getCatFilterMonthRange(cf) {
  if (cf.mode === 'year') {
    const y = Number(cf.year) || new Date().getFullYear();
    return { label: `Año ${y}`, set: new Set(Array.from({ length: 12 }, (_, i) => `${y}-${pad2(i + 1)}`)) };
  }
  if (cf.mode === '3m' || cf.mode === '6m' || cf.mode === '12m') {
    const n = parseInt(cf.mode, 10);
    const arr = [];
    for (let i = -(n - 1); i <= 0; i++) arr.push(shiftMonthKey(ui.currentMonth, i));
    return { label: `Últ. ${n}m`, set: new Set(arr) };
  }
  if (cf.mode === 'range' && cf.fromMonth && cf.toMonth) {
    const a = cf.fromMonth <= cf.toMonth ? cf.fromMonth : cf.toMonth;
    const b = cf.fromMonth <= cf.toMonth ? cf.toMonth : cf.fromMonth;
    const arr = [];
    let cur = a, guard = 0;
    while (cur <= b && guard++ < 60) {
      arr.push(cur);
      cur = shiftMonthKey(cur, 1);
    }
    return { label: `${formatMonthShort(a)} → ${formatMonthShort(b)}`, set: new Set(arr) };
  }
  return { label: formatMonthShort(ui.currentMonth), set: new Set([ui.currentMonth]) };
}

function renderCategoryChartsTop(primaryTxs, secondaryTxs, cf, isCompare, periodLabel) {
  const selIds = Array.isArray(cf.categoryIds) ? cf.categoryIds : [];
  const allowedCats = state.categories.filter(c =>
    (cf.type === 'all' || c.type === cf.type) && (!selIds.length || selIds.includes(c.id))
  );

  const stats = allowedCats.map(cat => {
    const val = primaryTxs.filter(t => t.categoryId === cat.id).reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const prev = secondaryTxs.filter(t => t.categoryId === cat.id).reduce((s, t) => s + (Number(t.amount) || 0), 0);
    return { cat, val, prev };
  }).filter(x => x.val > 0 || (isCompare && x.prev > 0))
    .sort((a, b) => b.val - a.val || b.prev - a.prev);

  if (!stats.length) return '';

  const totalVal = stats.reduce((s, x) => s + x.val, 0);
  const maxBar = Math.max(1, ...stats.flatMap(x => isCompare ? [x.val, x.prev] : [x.val]));

  // Donut (sobre total filtrado)
  const donutItems = stats.filter(x => x.val > 0);
  const selId = ui.selectedCatDonutId;
  const selItem = selId ? donutItems.find(x => x.cat.id === selId) : null;
  const size = 118, stroke = 17, r = (size - stroke) / 2, c = 2 * Math.PI * r;
  let offset = 0;
  const circles = donutItems.map((it) => {
    const pct = totalVal > 0 ? it.val / totalVal : 0;
    const len = pct * c;
    const dimCls = selItem && selItem.cat.id !== it.cat.id ? 'dim' : '';
    const svg = `<circle class="donut-slice ${dimCls}" data-cdonut-pick="${it.cat.id}" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${it.cat.color || '#0A84FF'}" stroke-width="${stroke}" stroke-dasharray="${len.toFixed(2)} ${(c - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"/>`;
    offset += len;
    return svg;
  }).join('');

  const centerHtml = selItem
    ? `<span style="font-size:10px; font-weight:700; color:var(--text-secondary)">${escapeHtml(selItem.cat.name.slice(0, 8))}</span><span style="font-size:12.5px; font-weight:800">${Math.round((selItem.val / totalVal) * 100)}%</span>`
    : `<span style="font-size:10px; font-weight:600; color:var(--text-tertiary)">Total</span><span style="font-size:11.5px; font-weight:800">${donutItems.length}</span>`;

  return `
    ${donutItems.length >= 2 ? `
      <div class="glass-card">
        <div class="section-head" style="padding:0">
          <span class="section-title">Reparto (${escapeHtml(periodLabel)})</span>
          <span class="pill-tag" style="background:var(--fill); color:var(--text-secondary)">${donutItems.length} apartados</span>
        </div>
        <div class="donut-flex">
          <div class="ring-wrap" style="width:${size}px; height:${size}px">
            <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring-svg">
              <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"/>
              ${circles}
            </svg>
            <div class="ring-center">${centerHtml}</div>
          </div>
          <div class="donut-legend">
            ${donutItems.map(it => {
              const isSel = selItem && selItem.cat.id === it.cat.id;
              return `
                <button type="button" class="donut-leg-row ${isSel ? 'active' : ''}" data-cdonut-pick="${it.cat.id}">
                  <span class="donut-leg-left">
                    <i class="dot" style="background:${it.cat.color || '#0A84FF'}"></i>
                    <span class="donut-leg-name">${escapeHtml(it.cat.name)}</span>
                  </span>
                  <span class="donut-leg-pct">${((it.val / totalVal) * 100).toFixed(1)}%</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
        ${selItem ? `<div style="text-align:center; font-size:12px; font-weight:650; color:var(--accent); margin-top:8px">${escapeHtml(selItem.cat.name)}: ${formatMoney(selItem.val)}</div>` : ''}
      </div>
    ` : ''}

    <div class="glass-card">
      <div class="section-head" style="padding:0 0 2px">
        <span class="section-title">${isCompare ? `Barras · ${formatMonthShort(cf.cmpA)} vs ${formatMonthShort(cf.cmpB)}` : `Barras por apartado (${escapeHtml(periodLabel)})`}</span>
        <span class="pill-tag" style="background:var(--fill); color:var(--text-secondary)">${stats.length}</span>
      </div>
      <div class="rank-list">
        ${stats.map(s => {
          if (isCompare) {
            const wA = Math.max(s.val > 0 ? 4 : 0, Math.round((s.val / maxBar) * 100));
            const wB = Math.max(s.prev > 0 ? 4 : 0, Math.round((s.prev / maxBar) * 100));
            return `
              <button type="button" class="rank-row" data-jump-cat="${s.cat.id}">
                <div class="rank-head">
                  <span>${escapeHtml(s.cat.name)}</span>
                  <span style="font-size:11.5px; font-variant-numeric:tabular-nums">${formatMoney(s.val)} vs ${formatMoney(s.prev)}</span>
                </div>
                <div class="cmp-pair">
                  <div class="cmp-bar-row">
                    <span class="cmp-bar-lbl">${MONTHS_SHORT[parseMonthKey(cf.cmpA).month]}</span>
                    <div class="cat-bar-track"><div class="cat-bar-fill" style="width:${wA}%; background:${s.cat.color || '#0A84FF'}"></div></div>
                  </div>
                  <div class="cmp-bar-row">
                    <span class="cmp-bar-lbl">${MONTHS_SHORT[parseMonthKey(cf.cmpB).month]}</span>
                    <div class="cat-bar-track"><div class="cat-bar-fill" style="width:${wB}%; background:var(--text-tertiary); opacity:0.55"></div></div>
                  </div>
                </div>
              </button>
            `;
          }
          const w = Math.max(4, Math.round((s.val / maxBar) * 100));
          const pct = totalVal > 0 ? ((s.val / totalVal) * 100).toFixed(0) : 0;
          return `
            <button type="button" class="rank-row" data-jump-cat="${s.cat.id}">
              <div class="rank-head">
                <span>${escapeHtml(s.cat.name)}</span>
                <span style="font-variant-numeric:tabular-nums"><strong>${formatMoney(s.val)}</strong> <span style="color:var(--text-tertiary); font-weight:600">· ${pct}%</span></span>
              </div>
              <div class="cat-bar-track"><div class="cat-bar-fill" style="width:${w}%; background:${s.cat.color || '#0A84FF'}"></div></div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderCategories() {
  const el = document.getElementById('view-categories');
  const cf = ui.catFilters;
  const isCompare = cf.mode === 'compare';
  if (isCompare) {
    if (!cf.cmpA) cf.cmpA = ui.currentMonth;
    if (!cf.cmpB) cf.cmpB = shiftMonthKey(ui.currentMonth, -1);
  }
  const rangeInfo = getCatFilterMonthRange(cf);
  const qNorm = stripAccents((cf.query || '').trim());
  const qTokens = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];
  const selIds = Array.isArray(cf.categoryIds) ? cf.categoryIds : [];

  const matchesQuery = (t) => {
    if (!qTokens.length) return true;
    const cat = getCat(t.categoryId);
    const goal = t.goalId ? getGoal(t.goalId) : null;
    const hay = stripAccents(`${t.subconcept || ''} ${t.note || ''} ${cat.name} ${goal ? goal.name : ''} ${t.amount}`);
    return qTokens.every(tok => hay.includes(tok));
  };

  const primaryTxs = isCompare
    ? getMonthTx(cf.cmpA).filter(matchesQuery)
    : state.transactions.filter(t => rangeInfo.set.has(getTxMonth(t)) && matchesQuery(t))
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const secondaryTxs = isCompare
    ? getMonthTx(cf.cmpB).filter(matchesQuery)
    : getMonthTx(shiftMonthKey(ui.currentMonth, -1)).filter(matchesQuery);

  const isFiltered = cf.mode !== 'month' || cf.type !== 'all' || selIds.length > 0 || qTokens.length > 0;
  const typeLabels = { all: 'Todo', expense: 'Gastos', savings: 'Ahorro / Inv.', income: 'Ingresos' };
  const catBtnLabel = selIds.length === 0 ? 'Categorías' : (selIds.length === 1 ? getCat(selIds[0]).name : `${selIds.length} cats.`);
  const periodBtnLabel = isCompare
    ? `${formatMonthShort(cf.cmpA)} vs ${formatMonthShort(cf.cmpB)}`
    : rangeInfo.label;

  const allGroups = [
    { title: 'Casa y gastos', type: 'expense' },
    { title: 'Ahorro e inversiones', type: 'savings' },
    { title: 'Ingresos', type: 'income' }
  ];
  const visibleGroups = cf.type === 'all' ? allGroups : allGroups.filter(g => g.type === cf.type);

  // Sumatorio global de lo que coincide con los filtros actuales
  const sumPrimary = primaryTxs.filter(t => (cf.type === 'all' || t.type === cf.type) && (!selIds.length || selIds.includes(t.categoryId)))
    .reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const sumSecondary = secondaryTxs.filter(t => (cf.type === 'all' || t.type === cf.type) && (!selIds.length || selIds.includes(t.categoryId)))
    .reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const cmpDiff = sumPrimary - sumSecondary;
  const cmpPct = sumSecondary > 0 ? Math.round((cmpDiff / sumSecondary) * 100) : 0;

  el.innerHTML = `
    <div class="search-pill">
      <span style="color:var(--text-tertiary); display:flex">${iconSvg('search', 16, 2.2)}</span>
      <input type="search" id="cat-search" placeholder="Buscar gasolina, ropa, suscripción…" value="${escapeHtml(cf.query || '')}">
      ${cf.query ? `<button type="button" class="search-clear" id="cat-search-clear">×</button>` : ''}
    </div>

    <div class="filter-bar">
      <button type="button" class="filter-pill ${cf.mode !== 'month' ? 'active' : ''}" id="cat-flt-period">${iconSvg('calendar', 13, 2.3)} ${escapeHtml(periodBtnLabel)}</button>
      <button type="button" class="filter-pill ${cf.type !== 'all' ? 'active' : ''}" id="cat-flt-type">${iconSvg('filter', 13, 2.3)} ${typeLabels[cf.type]}</button>
      <button type="button" class="filter-pill ${selIds.length ? 'active' : ''}" id="cat-flt-cats">${escapeHtml(catBtnLabel)}</button>
      ${isFiltered ? `<button type="button" class="filter-pill" id="cat-flt-reset" style="color:var(--red)">Limpiar</button>` : ''}
    </div>

    ${isFiltered ? `
      <div class="sum-banner">
        <div>
          <span class="sum-banner-label">${isCompare ? `${formatMonthShort(cf.cmpA)} vs ${formatMonthShort(cf.cmpB)}` : `Total · ${escapeHtml(periodBtnLabel)}`}</span>
          <div style="font-size:11.5px; opacity:0.86">${isCompare ? `${formatMonthShort(cf.cmpB)}: ${formatMoney(sumSecondary)} (${cmpDiff >= 0 ? '+' : '−'}${formatMoney(Math.abs(cmpDiff))}${sumSecondary > 0 ? ` · ${cmpDiff >= 0 ? '+' : ''}${cmpPct}%` : ''})` : `${selIds.length ? selIds.map(id => getCat(id).name).join(' + ') : typeLabels[cf.type]}${qTokens.length ? ` · "${cf.query.trim()}"` : ''}`}</div>
        </div>
        <span class="sum-banner-val">${formatMoney(sumPrimary)}</span>
      </div>
    ` : ''}

    ${renderCategoryChartsTop(primaryTxs, secondaryTxs, cf, isCompare, periodBtnLabel)}

    ${visibleGroups.map(g => {
      let cats = getCatsByType(g.type);
      if (selIds.length) cats = cats.filter(c => selIds.includes(c.id));
      if (!cats.length) return '';
      return `
        <div class="section-head"><span class="section-title">${g.title}</span></div>
        <div class="cat-stack">
          ${cats.map(cat => {
            const catTxs = primaryTxs.filter(t => t.categoryId === cat.id);
            const total = catTxs.reduce((s, t) => s + Number(t.amount), 0);
            const prevTxsCat = secondaryTxs.filter(t => t.categoryId === cat.id);
            const prevTotal = prevTxsCat.reduce((s, t) => s + Number(t.amount), 0);
            const avg = getCategoryAverage(cat.id);
            const isOpen = ui.openCats.has(cat.id) || (qTokens.length > 0 && catTxs.length > 0);

            let trendHtml = '<span class="cat-trend flat">—</span>';
            if (isCompare) {
              const d = total - prevTotal;
              const p = prevTotal > 0 ? Math.round((d / prevTotal) * 100) : 0;
              const cls = Math.abs(d) < 0.01 ? 'flat' : (cat.type === 'expense' ? (d > 0 ? 'up' : 'down') : (d > 0 ? 'good' : 'flat'));
              trendHtml = `<span class="cat-trend ${cls}">vs ${formatMoney(prevTotal)}${prevTotal > 0 ? ` (${d > 0 ? '+' : ''}${p}%)` : ''}</span>`;
            } else if (cf.mode === 'month') {
              if (total > 0 && prevTotal > 0) {
                const pct = Math.round(((total - prevTotal) / prevTotal) * 100);
                if (Math.abs(pct) < 2) trendHtml = '<span class="cat-trend flat">Igual</span>';
                else {
                  const up = pct > 0;
                  const cls = cat.type === 'expense' ? (up ? 'up' : 'down') : (up ? 'good' : 'flat');
                  trendHtml = `<span class="cat-trend ${cls}">${up ? '▲' : '▼'} ${Math.abs(pct)}%</span>`;
                }
              } else if (total > 0) {
                trendHtml = `<span class="cat-trend flat">${catTxs.length} mov.</span>`;
              }
            } else if (total > 0) {
              trendHtml = `<span class="cat-trend flat">${catTxs.length} mov.</span>`;
            }

            return `
              <div class="cat-card ${isOpen ? 'open' : ''}" data-cat-id="${cat.id}">
                <button type="button" class="cat-head" aria-expanded="${isOpen}">
                  ${renderIconBox(cat)}
                  <div class="cat-meta">
                    <div class="cat-name">${escapeHtml(cat.name)}</div>
                    <div class="cat-count">${isCompare ? `${formatMonthShort(cf.cmpA)} (${catTxs.length}) · ${formatMonthShort(cf.cmpB)} (${prevTxsCat.length})` : (catTxs.length ? `${catTxs.length} movimiento${catTxs.length > 1 ? 's' : ''}` : 'Sin movimientos')}</div>
                  </div>
                  <div class="cat-right">
                    <div class="cat-total-col">
                      <div class="cat-total">${formatMoney(total)}</div>
                      ${trendHtml}
                    </div>
                    <div class="cat-chevron">${iconSvg('chevron', 15, 2.5)}</div>
                  </div>
                </button>
                <div class="cat-body-wrap">
                  <div class="cat-body-inner">
                    <div class="cat-body">
                      ${avg > 0 ? `<div class="insight-pill"><span>Media mensual histórica</span><strong>${formatMoney(Math.round(avg))}</strong></div>` : ''}
                      ${isCompare ? `
                        <div class="insight-pill">
                          <span>${formatMonthShort(cf.cmpA)}: <strong>${formatMoney(total)}</strong></span>
                          <span>${formatMonthShort(cf.cmpB)}: <strong>${formatMoney(prevTotal)}</strong></span>
                        </div>
                      ` : ''}
                      ${catTxs.length ? `<div class="tx-list">${catTxs.map(t => renderTxRow(t, true)).join('')}</div>` : `<p style="font-size:13px; color:var(--text-tertiary)">Sin movimientos con este filtro.</p>`}
                      <button type="button" class="bubble-inline-btn" data-quick-cat="${cat.id}">${iconSvg('plus', 14, 2.6)} Añadir en ${escapeHtml(cat.name)}</button>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('')}
  `;

  // Search binding
  const sInp = document.getElementById('cat-search');
  if (sInp) {
    sInp.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      cf.query = e.target.value;
      renderCategories();
      const again = document.getElementById('cat-search');
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch {} }
    });
  }
  const sClr = document.getElementById('cat-search-clear');
  if (sClr) sClr.addEventListener('click', () => { cf.query = ''; renderCategories(); });

  // Period bubble picker (incluye Rango personalizado y Comparar 2 meses)
  document.getElementById('cat-flt-period').addEventListener('click', () => {
    const yr = new Date().getFullYear();
    openBubblePicker({
      title: '¿Qué periodo quieres ver?',
      selected: cf.mode === 'year' ? `year:${cf.year}` : cf.mode,
      options: [
        { value: 'month', label: `Mes actual (${formatMonthShort(ui.currentMonth)})`, sub: 'Igual que el selector de arriba' },
        { value: 'compare', label: 'Comparar 2 meses', sub: 'Elige Mes 1 vs Mes 2 con diferencia %' },
        { value: 'range', label: 'Rango personalizado', sub: 'De un mes concreto a otro' },
        { value: `year:${yr}`, label: `Todo el año ${yr}`, sub: 'Los 12 meses sumados' },
        { value: `year:${yr + 1}`, label: `Todo el año ${yr + 1}`, sub: 'Incluye nómina de dic anterior' },
        { value: '3m', label: 'Últimos 3 meses' },
        { value: '6m', label: 'Últimos 6 meses' },
        { value: '12m', label: 'Últimos 12 meses' }
      ],
      onSelect: (v) => {
        if (v === 'compare') {
          cf.mode = 'compare';
          openCompareOrRangeSheet('compare');
        } else if (v === 'range') {
          cf.mode = 'range';
          openCompareOrRangeSheet('range');
        } else if (v.startsWith('year:')) {
          cf.mode = 'year';
          cf.year = Number(v.split(':')[1]);
          renderCategories();
        } else {
          cf.mode = v;
          renderCategories();
        }
      }
    });
  });

  document.getElementById('cat-flt-type').addEventListener('click', () => {
    openBubblePicker({
      title: 'Filtrar tipo', selected: cf.type, chips: true,
      options: [
        { value: 'all', label: 'Todo' },
        { value: 'expense', label: 'Gastos' },
        { value: 'savings', label: 'Ahorro / Inv.' },
        { value: 'income', label: 'Ingresos' }
      ],
      onSelect: (v) => { cf.type = v; cf.categoryIds = []; renderCategories(); }
    });
  });

  document.getElementById('cat-flt-cats').addEventListener('click', () => {
    const opts = cf.type === 'all' ? state.categories : getCatsByType(cf.type);
    const picked = new Set(Array.isArray(cf.categoryIds) ? cf.categoryIds : []);
    const drawPick = () => {
      openSheet('Filtrar apartados', `
        <div class="imp-summary">
          <span>Elige uno o varios (ej. Suscripciones + Transporte)</span>
          <button type="button" class="section-link" id="cf2-clear">Todos</button>
        </div>
        <div class="imp-list">
          ${opts.map(c => {
            const on = picked.has(c.id);
            return `
              <button type="button" class="imp-row" data-cf2-id="${c.id}" style="width:100%; text-align:left">
                <div class="imp-check ${on ? 'on' : ''}">${iconSvg('check', 12, 3)}</div>
                ${renderIconBox(c, 'sm')}
                <div class="imp-info"><div class="imp-title">${escapeHtml(c.name)}</div></div>
              </button>
            `;
          }).join('')}
        </div>
      `, (body) => {
        body.querySelector('#cf2-clear').addEventListener('click', () => { picked.clear(); drawPick(); });
        body.querySelectorAll('[data-cf2-id]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.cf2Id;
            if (picked.has(id)) picked.delete(id);
            else picked.add(id);
            drawPick();
          });
        });
      }, () => {
        cf.categoryIds = [...picked];
        renderCategories();
        return true;
      });
    };
    drawPick();
  });

  const rst = document.getElementById('cat-flt-reset');
  if (rst) rst.addEventListener('click', () => {
    cf.mode = 'month'; cf.type = 'all'; cf.categoryIds = []; cf.query = '';
    renderCategories();
  });

  el.querySelectorAll('[data-cdonut-pick]').forEach(node => {
    node.addEventListener('click', () => {
      const id = node.dataset.cdonutPick;
      ui.selectedCatDonutId = ui.selectedCatDonutId === id ? '' : id;
      renderCategories();
    });
  });

  el.querySelectorAll('[data-jump-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpCat;
      ui.openCats.add(id);
      renderCategories();
      requestAnimationFrame(() => {
        const card = el.querySelector(`.cat-card[data-cat-id="${id}"]`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  });

  el.querySelectorAll('.cat-head').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.cat-card');
      const id = card.dataset.catId;
      if (ui.openCats.has(id)) {
        ui.openCats.delete(id);
        card.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        ui.openCats.add(id);
        card.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  el.querySelectorAll('.tx-row').forEach(row => {
    row.addEventListener('click', (e) => { e.stopPropagation(); openEditTxSheet(row.dataset.txId); });
  });
  bindSwipeHandlers(el);

  el.querySelectorAll('.bubble-inline-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const cat = getCat(btn.dataset.quickCat);
      ui.addForm.type = cat.type;
      ui.addForm.categoryId = cat.id;
      ui.addForm.subconcept = getSubconceptsForCat(cat.id)[0] || '';
      ui.addForm.date = `${ui.currentMonth}-${pad2(Math.min(new Date().getDate(), 28))}`;
      switchTab('add');
    });
  });
}

function openCompareOrRangeSheet(kind) {
  const cf = ui.catFilters;
  const isCmp = kind === 'compare';
  let m1 = isCmp ? (cf.cmpA || ui.currentMonth) : (cf.fromMonth || shiftMonthKey(ui.currentMonth, -3));
  let m2 = isCmp ? (cf.cmpB || shiftMonthKey(ui.currentMonth, -1)) : (cf.toMonth || ui.currentMonth);

  openSheet(isCmp ? 'Comparar 2 meses' : 'Rango de meses', `
    <div class="bubble-grid">
      <div class="bubble-trigger">
        <span class="bt-caption">${isCmp ? 'Mes 1' : 'Desde'}</span>
        <input type="month" id="cr-m1" class="bt-input" style="color:var(--accent); font-weight:650" value="${escapeHtml(m1)}">
      </div>
      <div class="bubble-trigger">
        <span class="bt-caption">${isCmp ? 'Mes 2' : 'Hasta'}</span>
        <input type="month" id="cr-m2" class="bt-input" style="color:var(--accent); font-weight:650" value="${escapeHtml(m2)}">
      </div>
    </div>
    <p style="font-size:12px; color:var(--text-tertiary); text-align:center">Pulsa <strong>Listo</strong> arriba para aplicar el filtro.</p>
  `, null, () => {
    const v1 = (document.getElementById('cr-m1') || {}).value || m1;
    const v2 = (document.getElementById('cr-m2') || {}).value || m2;
    if (isCmp) { cf.cmpA = v1; cf.cmpB = v2; }
    else { cf.fromMonth = v1; cf.toMonth = v2; }
    renderCategories();
    return true;
  });
}

// ==========================================================
// VIEW 3: AÑADIR (TODO CON BURBUJAS FLOTANTES)
// ==========================================================
function renderAdd() {
  const el = document.getElementById('view-add');
  const f = ui.addForm;
  const cats = getCatsByType(f.type);
  if (!cats.some(c => c.id === f.categoryId)) f.categoryId = cats[0].id;
  const activeCat = getCat(f.categoryId);
  const subs = getSubconceptsForCat(f.categoryId);
  if (!f.subconcept || (!subs.includes(f.subconcept) && f.subconcept !== '__custom__')) {
    f.subconcept = subs[0] || '';
  }
  const smartAmounts = getSmartAmountsForCategory(f.categoryId);

  const dateMonthKey = (f.date || todayStr()).slice(0, 7);
  const nextMonthKey = shiftMonthKey(dateMonthKey, 1);
  const effectiveBudgetMonth = f.budgetMonth === 'next'
    ? nextMonthKey
    : (f.budgetMonth || dateMonthKey);
  const budgetLabel = effectiveBudgetMonth === nextMonthKey
    ? `Mes siguiente (${formatMonthShort(nextMonthKey)})`
    : formatMonthShort(effectiveBudgetMonth);

  const freqLabel = f.recurring ? 'Habitual · cada mes' : 'Solo esta vez';
  const conceptLabel = f.subconcept === '__custom__' ? 'Nuevo concepto' : (f.subconcept || 'Elegir');

  el.innerHTML = `
    <div class="segmented" role="tablist">
      <button class="seg-btn ${f.type === 'expense' ? 'active' : ''}" data-type="expense">Gasto</button>
      <button class="seg-btn ${f.type === 'savings' ? 'active' : ''}" data-type="savings">Ahorro / Inv.</button>
      <button class="seg-btn ${f.type === 'income' ? 'active' : ''}" data-type="income">Ingreso</button>
    </div>

    <div class="glass-card amount-card">
      <div class="amount-row">
        <input type="number" inputmode="decimal" step="0.01" min="0" id="add-amount" class="amount-input" placeholder="0" value="${escapeHtml(f.amount)}">
        <span class="amount-eur">€</span>
      </div>
      <div class="qa-bubbles">
        ${smartAmounts.map(a => `
          <button class="qa-bubble ${a.learned ? 'learned' : ''}" data-qa="${a.value}">
            ${a.learned ? '★ ' : ''}${formatMoney(a.value)}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="bubble-grid">
      <button class="bubble-trigger" id="pick-cat">
        <div class="bt-left">
          ${renderIconBox(activeCat, 'sm')}
          <div>
            <span class="bt-caption">Categoría</span>
            <span class="bt-value">${escapeHtml(activeCat.name)}</span>
          </div>
        </div>
        <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
      </button>

      <button class="bubble-trigger" id="pick-sub">
        <div class="bt-left">
          <div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('layers', 17)}</div>
          <div>
            <span class="bt-caption">Concepto</span>
            <span class="bt-value">${escapeHtml(conceptLabel)}</span>
          </div>
        </div>
        <span class="bt-chip">Elegir ${iconSvg('chevron', 13, 2.5)}</span>
      </button>

      ${f.subconcept === '__custom__' ? `
        <div class="bubble-trigger">
          <div class="bt-left" style="flex:1">
            <div class="icon-box sm" style="background:rgba(0,122,255,0.12); color:var(--accent)">${iconSvg('plus', 17)}</div>
            <input type="text" id="add-custom-sub" class="bt-input" style="text-align:left" placeholder="Escribe el nuevo concepto…" value="${escapeHtml(f.customSub)}">
          </div>
        </div>
      ` : ''}

      <button class="bubble-trigger" id="pick-freq">
        <div class="bt-left">
          <div class="icon-box sm" style="background:rgba(0,122,255,0.12); color:var(--accent)">${iconSvg('repeat', 16)}</div>
          <div>
            <span class="bt-caption">Frecuencia</span>
            <span class="bt-value">${freqLabel}</span>
          </div>
        </div>
        <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
      </button>

      ${(f.type === 'savings' || f.type === 'expense' || isFromSavingsCat(f.categoryId)) ? `
        <button type="button" class="bubble-trigger" id="pick-goal">
          <div class="bt-left">
            <div class="icon-box sm" style="background:var(--indigo-soft); color:var(--indigo)">${iconSvg('target', 16)}</div>
            <div>
              <span class="bt-caption">${isFromSavingsCat(f.categoryId) ? 'Sale de la hucha / meta' : (f.type === 'savings' ? 'Objetivo de ahorro' : 'Asociar a hucha (opcional)')}</span>
              <span class="bt-value">${escapeHtml(f.goalId && getGoal(f.goalId) ? getGoal(f.goalId).name : (f.type === 'expense' && !isFromSavingsCat(f.categoryId) ? 'Ninguna' : 'Ahorro general'))}</span>
            </div>
          </div>
          <span class="bt-chip">Elegir ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
      ` : ''}

      <div class="bubble-trigger">
        <div class="bt-left">
          <div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('calendar', 16)}</div>
          <span class="bt-caption" style="font-size:13px; text-transform:none; color:var(--text)">Fecha</span>
        </div>
        <input type="date" id="add-date" class="bt-input" style="color:var(--accent); font-weight:600" value="${escapeHtml(f.date)}">
      </div>

      ${(f.type === 'income' || f.categoryId === 'nomina' || f.categoryId === 'nomina_extra') ? `
        <button type="button" class="bubble-trigger" id="pick-budget-month">
          <div class="bt-left">
            <div class="icon-box sm" style="background:var(--green-soft); color:var(--green)">${iconSvg('trend', 16)}</div>
            <div>
              <span class="bt-caption">Cuenta para el mes de</span>
              <span class="bt-value">${escapeHtml(budgetLabel)}</span>
            </div>
          </div>
          <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
      ` : ''}

      <div class="bubble-trigger">
        <div class="bt-left">
          <div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('note', 16)}</div>
          <span class="bt-caption" style="font-size:13px; text-transform:none; color:var(--text)">Nota</span>
        </div>
        <input type="text" id="add-note" class="bt-input" placeholder="Opcional" value="${escapeHtml(f.note)}">
      </div>

      <div class="bubble-trigger">
        <div class="bt-left">
          ${f.photo
            ? `<img src="${f.photo}" class="photo-thumb" id="add-photo-preview" alt="Ticket">`
            : `<div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('camera', 16)}</div>`
          }
          <div>
            <span class="bt-caption">Ticket / Foto</span>
            <span class="bt-value" style="font-size:13.5px; color:var(--text-secondary)">${f.photo ? 'Foto adjuntada' : 'Opcional'}</span>
          </div>
        </div>
        <div style="display:flex; gap:6px; align-items:center">
          ${f.photo ? `<button type="button" class="skip-pill" id="add-photo-remove">Quitar</button>` : ''}
          <label class="bt-chip" style="cursor:pointer; color:var(--accent)">
            ${f.photo ? 'Cambiar' : 'Subir'}
            <input type="file" id="add-photo-input" accept="image/*" hidden>
          </label>
        </div>
      </div>
    </div>

    <button class="primary-btn" id="add-save-btn">
      ${iconSvg('check', 18, 2.8)}
      <span>Guardar ${f.type === 'income' ? 'ingreso' : f.type === 'savings' ? 'ahorro / inv.' : 'gasto'}</span>
    </button>
  `;

  el.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      f.type = btn.dataset.type;
      f.categoryId = getCatsByType(f.type)[0].id;
      f.subconcept = getSubconceptsForCat(f.categoryId)[0] || '';
      const dayNum = Number((f.date || todayStr()).slice(8, 10));
      f.budgetMonth = (f.categoryId === 'nomina' && dayNum >= 20) ? 'next' : '';
      renderAdd();
    });
  });

  const amt = document.getElementById('add-amount');
  amt.addEventListener('input', () => { f.amount = amt.value; });
  el.querySelectorAll('.qa-bubble').forEach(btn => {
    btn.addEventListener('click', () => {
      f.amount = btn.dataset.qa;
      amt.value = f.amount;
    });
  });

  document.getElementById('pick-cat').addEventListener('click', (e) => {
    if (Date.now() < ui.bubbleBlockUntil) { e.preventDefault(); return; }
    openBubblePicker({
      title: 'Elige categoría',
      selected: f.categoryId,
      options: cats.map(c => ({
        value: c.id,
        label: c.name,
        sub: `${getSubconceptsForCat(c.id).slice(0, 2).join(', ')}`,
        iconHtml: renderIconBox(c, 'sm')
      })),
      onSelect: (val) => {
        f.categoryId = val;
        const catSubs = getSubconceptsForCat(val);
        const remembered = state.lastSubByCat && state.lastSubByCat[val];
        f.subconcept = (remembered && catSubs.includes(remembered)) ? remembered : (catSubs[0] || '');
        f.customSub = '';
        const dayNum = Number((f.date || todayStr()).slice(8, 10));
        f.budgetMonth = (val === 'nomina' && dayNum >= 20) ? 'next' : '';
        renderAdd();
      }
    });
  });

  document.getElementById('pick-sub').addEventListener('click', (e) => {
    if (Date.now() < ui.bubbleBlockUntil) { e.preventDefault(); return; }
    openBubblePicker({
      title: activeCat.name,
      selected: f.subconcept,
      chips: true,
      options: [
        ...subs.map(s => ({ value: s, label: s })),
        { value: '__custom__', label: '+ Escribir otro' }
      ],
      onSelect: (val) => {
        f.subconcept = val;
        if (val !== '__custom__') {
          if (!state.lastSubByCat) state.lastSubByCat = {};
          state.lastSubByCat[f.categoryId] = val;
          saveState();
        }
        renderAdd();
        if (val === '__custom__') {
          const inp = document.getElementById('add-custom-sub');
          if (inp) inp.focus();
        }
      }
    });
  });

  document.getElementById('pick-freq').addEventListener('click', (e) => {
    if (Date.now() < ui.bubbleBlockUntil) { e.preventDefault(); return; }
    openBubblePicker({
      title: '¿Se repite cada mes?',
      selected: f.recurring ? '1' : '0',
      options: [
        { value: '0', label: 'Solo esta vez', sub: 'Apunte puntual', iconHtml: `<div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('calendar', 16)}</div>` },
        { value: '1', label: 'Habitual (cada mes)', sub: 'La app lo aprenderá para añadirlo con 1 toque', iconHtml: `<div class="icon-box sm" style="background:rgba(0,122,255,0.12); color:var(--accent)">${iconSvg('repeat', 16)}</div>` }
      ],
      onSelect: (val) => {
        f.recurring = val === '1';
        renderAdd();
      }
    });
  });

  const pickGoalBtn = document.getElementById('pick-goal');
  if (pickGoalBtn) {
    pickGoalBtn.addEventListener('click', (e) => {
      if (Date.now() < ui.bubbleBlockUntil) { e.preventDefault(); return; }
      openBubblePicker({
        title: isFromSavingsCat(f.categoryId) ? '¿De qué objetivo se resta?' : '¿A qué objetivo va?',
        selected: f.goalId || '',
        options: [
          { value: '', label: 'Ahorro general', sub: 'Sin objetivo específico' },
          ...state.goals.map(g => ({
            value: g.id,
            label: g.name,
            sub: `${formatMoney(getGoalSaved(g.id))} de ${formatMoney(g.target)}`,
            iconHtml: renderIconBox(g, 'sm')
          }))
        ],
        onSelect: (val) => { f.goalId = val; renderAdd(); }
      });
    });
  }

  const cs = document.getElementById('add-custom-sub');
  if (cs) cs.addEventListener('input', (e) => { f.customSub = e.target.value; });
  const dateInp = document.getElementById('add-date');
  dateInp.addEventListener('click', (e) => e.stopPropagation());
  dateInp.addEventListener('change', (e) => {
    f.date = e.target.value;
    if (f.categoryId === 'nomina') {
      const dayNum = Number((f.date || todayStr()).slice(8, 10));
      f.budgetMonth = dayNum >= 20 ? 'next' : '';
    }
    renderAdd();
  });

  const pickBudgetBtn = document.getElementById('pick-budget-month');
  if (pickBudgetBtn) {
    pickBudgetBtn.addEventListener('click', (e) => {
      if (Date.now() < ui.bubbleBlockUntil) { e.preventDefault(); return; }
      const dmk = (f.date || todayStr()).slice(0, 7);
      const nmk = shiftMonthKey(dmk, 1);
      const curSel = f.budgetMonth === 'next' ? nmk : (f.budgetMonth || dmk);
      openBubblePicker({
        title: '¿Para qué mes cuenta este cobro?',
        selected: curSel,
        options: [
          { value: dmk, label: formatMonthLong(dmk), sub: 'Mismo mes en que lo cobras' },
          { value: nmk, label: formatMonthLong(nmk), sub: 'Para gastar el mes siguiente' },
          { value: shiftMonthKey(nmk, 1), label: formatMonthLong(shiftMonthKey(nmk, 1)), sub: 'Dos meses después' }
        ],
        onSelect: (val) => {
          f.budgetMonth = val === nmk ? 'next' : (val === dmk ? '' : val);
          renderAdd();
        }
      });
    });
  }
  document.getElementById('add-note').addEventListener('input', (e) => { f.note = e.target.value; });
  const addPhotoInp = document.getElementById('add-photo-input');
  if (addPhotoInp) {
    addPhotoInp.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      compressImageFile(file, (dataUrl) => { f.photo = dataUrl; renderAdd(); showToast('Foto adjuntada'); });
    });
  }
  const addPhotoRem = document.getElementById('add-photo-remove');
  if (addPhotoRem) addPhotoRem.addEventListener('click', () => { f.photo = ''; renderAdd(); });
  const addPhotoPrev = document.getElementById('add-photo-preview');
  if (addPhotoPrev) addPhotoPrev.addEventListener('click', () => openPhotoLightbox(f.photo));
  document.getElementById('add-save-btn').addEventListener('click', saveNewTransaction);
}

function saveNewTransaction() {
  const f = ui.addForm;
  const amount = parseFloat(String(f.amount).replace(',', '.'));
  if (!amount || amount <= 0) {
    showToast('Pon un importe mayor que 0 €');
    const inp = document.getElementById('add-amount');
    if (inp) inp.focus();
    return;
  }

  let subconcept = f.subconcept;
  if (subconcept === '__custom__') {
    subconcept = (f.customSub || '').trim() || getCat(f.categoryId).name;
    if (!state.customSubconcepts[f.categoryId]) state.customSubconcepts[f.categoryId] = [];
    if (!state.customSubconcepts[f.categoryId].includes(subconcept)) {
      state.customSubconcepts[f.categoryId].push(subconcept);
    }
  }

  const txDate = f.date || todayStr();
  const txDateMonth = txDate.slice(0, 7);
  const resolvedBudgetMonth = (f.type === 'income' || f.categoryId === 'nomina' || f.categoryId === 'nomina_extra')
    ? (f.budgetMonth === 'next' ? shiftMonthKey(txDateMonth, 1) : (f.budgetMonth || txDateMonth))
    : txDateMonth;

  const newTx = {
    id: uid(),
    type: f.type,
    categoryId: f.categoryId,
    subconcept,
    goalId: (f.type === 'savings' || f.type === 'expense' || isFromSavingsCat(f.categoryId)) ? (f.goalId || '') : '',
    budgetMonth: resolvedBudgetMonth !== txDateMonth ? resolvedBudgetMonth : '',
    photo: f.photo || '',
    amount,
    date: txDate,
    recurring: !!f.recurring,
    note: (f.note || '').trim()
  };

  state.transactions.push(newTx);
  if (!state.lastSubByCat) state.lastSubByCat = {};
  state.lastSubByCat[f.categoryId] = subconcept;
  state.lastUsed = { type: f.type, categoryId: f.categoryId, subconcept };

  // Evaluamos el mes real efectivo (por si se aplicó la regla de ciclo de nómina)
  const effMonth = getTxMonth(newTx);
  ui.currentMonth = effMonth || resolvedBudgetMonth;
  state.uiLastMonth = ui.currentMonth;
  saveState();

  ui.addForm.amount = '';
  ui.addForm.note = '';
  ui.addForm.customSub = '';
  ui.addForm.goalId = '';
  ui.addForm.budgetMonth = '';
  ui.addForm.photo = '';
  ui.addForm.subconcept = subconcept;

  switchTab('home');
  const monthSuffix = effMonth && effMonth !== txDateMonth ? ` → ${formatMonthShort(effMonth)}` : '';
  showToast(`Guardado · ${formatMoney(amount)}${monthSuffix}`, 'Deshacer', () => {
    state.transactions = state.transactions.filter(t => t.id !== newTx.id);
    saveState();
    renderActiveView();
  });
}

// ==========================================================
// VIEW 3B: METAS / OBJETIVOS DE AHORRO (ANILLOS CIRCULARES)
// ==========================================================
function renderProgressRing(pct, color, size = 84, stroke = 8, centerHtml = '') {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = c - (clamped / 100) * c;
  return `
    <div class="ring-wrap" style="width:${size}px; height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring-svg" aria-hidden="true">
        <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" />
        <circle class="ring-fill" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"
          stroke="${color}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" />
      </svg>
      <div class="ring-center">${centerHtml}</div>
    </div>
  `;
}

function renderGoals() {
  const el = document.getElementById('view-goals');
  const mode = state.uiGoalsMode === 'invest' ? 'invest' : 'goals';
  const switcherHtml = `
    <div class="segmented two" role="tablist">
      <button type="button" class="seg-btn ${mode === 'goals' ? 'active' : ''}" data-gm="goals">Huchas</button>
      <button type="button" class="seg-btn ${mode === 'invest' ? 'active' : ''}" data-gm="invest">Inversiones</button>
    </div>
  `;

  if (mode === 'invest') {
    renderInvestments(el, switcherHtml);
    return;
  }

  const totalSaved = state.goals.reduce((s, g) => s + getGoalBreakdown(g.id).available, 0);
  const totalSpentGoals = state.goals.reduce((s, g) => s + getGoalBreakdown(g.id).spentTotal, 0);
  const totalCovered = state.goals.reduce((s, g) => s + getGoalBreakdown(g.id).covered, 0);
  const totalTarget = state.goals.reduce((s, g) => s + (Number(g.target) || 0), 0);
  const globalPct = totalTarget > 0 ? Math.min(100, Math.round((totalCovered / totalTarget) * 100)) : 0;

  el.innerHTML = `
    ${switcherHtml}
    <div class="hero-card">
      <div class="hero-inner goals-hero-flex">
        <div class="goals-hero-left">
          <span class="hero-label">Disponible en huchas</span>
          <div class="hero-amount">${formatMoney(totalSaved)}</div>
          <div class="hero-legend" style="margin-top:0">
            ${totalSpentGoals > 0 ? `<span>Pagado: ${formatMoney(totalSpentGoals)}</span>` : ''}
            <span>Faltan: ${formatMoney(Math.max(0, totalTarget - totalCovered))}</span>
          </div>
        </div>
        ${renderProgressRing(globalPct, '#34D399', 94, 9, `<span class="ring-pct-hero">${globalPct}%</span>`)}
      </div>
    </div>

    <div class="section-head">
      <span class="section-title">Tus huchas separadas</span>
      <button class="section-link" id="btn-new-goal">+ Nueva meta</button>
    </div>

    <div class="goals-grid">
      ${state.goals.map(g => {
        const bk = getGoalBreakdown(g.id);
        const ringColor = bk.pct >= 100 ? '#34D399' : (g.color || '#0A84FF');
        const center = `
          <span style="color:${ringColor}; display:flex">${iconSvg(ICONS[g.icon] ? g.icon : 'target', 22, 2.2)}</span>
          <span class="goal-ring-pct" style="color:${ringColor}">${bk.pct}%</span>
        `;
        return `
          <div class="goal-tile" data-goal-id="${g.id}" style="cursor:pointer">
            ${renderProgressRing(bk.pct, ringColor, 90, 8, center)}
            <div class="goal-tile-name">${escapeHtml(g.name)}</div>
            <div class="goal-tile-amounts"><strong>${formatMoney(bk.available)}</strong> disp. / ${formatMoney(bk.target)}</div>
            <div class="goal-tile-rem">${bk.spentTotal > 0 ? `Pagado ${formatMoney(bk.spentTotal)} · ` : ''}${bk.remaining > 0 ? `Faltan ${formatMoney(bk.remaining)}` : '¡Cubierto!'}</div>
            <div class="goal-tile-actions">
              <button type="button" class="mini-pill-btn" data-spend-goal="${g.id}" style="background:var(--orange-soft); color:var(--orange); padding:6px 10px">− Gasto</button>
              <button type="button" class="mini-pill-btn" data-add-goal="${g.id}" style="padding:6px 11px">+ €</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  el.querySelectorAll('[data-gm]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.uiGoalsMode = btn.dataset.gm;
      saveState();
      renderHeader();
      renderGoals();
    });
  });

  document.getElementById('btn-new-goal').addEventListener('click', () => openGoalSheet(null));
  el.querySelectorAll('.goal-tile').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      openGoalDetailSheet(card.dataset.goalId);
    });
  });
  el.querySelectorAll('[data-spend-goal]').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const g = getGoal(b.dataset.spendGoal);
    if (!g) return;
    ui.addForm.type = 'expense';
    ui.addForm.categoryId = 'gasto_ahorros';
    ui.addForm.subconcept = `Gasto ${g.name}`;
    ui.addForm.goalId = g.id;
    ui.addForm.amount = '';
    ui.addForm.date = todayStr();
    switchTab('add');
    setTimeout(() => { const inp = document.getElementById('add-amount'); if (inp) inp.focus(); }, 80);
  }));
  el.querySelectorAll('[data-add-goal]').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const g = getGoal(b.dataset.addGoal);
    if (!g) return;
    ui.addForm.type = 'savings';
    ui.addForm.categoryId = 'ahorro';
    ui.addForm.subconcept = `Aportación ${g.name}`;
    ui.addForm.goalId = g.id;
    ui.addForm.amount = '';
    ui.addForm.date = todayStr();
    switchTab('add');
    setTimeout(() => { const inp = document.getElementById('add-amount'); if (inp) inp.focus(); }, 80);
  }));
}

function openGoalDetailSheet(goalId) {
  const g = getGoal(goalId);
  if (!g) return;
  const bk = getGoalBreakdown(goalId);
  const ringCol = bk.pct >= 100 ? '#34D399' : (g.color || '#0A84FF');

  openSheet(g.name, `
    <div style="display:flex; align-items:center; gap:14px; background:var(--fill); padding:14px; border-radius:20px">
      ${renderProgressRing(bk.pct, ringCol, 74, 7, `<span style="font-size:13px; font-weight:800; color:${ringCol}">${bk.pct}%</span>`)}
      <div style="flex:1; min-width:0">
        <div style="font-size:21px; font-weight:750; font-variant-numeric:tabular-nums">${formatMoney(bk.available)} <span style="font-size:12px; font-weight:600; color:var(--text-tertiary)">disp.</span></div>
        <div style="font-size:12px; color:var(--text-secondary); margin-top:2px">Ya pagado: <strong>${formatMoney(bk.spentTotal)}</strong> · Meta: ${formatMoney(bk.target)}</div>
        <div style="font-size:12px; font-weight:650; color:var(--accent); margin-top:2px">${bk.remaining > 0 ? `Te faltan ahorrar ${formatMoney(bk.remaining)}` : '¡Objetivo cubierto al 100%!'}</div>
      </div>
    </div>

    <div style="display:flex; gap:8px; flex-wrap:wrap">
      <button type="button" class="bubble-inline-btn" id="gd-add" style="margin:0">+ Aportar</button>
      <button type="button" class="bubble-inline-btn" id="gd-spend" style="margin:0; background:var(--orange-soft); color:var(--orange)">− Apuntar gasto</button>
      <button type="button" class="skip-pill" id="gd-edit" style="padding:8px 13px">Editar meta</button>
    </div>

    <div class="section-head" style="padding:4px 2px 0"><span class="section-title">Movimientos de esta hucha (${bk.movements.length})</span></div>
    ${bk.movements.length ? `
      <div class="imp-list" style="max-height:38vh">
        ${bk.movements.map(t => renderTxRow(t, true)).join('')}
      </div>
    ` : `<p style="font-size:12.5px; color:var(--text-tertiary); text-align:center; padding:8px">Aún no hay aportaciones ni gastos asociados a esta hucha.</p>`}
  `, (body) => {
    body.querySelector('#gd-add').addEventListener('click', () => {
      closeSheet(false);
      ui.addForm.type = 'savings'; ui.addForm.categoryId = 'ahorro';
      ui.addForm.subconcept = `Aportación ${g.name}`; ui.addForm.goalId = g.id;
      ui.addForm.amount = ''; ui.addForm.date = todayStr();
      switchTab('add');
    });
    body.querySelector('#gd-spend').addEventListener('click', () => {
      closeSheet(false);
      ui.addForm.type = 'expense'; ui.addForm.categoryId = 'gasto_ahorros';
      ui.addForm.subconcept = `Gasto ${g.name}`; ui.addForm.goalId = g.id;
      ui.addForm.amount = ''; ui.addForm.date = todayStr();
      switchTab('add');
    });
    body.querySelector('#gd-edit').addEventListener('click', () => {
      closeSheet(false);
      setTimeout(() => openGoalSheet(g.id), 120);
    });
    body.querySelectorAll('.tx-row').forEach(row => {
      row.addEventListener('click', () => {
        closeSheet(false);
        setTimeout(() => openEditTxSheet(row.dataset.txId), 120);
      });
    });
  });
}

// ==========================================================
// INVERSIONES (ACCIONES & ETFs MULTI-PLATAFORMA)
// ==========================================================
const DEFAULT_PLATFORMS = ['Trading 212', 'Trade Republic', 'MyInvestor', 'DEGIRO', 'Interactive Brokers', 'Revolut', 'Indexa Capital', 'Otro'];

function getAssetById(id) {
  return (state.portfolio.assets || []).find(a => a.id === id) || null;
}

function fxFactor(currency) {
  return currency === 'USD' ? (Number(state.portfolio.eurPerUsd) || 0.92) : 1;
}

function recordPortfolioSnapshot() {
  const assets = state.portfolio.assets || [];
  if (!assets.length) return;
  let value = 0, invested = 0;
  for (const a of assets) {
    const st = computeAssetStats(a);
    value += st.valueEur;
    invested += st.investedEur;
  }
  if (!Array.isArray(state.portfolio.history)) state.portfolio.history = [];
  const today = todayStr();
  const snap = { date: today, value: Number(value.toFixed(2)), invested: Number(invested.toFixed(2)) };
  const idx = state.portfolio.history.findIndex(h => h.date === today);
  if (idx >= 0) state.portfolio.history[idx] = snap;
  else state.portfolio.history.push(snap);
  state.portfolio.history.sort((a, b) => a.date.localeCompare(b.date));
  if (state.portfolio.history.length > 365) {
    state.portfolio.history = state.portfolio.history.slice(-365);
  }
}

const CHART_COLORS = ['#0A84FF', '#34D399', '#818CF8', '#F97316', '#EC4899', '#0891B2', '#EAB308', '#9333EA', '#14B8A6', '#F43F5E', '#6366F1', '#84CC16', '#FB923C', '#06B6D4'];

function renderPortfolioLineChart(totalValue, totalInvested) {
  const allHist = Array.isArray(state.portfolio.history) ? state.portfolio.history.slice() : [];
  const today = todayStr();
  if (!allHist.length || allHist[allHist.length - 1].date !== today) {
    allHist.push({ date: today, value: totalValue, invested: totalInvested });
  } else {
    allHist[allHist.length - 1] = { date: today, value: totalValue, invested: totalInvested };
  }

  // Filtrar según rango seleccionado (3M, 6M, Año, Todo)
  const nowD = new Date();
  let cutoff = '';
  if (ui.pfChartRange === '3m') {
    const d = new Date(nowD.getFullYear(), nowD.getMonth() - 3, nowD.getDate());
    cutoff = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  } else if (ui.pfChartRange === '6m') {
    const d = new Date(nowD.getFullYear(), nowD.getMonth() - 6, nowD.getDate());
    cutoff = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  } else if (ui.pfChartRange === 'ytd') {
    cutoff = `${nowD.getFullYear()}-01-01`;
  }

  let filtered = cutoff ? allHist.filter(h => h.date >= cutoff) : allHist;
  if (!filtered.length) filtered = [allHist[allHist.length - 1]];

  const isOrganic = ui.pfChartMode === 'organic';
  const yBase = Number(state.portfolio.yearStartBase) || 0;

  // En modo orgánico (sin aportaciones) mostramos el crecimiento neto (valor - invertido) o relativo al inicio del periodo
  let pts;
  if (isOrganic) {
    const baseNet = filtered[0].value - filtered[0].invested;
    if (filtered.length === 1) {
      const curNet = filtered[0].value - filtered[0].invested;
      pts = [
        { date: 'Inicio', v: 0, base: 0 },
        { date: filtered[0].date, v: curNet, base: 0 }
      ];
    } else {
      pts = filtered.map(h => ({
        date: h.date,
        v: (h.value - h.invested) - baseNet,
        base: 0
      }));
    }
  } else {
    if (filtered.length === 1) {
      const startV = (ui.pfChartRange === 'ytd' && yBase > 0) ? yBase : totalInvested;
      pts = [
        { date: 'Inicio', v: startV, base: startV },
        { date: filtered[0].date, v: filtered[0].value, base: filtered[0].invested }
      ];
    } else {
      pts = filtered.map(h => ({ date: h.date, v: h.value, base: h.invested }));
    }
  }

  const lastPt = pts[pts.length - 1];
  const firstPt = pts[0];
  const diff = isOrganic ? lastPt.v : (lastPt.v - firstPt.v);
  const diffPct = (!isOrganic && firstPt.v > 0) ? (diff / firstPt.v) * 100 : (isOrganic && totalInvested > 0 ? (diff / totalInvested) * 100 : 0);
  const isUp = diff >= 0;
  const sign = diff > 0.01 ? '+' : diff < -0.01 ? '−' : '';
  const strokeCol = isUp ? '#10B981' : '#F43F5E';
  const fillTop = isUp ? 'rgba(16, 185, 129, 0.28)' : 'rgba(244, 63, 94, 0.26)';
  const fillBot = isUp ? 'rgba(16, 185, 129, 0.0)' : 'rgba(244, 63, 94, 0.0)';

  const W = 320, H = 132, padX = 8, padY = 12;
  const allVals = pts.flatMap(p => [p.v, p.base]);
  let minV = Math.min(...allVals);
  let maxV = Math.max(...allVals);
  if (maxV - minV < 1) { minV -= 5; maxV += 5; }
  const range = maxV - minV;

  const xOf = (i) => padX + (i / Math.max(1, pts.length - 1)) * (W - padX * 2);
  const yOf = (v) => padY + (1 - (v - minV) / range) * (H - padY * 2);

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(p.v).toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${xOf(pts.length - 1).toFixed(1)},${H - padY} L${xOf(0).toFixed(1)},${H - padY} Z`;
  const basePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(p.base).toFixed(1)}`).join(' ');
  const lastX = xOf(pts.length - 1).toFixed(1);
  const lastY = yOf(lastPt.v).toFixed(1);

  return `
    <div class="glass-card">
      <div class="section-head" style="padding:0 0 2px">
        <span class="section-title">${isOrganic ? 'Crecimiento orgánico (sin aport.)' : 'Evolución de tu cartera'}</span>
        <span class="pnl-pill ${isUp ? 'pos' : 'neg'}" style="font-size:11px; padding:2px 8px">${sign}${formatMoney(Math.abs(diff))} (${sign}${Math.abs(diffPct).toFixed(1)}%)</span>
      </div>

      <div class="mini-chip-row">
        <button type="button" class="mini-chip ${!isOrganic ? 'active' : ''}" data-pf-mode="total">Con aport.</button>
        <button type="button" class="mini-chip ${isOrganic ? 'active' : ''}" data-pf-mode="organic">Orgánico</button>
        <span style="flex:1"></span>
        <button type="button" class="mini-chip ${ui.pfChartRange === '3m' ? 'active' : ''}" data-pf-range="3m">3M</button>
        <button type="button" class="mini-chip ${ui.pfChartRange === '6m' ? 'active' : ''}" data-pf-range="6m">6M</button>
        <button type="button" class="mini-chip ${ui.pfChartRange === 'ytd' ? 'active' : ''}" data-pf-range="ytd">Año</button>
        <button type="button" class="mini-chip ${ui.pfChartRange === 'all' ? 'active' : ''}" data-pf-range="all">Todo</button>
      </div>

      <div class="line-chart-wrap">
        <svg viewBox="0 0 ${W} ${H}" class="line-chart-svg" preserveAspectRatio="none" aria-label="Evolución de cartera">
          <defs>
            <linearGradient id="pf-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${fillTop}"/>
              <stop offset="100%" stop-color="${fillBot}"/>
            </linearGradient>
          </defs>
          <path d="${basePath}" fill="none" stroke="rgba(142,142,147,0.5)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="${areaPath}" fill="url(#pf-area-grad)"/>
          <path d="${linePath}" fill="none" stroke="${strokeCol}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="${lastX}" cy="${lastY}" r="5" fill="${strokeCol}" stroke="#FFFFFF" stroke-width="2"/>
        </svg>
        <div class="chart-meta-row">
          <span>${filtered.length === 1 ? 'Base' : filtered[0].date.slice(5)}</span>
          <span>Mín ${formatMoney(minV)} · Máx ${formatMoney(maxV)}</span>
          <span>Hoy</span>
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; padding-top:8px; border-top:0.5px solid var(--separator); font-size:11.5px; color:var(--text-secondary)">
        <span>Base inicio año: <strong>${yBase > 0 ? formatMoney(yBase) : 'Automática'}</strong></span>
        <button type="button" class="section-link" id="btn-set-year-base" style="font-size:12px">Fijar base €</button>
      </div>
    </div>
  `;
}

function renderPortfolioRankingChart(assets, statsMap, isYtd) {
  const ranked = assets.map(a => {
    const st = statsMap.get(a.id);
    return {
      a, st,
      pE: isYtd ? st.ytdPnlEur : st.pnlEur,
      pP: isYtd ? st.ytdPnlPct : st.pnlPct
    };
  }).sort((x, y) => y.pP - x.pP);

  const maxAbs = Math.max(5, ...ranked.map(r => Math.abs(r.pP)));
  return `
    <div class="glass-card">
      <div class="section-head" style="padding:0 0 2px">
        <span class="section-title">Mejores y peores (${isYtd ? 'Este año' : 'Total'})</span>
        <span class="pill-tag" style="background:var(--fill); color:var(--text-secondary)">Ranking %</span>
      </div>
      <div class="rank-list">
        ${ranked.map(r => {
          const pos = r.pP >= 0;
          const sign = r.pP > 0.01 ? '+' : r.pP < -0.01 ? '−' : '';
          const w = Math.max(4, Math.round((Math.abs(r.pP) / maxAbs) * 100));
          return `
            <button type="button" class="rank-row" data-open-detail="${r.a.id}">
              <div class="rank-head">
                <span>${escapeHtml(r.a.name)}</span>
                <span style="color:${pos ? 'var(--green)' : 'var(--red)'}; font-variant-numeric:tabular-nums">${sign}${Math.abs(r.pP).toFixed(1)}% · ${sign}${formatMoney(Math.abs(r.pE))}</span>
              </div>
              <div class="rank-track">
                <div class="rank-fill ${pos ? 'pos' : 'neg'}" style="width:${w}%"></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderPortfolioDonutChart(assets, statsMap, totalValue) {
  if (totalValue <= 0) return '';
  const items = assets
    .map(a => ({ a, val: statsMap.get(a.id).valueEur }))
    .filter(x => x.val > 0)
    .sort((x, y) => y.val - x.val);

  const selId = ui.selectedDonutId;
  const selItem = selId ? items.find(x => x.a.id === selId) : null;

  const size = 124, stroke = 18, r = (size - stroke) / 2, c = 2 * Math.PI * r;
  let offset = 0;
  const circles = items.map((it, idx) => {
    const pct = it.val / totalValue;
    const len = pct * c;
    const col = CHART_COLORS[idx % CHART_COLORS.length];
    const dimCls = selItem && selItem.a.id !== it.a.id ? 'dim' : '';
    const svg = `<circle class="donut-slice ${dimCls}" data-donut-pick="${it.a.id}" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-dasharray="${len.toFixed(2)} ${(c - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"/>`;
    offset += len;
    return svg;
  }).join('');

  const centerHtml = selItem
    ? `<span style="font-size:10px; font-weight:700; color:var(--text-secondary)">${escapeHtml((selItem.a.ticker || selItem.a.name).split('.')[0].slice(0, 5))}</span><span style="font-size:13px; font-weight:800">${Math.round((selItem.val / totalValue) * 100)}%</span>`
    : `<span style="font-size:10px; font-weight:600; color:var(--text-tertiary)">Total</span><span style="font-size:13px; font-weight:800">${items.length}</span>`;

  return `
    <div class="glass-card">
      <div class="section-head" style="padding:0">
        <span class="section-title">Peso en cartera</span>
        <span class="pill-tag" style="background:var(--fill); color:var(--text-secondary)">${items.length} activos · desliza</span>
      </div>
      <div class="donut-flex">
        <div class="ring-wrap" style="width:${size}px; height:${size}px">
          <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring-svg">
            <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"/>
            ${circles}
          </svg>
          <div class="ring-center">${centerHtml}</div>
        </div>
        <div class="donut-legend">
          ${items.map((it, idx) => {
            const isSel = selItem && selItem.a.id === it.a.id;
            return `
              <button type="button" class="donut-leg-row ${isSel ? 'active' : ''}" data-donut-pick="${it.a.id}">
                <span class="donut-leg-left">
                  <i class="dot" style="background:${CHART_COLORS[idx % CHART_COLORS.length]}"></i>
                  <span class="donut-leg-name">${escapeHtml(it.a.name)}</span>
                </span>
                <span class="donut-leg-pct">${((it.val / totalValue) * 100).toFixed(1)}%</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
      ${selItem ? `<div style="text-align:center; font-size:12px; font-weight:650; color:var(--accent); margin-top:8px">${escapeHtml(selItem.a.name)}: ${formatMoney(selItem.val)} · <button type="button" class="section-link" data-open-detail="${selItem.a.id}">Ver ficha</button></div>` : ''}
    </div>
  `;
}

function renderBrokersChart(assets) {
  const byPlat = new Map();
  let total = 0;
  for (const a of assets) {
    const st = computeAssetStats(a);
    const fx = fxFactor(a.currency || 'USD');
    for (const l of (a.lots || [])) {
      const platName = String(l.platform || 'Otro').replace(/\s*\([^)]*\)\s*$/, '').trim();
      const valEur = (Number(l.shares) || 0) * st.curPriceNative * fx;
      byPlat.set(platName, (byPlat.get(platName) || 0) + valEur);
      total += valEur;
    }
  }
  if (total <= 0 || byPlat.size === 0) return '';
  const rows = [...byPlat.entries()].sort((a, b) => b[1] - a[1]);
  return `
    <div class="glass-card">
      <div class="section-head" style="padding:0 0 2px">
        <span class="section-title">Por plataforma / broker</span>
        <span class="pill-tag" style="background:var(--fill); color:var(--text-secondary)">${rows.length}</span>
      </div>
      <div class="rank-list">
        ${rows.map(([name, val]) => {
          const pct = Math.round((val / total) * 100);
          return `
            <div class="rank-row">
              <div class="rank-head">
                <span>${escapeHtml(name)}</span>
                <span style="font-variant-numeric:tabular-nums">${formatMoney(val)} · ${pct}%</span>
              </div>
              <div class="rank-track"><div class="rank-fill neu" style="width:${Math.max(4, pct)}%"></div></div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function computeAssetStats(asset) {
  const lots = Array.isArray(asset.lots) ? asset.lots : [];
  let totalShares = 0;
  let totalCostNative = 0;
  for (const l of lots) {
    const sh = Number(l.shares) || 0;
    const pr = Number(l.avgPrice) || 0;
    totalShares += sh;
    totalCostNative += sh * pr;
  }
  const avgPriceNative = totalShares > 0 ? totalCostNative / totalShares : 0;
  const curPriceNative = Number(asset.currentPrice) > 0 ? Number(asset.currentPrice) : avgPriceNative;
  const fx = fxFactor(asset.currency || 'EUR');
  const investedEur = totalCostNative * fx;
  const valueEur = totalShares * curPriceNative * fx;
  const pnlEur = valueEur - investedEur;
  const pnlPct = investedEur > 0 ? (pnlEur / investedEur) * 100 : 0;

  // Rentabilidad del año (YTD): usa ytdPrice si existe; si no, precio medio
  const refYtdNative = Number(asset.ytdPrice) > 0 ? Number(asset.ytdPrice) : avgPriceNative;
  const ytdBaseEur = totalShares * refYtdNative * fx;
  const ytdPnlEur = valueEur - ytdBaseEur;
  const ytdPnlPct = ytdBaseEur > 0 ? (ytdPnlEur / ytdBaseEur) * 100 : 0;

  return {
    totalShares, avgPriceNative, curPriceNative,
    investedEur, valueEur, pnlEur, pnlPct,
    ytdBaseEur, ytdPnlEur, ytdPnlPct,
    platformCount: new Set(lots.map(l => l.platform)).size
  };
}

const YAHOO_SYMBOL_ALIASES = {
  'SXR8': 'SXR8.DE',
  'EUNL': 'EUNL.DE',
  'VWCE': 'VWCE.DE',
  'VUAA': 'VUAA.DE',
  'IS3N': 'IS3N.DE',
  'ZPRV': 'ZPRV.DE',
  'MEUD': 'MEUD.PA',
  'SGLD': 'SGLD.MI',
  'IWDA': 'IWDA.AS',
  'CSPX': 'CSPX.AS',
  'SWDA': 'SWDA.L',
  'EQQQ': 'EQQQ.DE',
  'QDVE': 'QDVE.DE',
  'NOV': 'NOV.DE',
  'NOVO': 'NOVO-B.CO',
  'CELSIUS': 'CELH'
};

async function fetchYahooSingle(symbol) {
  const encoded = encodeURIComponent(symbol.trim());
  const targetUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encoded}?range=ytd&interval=1d`;
  const endpoints = [
    `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`
  ];
  for (const url of endpoints) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 5500) : null;
    try {
      const resp = await fetch(url, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
      if (timer) clearTimeout(timer);
      if (!resp.ok) continue;
      const json = await resp.json();
      const result = json && json.chart && json.chart.result && json.chart.result[0];
      if (!result || !result.meta) continue;
      const price = Number(result.meta.regularMarketPrice);
      const closes = result.indicators && result.indicators.quote && result.indicators.quote[0] && result.indicators.quote[0].close;
      let ytdFirst = null;
      if (Array.isArray(closes)) {
        for (const c of closes) {
          if (typeof c === 'number' && c > 0) { ytdFirst = c; break; }
        }
      }
      if (price > 0) {
        return {
          symbol: symbol.trim().toUpperCase(),
          price,
          ytdPrice: ytdFirst || Number(result.meta.chartPreviousClose) || price,
          currency: result.meta.currency || ''
        };
      }
    } catch {
      if (timer) clearTimeout(timer);
    }
  }
  return null;
}

async function fetchYahooQuote(symbol) {
  const clean = String(symbol || '').trim().toUpperCase();
  if (!clean) return null;

  const candidates = [];
  if (YAHOO_SYMBOL_ALIASES[clean]) candidates.push(YAHOO_SYMBOL_ALIASES[clean]);
  candidates.push(clean);
  if (!clean.includes('.') && clean !== 'EURUSD=X') {
    for (const suf of ['.DE', '.AS', '.MC', '.MI', '.PA']) {
      const c = `${clean}${suf}`;
      if (!candidates.includes(c)) candidates.push(c);
    }
  }

  for (const sym of candidates) {
    const q = await fetchYahooSingle(sym);
    if (q && q.price > 0) return q;
  }
  return null;
}

async function fetchStaticPricesJson() {
  try {
    const resp = await fetch(`./prices.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || !data.quotes) return null;
    return data;
  } catch {
    return null;
  }
}

function findQuoteInStaticMap(quotesMap, rawSymbol) {
  if (!quotesMap || !rawSymbol) return null;
  const clean = String(rawSymbol).trim().toUpperCase();
  const cands = [];
  if (YAHOO_SYMBOL_ALIASES[clean]) cands.push(YAHOO_SYMBOL_ALIASES[clean]);
  cands.push(clean);
  if (!clean.includes('.')) {
    for (const suf of ['.DE', '.AS', '.MC', '.MI', '.PA']) cands.push(`${clean}${suf}`);
  }
  for (const sym of cands) {
    if (quotesMap[sym] && quotesMap[sym].price > 0) {
      return { symbol: sym, ...quotesMap[sym] };
    }
  }
  return null;
}

async function refreshPortfolioPrices(manual = false) {
  const assets = state.portfolio.assets || [];
  if (!assets.length || ui.refreshingQuotes) {
    if (manual && !assets.length) showToast('Añade primero una acción o ETF');
    return;
  }
  ui.refreshingQuotes = true;
  if (ui.activeTab === 'goals' && state.uiGoalsMode === 'invest') renderGoals();

  let updated = 0;
  let sourceLabel = '';
  try {
    // 1) Fuente principal instantánea: prices.json generado por GitHub Actions (3x/día)
    const staticData = await fetchStaticPricesJson();
    const quotesMap = staticData ? staticData.quotes : null;
    if (staticData && staticData.session) {
      const sMap = { apertura_eu: 'Apertura', mitad_sesion: 'Mitad sesión', cierre_final: 'Cierre' };
      sourceLabel = sMap[staticData.session] || 'Sync';
      state.portfolio.lastSession = sourceLabel;
    }

    if (quotesMap && quotesMap['EURUSD=X'] && quotesMap['EURUSD=X'].price > 0) {
      state.portfolio.eurPerUsd = Number((1 / quotesMap['EURUSD=X'].price).toFixed(4));
    } else if (assets.some(a => a.currency === 'USD')) {
      const fx = await fetchYahooQuote('EURUSD=X');
      if (fx && fx.price > 0) state.portfolio.eurPerUsd = Number((1 / fx.price).toFixed(4));
    }

    for (const a of assets) {
      const lookup = a.ticker || a.name;
      if (!lookup) continue;
      let q = findQuoteInStaticMap(quotesMap, lookup);
      if (!q) q = await fetchYahooQuote(lookup);
      if (q && q.price > 0) {
        if (q.symbol && (!a.ticker || a.ticker.toUpperCase() !== q.symbol) && (!a.ticker || !a.ticker.includes('.'))) {
          a.ticker = q.symbol;
        }
        a.currentPrice = Number(Number(q.price).toFixed(4));
        if (q.ytdPrice > 0) a.ytdPrice = Number(Number(q.ytdPrice).toFixed(4));
        if (q.currency === 'EUR' || q.currency === 'USD') a.currency = q.currency;
        a.lastPriceAt = (staticData && staticData.updatedAt) || new Date().toISOString();
        updated++;
      }
    }
    state.portfolio.lastRefresh = (staticData && staticData.updatedAt) || new Date().toISOString();
    recordPortfolioSnapshot();
    saveState();
  } finally {
    ui.refreshingQuotes = false;
  }

  if (ui.activeTab === 'goals' && state.uiGoalsMode === 'invest') renderGoals();
  if (manual) {
    showToast(updated > 0 ? `${sourceLabel ? sourceLabel + ' · ' : ''}Actualizados ${updated} precio${updated > 1 ? 's' : ''}` : 'No se pudo conectar · puedes editar precios a mano');
  }
}

function maybeAutoRefreshPortfolio() {
  const assets = state.portfolio.assets || [];
  if (!assets.length || ui.refreshingQuotes) return;
  const last = state.portfolio.lastRefresh ? new Date(state.portfolio.lastRefresh).getTime() : 0;
  // Auto-actualizar cada ~6 horas (aprox. 2-3 veces al día)
  if (Date.now() - last > 6 * 60 * 60 * 1000) {
    refreshPortfolioPrices(false);
  }
}

function formatLastSync(iso) {
  if (!iso) return 'Sin actualizar';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return 'Sin actualizar';
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())} · ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
}

function canonicalAssetKey(asset) {
  const txt = stripAccents(`${asset.name || ''} ${asset.ticker || ''}`);
  if (txt.includes('novo') || /\b(nvo|nov)\b/.test(txt)) return 'grp_novo';
  if (txt.includes('google') || txt.includes('alphabet') || /\b(googl|goog)\b/.test(txt)) return 'grp_googl';
  if (txt.includes('disney') || /\bdis\b/.test(txt)) return 'grp_dis';
  if (txt.includes('celsius') || /\bcelh\b/.test(txt)) return 'grp_celh';
  for (const st of KNOWN_STOCKS) {
    if (st.match.some(m => txt.includes(m)) || (asset.ticker && asset.ticker.toUpperCase().startsWith(st.ticker.split('.')[0]))) {
      return `grp_${st.ticker.split('.')[0].toLowerCase()}`;
    }
  }
  return `name_${stripAccents(asset.name || asset.ticker || asset.id).replace(/[^a-z0-9]/g, '')}`;
}

function findDuplicateGroups() {
  const map = new Map();
  for (const a of (state.portfolio.assets || [])) {
    const k = canonicalAssetKey(a);
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(a);
  }
  return [...map.values()].filter(arr => arr.length >= 2);
}

function mergeTwoAssets(targetId, sourceId) {
  const target = getAssetById(targetId);
  const source = getAssetById(sourceId);
  if (!target || !source || target.id === source.id) return false;
  const srcFx = fxFactor(source.currency || 'USD');
  const tgtFx = fxFactor(target.currency || 'USD');
  const ratio = tgtFx > 0 ? (srcFx / tgtFx) : 1;

  if (!Array.isArray(target.lots)) target.lots = [];
  for (const l of (source.lots || [])) {
    const convertedPrice = (Number(l.avgPrice) || 0) * ratio;
    target.lots.push({
      ...l,
      id: 'lot_' + uid(),
      platform: l.platform + (source.ticker && source.ticker !== target.ticker ? ` (${source.ticker})` : ''),
      avgPrice: Number(convertedPrice.toFixed(4))
    });
  }
  if ((!target.currentPrice || target.currentPrice <= 0) && source.currentPrice > 0) {
    target.currentPrice = Number((source.currentPrice * ratio).toFixed(4));
  }
  state.portfolio.assets = state.portfolio.assets.filter(a => a.id !== source.id);
  saveState();
  return true;
}

function openMergeAssetsSheet(defaultTargetId = null) {
  const assets = state.portfolio.assets || [];
  if (assets.length < 2) { showToast('Necesitas al menos 2 activos para agrupar'); return; }
  const dupGroups = findDuplicateGroups();
  let targetId = defaultTargetId || (dupGroups[0] ? dupGroups[0][0].id : assets[0].id);
  const selected = new Set(
    dupGroups.length && !defaultTargetId
      ? dupGroups[0].slice(1).map(a => a.id)
      : []
  );

  const draw = () => {
    const target = getAssetById(targetId) || assets[0];
    const doMerge = () => {
      const ids = [...selected].filter(id => id !== target.id);
      if (!ids.length) { showToast('Marca al menos otro activo para agrupar'); return false; }
      for (const sid of ids) mergeTwoAssets(target.id, sid);
      saveState();
      renderGoals();
      showToast(`Agrupados en ${target.name} · precio medio recalculado`);
      return true;
    };

    openSheet('Agrupar en un ticker', `
      <div class="imp-summary" style="flex-direction:column; align-items:stretch; gap:4px">
        <span style="font-size:12px; color:var(--text-secondary)">Activo principal (donde se juntará todo):</span>
        <strong style="color:var(--accent)">${escapeHtml(target.name)} (${escapeHtml(target.ticker || target.currency)})</strong>
      </div>
      <div class="imp-list">
        ${assets.filter(a => a.id !== target.id).map(a => {
          const on = selected.has(a.id);
          return `
            <button type="button" class="imp-row" data-mg-id="${a.id}" style="width:100%; text-align:left">
              <div class="imp-check ${on ? 'on' : ''}">${iconSvg('check', 12, 3)}</div>
              <div class="imp-info">
                <div class="imp-title">${escapeHtml(a.name)} ${a.ticker ? `(${escapeHtml(a.ticker)})` : ''}</div>
                <div class="imp-meta"><span>${(a.lots || []).length} pos.</span><span>${a.currency}</span></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
      <p style="font-size:11.5px; color:var(--text-tertiary); text-align:center">Si mezclas EUR y USD, se convierte automáticamente a <strong>${target.currency}</strong>. Pulsa <strong>Listo</strong> arriba para agrupar.</p>
    `, (body) => {
      body.querySelectorAll('[data-mg-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.mgId;
          if (selected.has(id)) selected.delete(id);
          else selected.add(id);
          draw();
        });
      });
    }, doMerge);
  };
  draw();
}

function openAssetDetailSheet(assetId) {
  const a = getAssetById(assetId);
  if (!a) return;
  const st = computeAssetStats(a);
  const isYtd = ui.investRange === 'ytd';
  const curSym = a.currency === 'USD' ? '$' : '€';
  const pE = isYtd ? st.ytdPnlEur : st.pnlEur;
  const pP = isYtd ? st.ytdPnlPct : st.pnlPct;
  const pCls = pE > 0.01 ? 'pos' : pE < -0.01 ? 'neg' : 'flat';
  const pSign = pE > 0.01 ? '+' : pE < -0.01 ? '−' : '';
  const ringCol = pE > 0.01 ? '#16A34A' : pE < -0.01 ? '#E11D48' : '#8E8E93';
  const ringPct = Math.min(100, Math.max(8, Math.abs(pP) * 2));

  openSheet(a.name, `
    <div style="display:flex; align-items:center; gap:14px; background:var(--fill); padding:14px; border-radius:20px">
      ${renderProgressRing(ringPct, ringCol, 74, 7, `<span style="font-size:12px; font-weight:800; color:${ringCol}">${pSign}${Math.abs(pP).toFixed(1)}%</span>`)}
      <div style="flex:1; min-width:0">
        <div style="font-size:22px; font-weight:750; font-variant-numeric:tabular-nums">${formatMoney(st.valueEur)}</div>
        <div style="font-size:12.5px; color:var(--text-secondary)">${st.totalShares.toLocaleString('es-ES', { maximumFractionDigits: 4 })} típ. · PM ${st.avgPriceNative.toFixed(2)} ${curSym}</div>
        <div style="margin-top:4px"><span class="pnl-pill ${pCls}" style="font-size:11px; padding:2px 8px">${pSign}${formatMoney(Math.abs(pE))} · Actual ${st.curPriceNative.toFixed(2)} ${curSym}</span></div>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:7px">
      ${(a.lots || []).map(l => `
        <button type="button" class="lot-row" data-det-lot="${a.id}|${l.id}" style="width:100%; text-align:left">
          <div class="lot-info">
            <div class="lot-platform">
              <span>${escapeHtml(l.platform)}</span>
              ${l.photo ? `<span style="color:var(--accent); display:inline-flex">${iconSvg('camera', 12, 2.2)}</span>` : ''}
            </div>
            <div class="lot-detail">${Number(l.shares)} típ. × ${Number(l.avgPrice).toFixed(2)} ${curSym} = ${(Number(l.shares) * Number(l.avgPrice)).toFixed(2)} ${curSym}</div>
          </div>
          <span class="bt-chip" style="padding:4px 9px; font-size:11px">Editar</span>
        </button>
      `).join('')}
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap">
      <button type="button" class="bubble-inline-btn" id="det-add-lot" style="margin:0">${iconSvg('plus', 13, 2.6)} Otra plataforma</button>
      <button type="button" class="skip-pill" id="det-edit-asset" style="padding:8px 13px">Editar / Precio</button>
      ${(state.portfolio.assets || []).length >= 2 ? `<button type="button" class="skip-pill" id="det-merge" style="padding:8px 13px; color:var(--indigo)">Agrupar</button>` : ''}
    </div>
  `, (body) => {
    body.querySelectorAll('[data-det-lot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [aid, lid] = btn.dataset.detLot.split('|');
        closeSheet(false);
        setTimeout(() => openLotSheet(aid, lid), 120);
      });
    });
    body.querySelector('#det-add-lot').addEventListener('click', () => {
      closeSheet(false);
      setTimeout(() => openLotSheet(a.id, null), 120);
    });
    body.querySelector('#det-edit-asset').addEventListener('click', () => {
      closeSheet(false);
      setTimeout(() => openAssetSheet(a.id), 120);
    });
    const mg = body.querySelector('#det-merge');
    if (mg) {
      mg.addEventListener('click', () => {
        closeSheet(false);
        setTimeout(() => openMergeAssetsSheet(a.id), 120);
      });
    }
  });
}

function renderInvestments(el, switcherHtml) {
  const allAssets = state.portfolio.assets || [];
  const q = (ui.investQuery || '').trim().toLowerCase();
  const assets = q
    ? allAssets.filter(a => {
        const plats = (a.lots || []).map(l => l.platform).join(' ');
        return `${a.name} ${a.ticker || ''} ${plats}`.toLowerCase().includes(q);
      })
    : allAssets;

  let totalValue = 0, totalInvested = 0, totalYtdBase = 0;
  const statsMap = new Map();
  for (const a of allAssets) {
    const st = computeAssetStats(a);
    statsMap.set(a.id, st);
    totalValue += st.valueEur;
    totalInvested += st.investedEur;
    totalYtdBase += st.ytdBaseEur;
  }
  const isYtd = ui.investRange === 'ytd';
  const pnlEur = isYtd ? (totalValue - totalYtdBase) : (totalValue - totalInvested);
  const pnlBase = isYtd ? totalYtdBase : totalInvested;
  const pnlPct = pnlBase > 0 ? (pnlEur / pnlBase) * 100 : 0;
  const pnlCls = pnlEur > 0.01 ? 'pos' : pnlEur < -0.01 ? 'neg' : 'flat';
  const sign = pnlEur > 0.01 ? '+' : pnlEur < -0.01 ? '−' : '';

  const yearLabel = parseMonthKey(ui.currentMonth).year;
  const layout = state.uiInvestLayout === 'list' ? 'list' : 'grid';
  const dupGroups = findDuplicateGroups();

  el.innerHTML = `
    ${switcherHtml}
    <div class="hero-card">
      <div class="hero-inner">
        <div class="hero-row">
          <span class="hero-label">Cartera total (${allAssets.length} activo${allAssets.length === 1 ? '' : 's'})</span>
          <span class="pnl-pill ${pnlCls}">${sign}${formatMoney(Math.abs(pnlEur))} (${sign}${Math.abs(pnlPct).toFixed(2)}%)</span>
        </div>
        <div class="hero-amount">${formatMoney(totalValue)}</div>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap">
          <div style="display:flex; gap:6px">
            <button type="button" class="hero-pill ${!isYtd ? 'pos' : ''}" id="inv-range-total">Total</button>
            <button type="button" class="hero-pill ${isYtd ? 'pos' : ''}" id="inv-range-ytd">Este año (${yearLabel})</button>
          </div>
          <button type="button" class="hero-pill" id="inv-refresh-btn" style="display:inline-flex; align-items:center; gap:5px">
            <span class="${ui.refreshingQuotes ? 'spin' : ''}" style="display:flex">${iconSvg('refresh', 13, 2.4)}</span>
            <span>${ui.refreshingQuotes ? 'Actualizando…' : `${state.portfolio.lastSession ? state.portfolio.lastSession + ' · ' : ''}${formatLastSync(state.portfolio.lastRefresh)}`}</span>
          </button>
        </div>
        <div class="hero-legend" style="margin-top:12px">
          <span>Invertido: ${formatMoney(totalInvested)}</span>
          <span>1 USD ≈ ${state.portfolio.eurPerUsd} €</span>
        </div>
      </div>
    </div>

    ${allAssets.length ? `
      <div class="search-pill">
        <span style="color:var(--text-tertiary); display:flex">${iconSvg('search', 16, 2.2)}</span>
        <input type="search" id="inv-search" placeholder="Buscar acción, ticker o plataforma…" value="${escapeHtml(ui.investQuery || '')}">
        ${ui.investQuery ? `<button type="button" class="search-clear" id="inv-search-clear">×</button>` : ''}
      </div>
    ` : ''}

    ${dupGroups.length ? `
      <button type="button" class="merge-banner" id="inv-merge-dup">
        <span>Detectadas ${dupGroups.length} acción(es) repetida(s) (${dupGroups.map(g => g[0].name).join(', ')})</span>
        <span class="mini-pill-btn" style="background:var(--indigo-soft); color:var(--indigo); padding:5px 10px">Agrupar</span>
      </button>
    ` : ''}

    <div class="section-head">
      <div style="display:flex; align-items:center; gap:8px">
        <span class="section-title">Activos</span>
        ${allAssets.length ? `<button type="button" class="layout-toggle" id="inv-layout-toggle">${layout === 'grid' ? 'Lista' : 'Cuadrícula'}</button>` : ''}
      </div>
      <div style="display:flex; gap:10px; align-items:center">
        ${allAssets.length >= 2 ? `<button type="button" class="section-link" id="btn-merge-any" style="color:var(--indigo)">Agrupar</button>` : ''}
        <button type="button" class="section-link" id="btn-scan-stock" style="display:inline-flex; align-items:center; gap:4px">${iconSvg('camera', 13, 2.4)} Foto</button>
        <button type="button" class="section-link" id="btn-new-asset">+ Manual</button>
      </div>
    </div>

    ${assets.length ? (layout === 'grid' ? `
      <div class="inv-grid">
        ${assets.map(a => {
          const st = statsMap.get(a.id);
          const pE = isYtd ? st.ytdPnlEur : st.pnlEur;
          const pP = isYtd ? st.ytdPnlPct : st.pnlPct;
          const pSign = pE > 0.01 ? '+' : pE < -0.01 ? '−' : '';
          const ringCol = pE > 0.01 ? '#16A34A' : pE < -0.01 ? '#E11D48' : '#8E8E93';
          const ringFill = Math.min(100, Math.max(8, Math.abs(pP) * 2.2));
          const shortTk = (a.ticker || a.name || '?').split('.')[0].slice(0, 5).toUpperCase();
          const center = `
            <span style="font-size:11.5px; font-weight:800; letter-spacing:-0.02em; color:var(--text)">${escapeHtml(shortTk)}</span>
            <span class="goal-ring-pct" style="color:${ringCol}">${pSign}${Math.abs(pP).toFixed(1)}%</span>
          `;
          return `
            <button type="button" class="inv-tile" data-open-detail="${a.id}">
              ${renderProgressRing(ringFill, ringCol, 86, 8, center)}
              <div class="inv-tile-name">${escapeHtml(a.name)}</div>
              <div class="inv-tile-val">${formatMoney(st.valueEur)}</div>
              <div class="inv-tile-sub">${pSign}${formatMoney(Math.abs(pE))}${st.platformCount > 1 ? ` · ${st.platformCount} plats.` : ''}</div>
            </button>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="cat-stack">
        ${assets.map(a => {
          const st = statsMap.get(a.id);
          const curSym = a.currency === 'USD' ? '$' : '€';
          const pE = isYtd ? st.ytdPnlEur : st.pnlEur;
          const pP = isYtd ? st.ytdPnlPct : st.pnlPct;
          const pCls = pE > 0.01 ? 'pos' : pE < -0.01 ? 'neg' : 'flat';
          const pSign = pE > 0.01 ? '+' : pE < -0.01 ? '−' : '';
          const isOpen = ui.openAssets.has(a.id);
          const shortTk = (a.ticker || a.name || '?').split('.')[0].slice(0, 4).toUpperCase();
          return `
            <div class="cat-card ${isOpen ? 'open' : ''}" data-asset-id="${a.id}">
              <button type="button" class="cat-head" data-toggle-asset="${a.id}">
                <div class="ticker-badge ${a.kind === 'etf' ? 'etf' : ''}">${escapeHtml(shortTk)}</div>
                <div class="cat-meta">
                  <div class="cat-name">${escapeHtml(a.name)}</div>
                  <div class="cat-count">${st.totalShares.toLocaleString('es-ES', { maximumFractionDigits: 4 })} típ. · PM ${st.avgPriceNative.toFixed(2)} ${curSym}${st.platformCount > 1 ? ` · ${st.platformCount} plats.` : ''}</div>
                </div>
                <div class="cat-right">
                  <div class="cat-total-col">
                    <div class="cat-total">${formatMoney(st.valueEur)}</div>
                    <span class="pnl-pill ${pCls}" style="font-size:10.5px; padding:2px 7px; margin-top:2px">${pSign}${Math.abs(pP).toFixed(1)}%</span>
                  </div>
                  <div class="cat-chevron">${iconSvg('chevron', 15, 2.5)}</div>
                </div>
              </button>
              <div class="cat-body-wrap">
                <div class="cat-body-inner">
                  <div class="cat-body">
                    <div class="insight-pill">
                      <span>Precio actual: <strong>${st.curPriceNative.toFixed(2)} ${curSym}</strong></span>
                      <span>${pSign}${formatMoney(Math.abs(pE))}</span>
                    </div>
                    ${(a.lots || []).map(l => `
                      <button type="button" class="lot-row" data-edit-lot="${a.id}|${l.id}" style="width:100%; text-align:left">
                        <div class="lot-info">
                          <div class="lot-platform">
                            <span>${escapeHtml(l.platform)}</span>
                            ${l.photo ? `<span style="color:var(--accent); display:inline-flex">${iconSvg('camera', 12, 2.2)}</span>` : ''}
                          </div>
                          <div class="lot-detail">${Number(l.shares)} típ. × ${Number(l.avgPrice).toFixed(2)} ${curSym} = ${(Number(l.shares) * Number(l.avgPrice)).toFixed(2)} ${curSym}</div>
                        </div>
                        <span class="bt-chip" style="padding:4px 9px; font-size:11px">Editar</span>
                      </button>
                    `).join('')}
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px">
                      <button type="button" class="bubble-inline-btn" data-add-lot="${a.id}">${iconSvg('plus', 13, 2.6)} Añadir en otra plataforma</button>
                      <button type="button" class="skip-pill" data-edit-asset="${a.id}" style="padding:8px 13px">Editar / Precio</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `) : `
      <div class="glass-card empty-state">
        <div class="icon-box" style="margin:0 auto; background:var(--indigo-soft); color:var(--indigo)">${iconSvg('trend', 22)}</div>
        <h3>${q ? 'Sin resultados' : 'Centraliza tus acciones y ETFs'}</h3>
        <p>${q ? 'Prueba con otro nombre, ticker o broker.' : 'Añade tus compras de Trading 212 u otros brokers: calcula tu precio medio real, beneficios/pérdidas y actualiza precios automáticamente.'}</p>
        ${!q ? `
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:12px">
            <button type="button" class="bubble-inline-btn" id="inv-empty-scan" style="margin:0">${iconSvg('camera', 14, 2.4)} Subir captura (auto)</button>
            <button type="button" class="bubble-inline-btn" id="inv-empty-add" style="margin:0; background:var(--fill); color:var(--text)">${iconSvg('plus', 14, 2.6)} Añadir manual</button>
          </div>
        ` : ''}
      </div>
    `}

    ${allAssets.length ? `
      <div class="section-head"><span class="section-title">Gráficos y rendimiento</span></div>
      ${renderPortfolioLineChart(totalValue, totalInvested)}
      ${renderPortfolioRankingChart(allAssets, statsMap, isYtd)}
      ${renderPortfolioDonutChart(allAssets, statsMap, totalValue)}
      ${renderBrokersChart(allAssets)}
    ` : ''}
  `;

  el.querySelectorAll('[data-gm]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.uiGoalsMode = btn.dataset.gm;
      saveState(); renderHeader(); renderGoals();
    });
  });

  const invSearch = document.getElementById('inv-search');
  if (invSearch) {
    invSearch.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      ui.investQuery = e.target.value;
      renderGoals();
      const again = document.getElementById('inv-search');
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch {} }
    });
  }
  const invClr = document.getElementById('inv-search-clear');
  if (invClr) invClr.addEventListener('click', () => { ui.investQuery = ''; renderGoals(); });

  const layToggle = document.getElementById('inv-layout-toggle');
  if (layToggle) {
    layToggle.addEventListener('click', () => {
      state.uiInvestLayout = layout === 'grid' ? 'list' : 'grid';
      saveState(); renderGoals();
    });
  }

  const mergeDup = document.getElementById('inv-merge-dup');
  if (mergeDup) mergeDup.addEventListener('click', () => openMergeAssetsSheet(null));
  const mergeAny = document.getElementById('btn-merge-any');
  if (mergeAny) mergeAny.addEventListener('click', () => openMergeAssetsSheet(null));

  document.getElementById('inv-range-total').addEventListener('click', () => { ui.investRange = 'total'; renderGoals(); });
  document.getElementById('inv-range-ytd').addEventListener('click', () => { ui.investRange = 'ytd'; renderGoals(); });
  document.getElementById('inv-refresh-btn').addEventListener('click', () => refreshPortfolioPrices(true));
  document.getElementById('btn-new-asset').addEventListener('click', () => openAssetSheet(null));
  document.getElementById('btn-scan-stock').addEventListener('click', () => document.getElementById('import-stock-photo').click());
  const emptyScan = document.getElementById('inv-empty-scan');
  if (emptyScan) emptyScan.addEventListener('click', () => document.getElementById('import-stock-photo').click());
  const emptyAdd = document.getElementById('inv-empty-add');
  if (emptyAdd) emptyAdd.addEventListener('click', () => openAssetSheet(null));

  el.querySelectorAll('[data-open-detail]').forEach(btn => {
    btn.addEventListener('click', () => openAssetDetailSheet(btn.dataset.openDetail));
  });
  el.querySelectorAll('[data-toggle-asset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleAsset;
      const card = btn.closest('.cat-card');
      if (ui.openAssets.has(id)) { ui.openAssets.delete(id); card.classList.remove('open'); }
      else { ui.openAssets.add(id); card.classList.add('open'); }
    });
  });
  el.querySelectorAll('[data-add-lot]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); openLotSheet(btn.dataset.addLot, null); });
  });
  el.querySelectorAll('[data-edit-lot]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const [aid, lid] = btn.dataset.editLot.split('|');
      openLotSheet(aid, lid);
    });
  });
  el.querySelectorAll('[data-edit-asset]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); openAssetSheet(btn.dataset.editAsset); });
  });

  el.querySelectorAll('[data-pf-mode]').forEach(btn => {
    btn.addEventListener('click', () => { ui.pfChartMode = btn.dataset.pfMode; renderGoals(); });
  });
  el.querySelectorAll('[data-pf-range]').forEach(btn => {
    btn.addEventListener('click', () => { ui.pfChartRange = btn.dataset.pfRange; renderGoals(); });
  });
  el.querySelectorAll('[data-donut-pick]').forEach(elPick => {
    elPick.addEventListener('click', () => {
      const id = elPick.dataset.donutPick;
      ui.selectedDonutId = ui.selectedDonutId === id ? '' : id;
      renderGoals();
    });
  });
  const baseBtn = document.getElementById('btn-set-year-base');
  if (baseBtn) {
    baseBtn.addEventListener('click', () => {
      openSheet('Base inicio de año', `
        <div class="bubble-grid">
          <div class="bubble-trigger">
            <span class="bt-caption">Valor 1 Ene (€)</span>
            <input type="number" step="0.01" inputmode="decimal" id="yb-val" class="bt-input" style="font-weight:700; color:var(--accent)" placeholder="Ej. 11500" value="${state.portfolio.yearStartBase || ''}">
          </div>
        </div>
        <p style="font-size:12px; color:var(--text-tertiary); text-align:center">Pon el valor con el que empezaste el año (ej. 11.500 €) para comparar el balance anual. Pulsa <strong>Listo</strong> arriba.</p>
      `, null, () => {
        const inp = document.getElementById('yb-val');
        const v = parseFloat(String(inp ? inp.value : '').replace(',', '.')) || 0;
        state.portfolio.yearStartBase = v;
        saveState();
        renderGoals();
        showToast(v > 0 ? `Base fijada en ${formatMoney(v)}` : 'Base automática');
        return true;
      });
    });
  }

  maybeAutoRefreshPortfolio();
}

function openAssetSheet(assetId, prefill = null) {
  const existing = assetId ? getAssetById(assetId) : null;
  let draftName = existing ? existing.name : (prefill && prefill.name ? prefill.name : '');
  let draftTicker = existing ? (existing.ticker || '') : (prefill && prefill.ticker ? prefill.ticker : '');
  let draftCur = existing ? (existing.currency || 'USD') : (prefill && prefill.currency ? prefill.currency : 'USD');
  let draftKind = existing ? (existing.kind || 'stock') : (prefill && prefill.kind ? prefill.kind : 'stock');
  let draftPrice = existing && existing.currentPrice ? String(existing.currentPrice) : (prefill && prefill.currentPrice ? String(prefill.currentPrice) : '');
  let draftYtd = existing && existing.ytdPrice ? String(existing.ytdPrice) : '';
  // Primer lote rápido si es nuevo activo
  let draftPlatform = (prefill && prefill.platform) ? prefill.platform : 'Trading 212';
  let draftShares = (prefill && prefill.shares) ? String(prefill.shares) : '';
  let draftAvg = (prefill && prefill.avgPrice) ? String(prefill.avgPrice) : '';
  let draftPhoto = (prefill && prefill.photo) ? prefill.photo : '';

  const sync = () => {
    const b = document.getElementById('sheet-body');
    const get = (id) => b.querySelector(id);
    if (get('#as-name')) draftName = get('#as-name').value;
    if (get('#as-ticker')) draftTicker = get('#as-ticker').value;
    if (get('#as-price')) draftPrice = get('#as-price').value;
    if (get('#as-ytd')) draftYtd = get('#as-ytd').value;
    if (get('#as-shares')) draftShares = get('#as-shares').value;
    if (get('#as-avg')) draftAvg = get('#as-avg').value;
  };

  const draw = () => {
    const saveAsset = () => {
      sync();
      const name = draftName.trim();
      const ticker = draftTicker.trim().toUpperCase();
      if (!name) { showToast('Escribe un nombre'); return false; }
      const cp = parseFloat(String(draftPrice).replace(',', '.')) || 0;
      const yp = parseFloat(String(draftYtd).replace(',', '.')) || 0;
      if (existing) {
        existing.name = name; existing.ticker = ticker; existing.currency = draftCur;
        existing.kind = draftKind; existing.currentPrice = cp; existing.ytdPrice = yp;
      } else {
        const lots = [];
        const sh = parseFloat(String(draftShares).replace(',', '.')) || 0;
        const av = parseFloat(String(draftAvg).replace(',', '.')) || 0;
        if (sh > 0 && av > 0) {
          lots.push({ id: 'lot_' + uid(), platform: draftPlatform, shares: sh, avgPrice: av, photo: draftPhoto });
        }
        state.portfolio.assets.push({
          id: 'ast_' + uid(), name, ticker, currency: draftCur, kind: draftKind,
          currentPrice: cp || av, ytdPrice: yp, lots
        });
      }
      recordPortfolioSnapshot();
      saveState(); renderGoals();
      showToast(existing ? 'Activo actualizado' : `"${name}" añadido`);
      if (!existing && ticker) setTimeout(() => refreshPortfolioPrices(false), 150);
      return true;
    };

    openSheet(existing ? 'Editar activo' : 'Nuevo activo', `
      <div class="bubble-grid">
        <div class="bubble-trigger">
          <span class="bt-caption">Nombre</span>
          <input type="text" id="as-name" class="bt-input" placeholder="Ej. Apple, MSCI World…" value="${escapeHtml(draftName)}">
        </div>
        <div class="bubble-trigger">
          <span class="bt-caption">Ticker Yahoo</span>
          <input type="text" id="as-ticker" class="bt-input" placeholder="Ej. AAPL, VWCE.DE" value="${escapeHtml(draftTicker)}" style="text-transform:uppercase">
        </div>
        <button type="button" class="bubble-trigger" id="as-pick-kind">
          <span class="bt-caption">Tipo</span>
          <span class="bt-chip">${draftKind === 'etf' ? 'ETF' : 'Acción'} ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <button type="button" class="bubble-trigger" id="as-pick-cur">
          <span class="bt-caption">Moneda</span>
          <span class="bt-chip">${draftCur} ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <div class="bubble-trigger">
          <span class="bt-caption">Precio actual</span>
          <input type="number" step="0.0001" inputmode="decimal" id="as-price" class="bt-input" placeholder="Auto con ticker" value="${escapeHtml(draftPrice)}">
        </div>
        <div class="bubble-trigger">
          <span class="bt-caption">Precio inicio año</span>
          <input type="number" step="0.0001" inputmode="decimal" id="as-ytd" class="bt-input" placeholder="Auto / Opcional" value="${escapeHtml(draftYtd)}">
        </div>
        ${!existing ? `
          <button type="button" class="bubble-trigger" id="as-pick-plat">
            <span class="bt-caption">1ª plataforma</span>
            <span class="bt-chip">${escapeHtml(draftPlatform)} ${iconSvg('chevron', 13, 2.5)}</span>
          </button>
          <div class="bubble-trigger">
            <span class="bt-caption">Títulos / Particip.</span>
            <input type="number" step="0.0001" inputmode="decimal" id="as-shares" class="bt-input" placeholder="Ej. 5" value="${escapeHtml(draftShares)}">
          </div>
          <div class="bubble-trigger">
            <span class="bt-caption">Precio medio compra</span>
            <input type="number" step="0.0001" inputmode="decimal" id="as-avg" class="bt-input" placeholder="Ej. 150.50" value="${escapeHtml(draftAvg)}">
          </div>
        ` : ''}
      </div>
      ${existing ? `<button type="button" class="primary-btn danger" id="as-del">Eliminar activo</button>` : ''}
    `, (body) => {
      body.querySelector('#as-pick-kind').addEventListener('click', () => {
        sync();
        openBubblePicker({
          title: 'Tipo', selected: draftKind, chips: true,
          options: [{ value: 'stock', label: 'Acción' }, { value: 'etf', label: 'ETF' }],
          onSelect: (v) => { draftKind = v; draw(); }
        });
      });
      body.querySelector('#as-pick-cur').addEventListener('click', () => {
        sync();
        openBubblePicker({
          title: 'Moneda', selected: draftCur, chips: true,
          options: [{ value: 'EUR', label: 'EUR (€)' }, { value: 'USD', label: 'USD ($)' }],
          onSelect: (v) => { draftCur = v; draw(); }
        });
      });
      const platBtn = body.querySelector('#as-pick-plat');
      if (platBtn) {
        platBtn.addEventListener('click', () => {
          sync();
          openBubblePicker({
            title: 'Plataforma / Broker', selected: draftPlatform, chips: true,
            options: DEFAULT_PLATFORMS.map(p => ({ value: p, label: p })),
            onSelect: (v) => { draftPlatform = v; draw(); }
          });
        });
      }
      const del = body.querySelector('#as-del');
      if (del) {
        del.addEventListener('click', () => {
          state.portfolio.assets = state.portfolio.assets.filter(a => a.id !== existing.id);
          saveState(); closeSheet(false); renderGoals(); showToast('Activo eliminado');
        });
      }
    }, saveAsset);
  };
  draw();
}

function openLotSheet(assetId, lotId) {
  const asset = getAssetById(assetId);
  if (!asset) return;
  const existing = lotId ? (asset.lots || []).find(l => l.id === lotId) : null;
  let draftPlatform = existing ? existing.platform : 'Trading 212';
  let draftShares = existing ? String(existing.shares) : '';
  let draftAvg = existing ? String(existing.avgPrice) : '';
  let draftPhoto = existing ? (existing.photo || '') : '';

  const sync = () => {
    const b = document.getElementById('sheet-body');
    const sEl = b.querySelector('#lot-shares');
    const aEl = b.querySelector('#lot-avg');
    if (sEl) draftShares = sEl.value;
    if (aEl) draftAvg = aEl.value;
  };

  const draw = () => {
    const saveLot = () => {
      sync();
      const shares = parseFloat(String(draftShares).replace(',', '.'));
      const avgPrice = parseFloat(String(draftAvg).replace(',', '.'));
      if (!shares || shares <= 0 || !avgPrice || avgPrice <= 0) {
        showToast('Pon títulos y precio medio válidos'); return false;
      }
      if (!Array.isArray(asset.lots)) asset.lots = [];
      if (existing) {
        existing.platform = draftPlatform; existing.shares = shares;
        existing.avgPrice = avgPrice; existing.photo = draftPhoto;
      } else {
        asset.lots.push({ id: 'lot_' + uid(), platform: draftPlatform, shares, avgPrice, photo: draftPhoto });
      }
      recordPortfolioSnapshot();
      saveState(); renderGoals();
      showToast('Posición guardada · precio medio recalculado');
      return true;
    };

    openSheet(existing ? 'Editar posición' : `Añadir ${asset.name}`, `
      <div class="bubble-grid">
        <button type="button" class="bubble-trigger" id="lot-pick-plat">
          <span class="bt-caption">Plataforma</span>
          <span class="bt-chip">${escapeHtml(draftPlatform)} ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <div class="bubble-trigger">
          <span class="bt-caption">Títulos / Particip.</span>
          <input type="number" step="0.0001" inputmode="decimal" id="lot-shares" class="bt-input" placeholder="Ej. 3.5" value="${escapeHtml(draftShares)}">
        </div>
        <div class="bubble-trigger">
          <span class="bt-caption">Precio medio (${asset.currency === 'USD' ? '$' : '€'})</span>
          <input type="number" step="0.0001" inputmode="decimal" id="lot-avg" class="bt-input" placeholder="Ej. 165.20" value="${escapeHtml(draftAvg)}">
        </div>
        <div class="bubble-trigger">
          <div class="bt-left">
            ${draftPhoto
              ? `<img src="${draftPhoto}" class="photo-thumb" id="lot-photo-prev" alt="Captura">`
              : `<div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('camera', 16)}</div>`
            }
            <div>
              <span class="bt-caption">Captura broker</span>
              <span class="bt-value" style="font-size:13px; color:var(--text-secondary)">${draftPhoto ? 'Toca para ampliar' : 'Opcional'}</span>
            </div>
          </div>
          <div style="display:flex; gap:6px; align-items:center">
            ${draftPhoto ? `<button type="button" class="skip-pill" id="lot-photo-rem">Quitar</button>` : ''}
            <label class="bt-chip" style="cursor:pointer; color:var(--accent)">
              ${draftPhoto ? 'Cambiar' : 'Subir'}
              <input type="file" id="lot-photo-inp" accept="image/*" hidden>
            </label>
          </div>
        </div>
      </div>
      ${existing ? `<button type="button" class="primary-btn danger" id="lot-del">Eliminar posición</button>` : ''}
    `, (body) => {
      body.querySelector('#lot-pick-plat').addEventListener('click', () => {
        sync();
        openBubblePicker({
          title: 'Plataforma / Broker', selected: draftPlatform, chips: true,
          options: DEFAULT_PLATFORMS.map(p => ({ value: p, label: p })),
          onSelect: (v) => { draftPlatform = v; draw(); }
        });
      });
      const pInp = body.querySelector('#lot-photo-inp');
      if (pInp) pInp.addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        sync();
        compressImageFile(f, (url) => { draftPhoto = url; draw(); showToast('Captura adjuntada'); });
      });
      const pRem = body.querySelector('#lot-photo-rem');
      if (pRem) pRem.addEventListener('click', () => { sync(); draftPhoto = ''; draw(); });
      const pPrev = body.querySelector('#lot-photo-prev');
      if (pPrev) pPrev.addEventListener('click', () => openPhotoLightbox(draftPhoto));
      const del = body.querySelector('#lot-del');
      if (del) {
        del.addEventListener('click', () => {
          asset.lots = asset.lots.filter(l => l.id !== existing.id);
          saveState(); closeSheet(false); renderGoals(); showToast('Posición eliminada');
        });
      }
    }, saveLot);
  };
  draw();
}

function openGoalSheet(goalId) {
  const existing = goalId ? getGoal(goalId) : null;
  let draftName = existing ? existing.name : '';
  let draftTarget = existing ? String(existing.target) : '';
  let draftInit = existing ? String(existing.initialSaved || 0) : '0';
  let icon = existing ? existing.icon : 'home';
  let color = existing ? existing.color : '#007AFF';
  const colorChoices = [
    { value: '#EAB308', bg: 'rgba(234, 179, 8, 0.16)', label: 'Amarillo' },
    { value: '#007AFF', bg: 'rgba(0, 122, 255, 0.12)', label: 'Azul' },
    { value: '#0891B2', bg: 'var(--teal-soft)', label: 'Turquesa' },
    { value: '#F97316', bg: 'var(--orange-soft)', label: 'Naranja' },
    { value: '#16A34A', bg: 'var(--green-soft)', label: 'Verde' },
    { value: '#9333EA', bg: 'var(--purple-soft)', label: 'Morado' },
    { value: '#EC4899', bg: 'var(--pink-soft)', label: 'Rosa' }
  ];

  const syncDrafts = () => {
    const body = document.getElementById('sheet-body');
    const nEl = body.querySelector('#g-name');
    const tEl = body.querySelector('#g-target');
    const iEl = body.querySelector('#g-init');
    if (nEl) draftName = nEl.value;
    if (tEl) draftTarget = tEl.value;
    if (iEl) draftInit = iEl.value;
  };

  const draw = () => {
    const bg = (colorChoices.find(c => c.value === color) || colorChoices[0]).bg;
    const saveGoal = () => {
      syncDrafts();
      const name = draftName.trim();
      const target = parseFloat(String(draftTarget).replace(',', '.'));
      const initialSaved = parseFloat(String(draftInit).replace(',', '.')) || 0;
      if (!name || !target || target <= 0) { showToast('Pon nombre y objetivo válido'); return false; }
      const chosenBg = (colorChoices.find(c => c.value === color) || colorChoices[0]).bg;
      if (existing) {
        existing.name = name; existing.target = target; existing.initialSaved = initialSaved;
        existing.icon = icon; existing.color = color; existing.bg = chosenBg;
      } else {
        state.goals.push({ id: 'goal_' + uid(), name, icon, color, bg: chosenBg, target, initialSaved });
      }
      saveState(); renderGoals();
      showToast(existing ? 'Objetivo guardado' : `Meta "${name}" creada`);
      return true;
    };

    openSheet(existing ? 'Editar objetivo' : 'Nuevo objetivo', `
      <div class="bubble-grid">
        <div class="bubble-trigger">
          <div class="bt-left" style="flex:1">
            ${renderIconBox({ icon, color, bg }, 'sm')}
            <input type="text" id="g-name" class="bt-input" style="text-align:left" placeholder="Ej. Entrada piso, Viaje, Obra…" value="${escapeHtml(draftName)}">
          </div>
        </div>
        <div class="bubble-trigger">
          <span class="bt-caption">Meta (€)</span>
          <input type="number" inputmode="decimal" id="g-target" class="bt-input" style="font-weight:700; color:var(--accent)" placeholder="5000" value="${escapeHtml(draftTarget)}">
        </div>
        <div class="bubble-trigger">
          <span class="bt-caption">Ya ahorrado (€)</span>
          <input type="number" inputmode="decimal" id="g-init" class="bt-input" placeholder="0" value="${escapeHtml(draftInit)}">
        </div>
        <button type="button" class="bubble-trigger" id="g-pick-icon">
          <span class="bt-caption">Icono</span>
          <span class="bt-chip">${escapeHtml(icon)} ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <button type="button" class="bubble-trigger" id="g-pick-color">
          <span class="bt-caption">Color</span>
          <span class="bt-chip" style="gap:6px"><i class="dot" style="background:${color}; width:10px; height:10px"></i>${(colorChoices.find(c => c.value === color) || colorChoices[0]).label} ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
      </div>
      ${existing ? `<button type="button" class="primary-btn danger" id="g-del">Eliminar objetivo</button>` : ''}
    `, (body) => {
      body.querySelector('#g-name').addEventListener('input', (e) => { draftName = e.target.value; });
      body.querySelector('#g-target').addEventListener('input', (e) => { draftTarget = e.target.value; });
      body.querySelector('#g-init').addEventListener('input', (e) => { draftInit = e.target.value; });
      body.querySelector('#g-pick-icon').addEventListener('click', () => {
        syncDrafts();
        openBubblePicker({
          title: 'Icono', selected: icon, chips: true,
          options: ['star', 'home', 'plane', 'wrench', 'car', 'shield', 'gift', 'heart', 'paw'].map(k => ({ value: k, label: k })),
          onSelect: (v) => { icon = v; draw(); }
        });
      });
      body.querySelector('#g-pick-color').addEventListener('click', () => {
        syncDrafts();
        openBubblePicker({
          title: 'Color', selected: color,
          options: colorChoices.map(c => ({
            value: c.value,
            label: c.label,
            iconHtml: `<div class="icon-box xs" style="background:${c.bg}"><i class="dot" style="background:${c.value}; width:12px; height:12px"></i></div>`
          })),
          onSelect: (v) => { color = v; draw(); }
        });
      });
      const del = body.querySelector('#g-del');
      if (del) {
        del.addEventListener('click', () => {
          state.goals = state.goals.filter(x => x.id !== existing.id);
          saveState(); closeSheet(false); renderGoals();
          showToast('Objetivo eliminado');
        });
      }
    }, saveGoal);
  };
  draw();
}

// ==========================================================
// VIEW 4: EVOLUCIÓN CON FILTROS, APRENDIZAJE Y AJUSTES
// ==========================================================
function renderHistory() {
  const el = document.getElementById('view-history');
  const flt = ui.filters;
  const curYear = parseMonthKey(ui.currentMonth).year;
  const curMonthIdx = parseMonthKey(ui.currentMonth).month; // 0..11
  const isYearMode = flt.months === 'ytd' || (typeof flt.months === 'string' && flt.months.startsWith('year:'));
  const targetYear = (typeof flt.months === 'string' && flt.months.startsWith('year:'))
    ? Number(flt.months.split(':')[1])
    : curYear;
  const nMonths = isYearMode ? 12 : (Number(flt.months) || 6);
  const months = [];
  if (isYearMode) {
    // Mostramos los 12 meses del año seleccionado (Ene → Dic) con scroll horizontal
    for (let m = 0; m < 12; m++) months.push(`${targetYear}-${pad2(m + 1)}`);
  } else {
    for (let i = -(nMonths - 1); i <= 0; i++) months.push(shiftMonthKey(ui.currentMonth, i));
  }
  const monthSet = new Set(months);
  const realNow = new Date();
  const effectiveMonthCount = isYearMode
    ? ((targetYear < realNow.getFullYear() || (targetYear === realNow.getFullYear() && realNow.getMonth() === 11)) ? 12 : Math.max(1, realNow.getMonth() + 1))
    : nMonths;
  const periodLabel = isYearMode ? `Año ${targetYear}` : `${nMonths} meses`;

  const selectedCatIds = Array.isArray(flt.categoryIds) ? flt.categoryIds : [];
  const qNorm = stripAccents((flt.query || '').trim());
  const qTokens = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];
  const isFiltered = flt.type !== 'all' || selectedCatIds.length > 0 || qTokens.length > 0;
  const filteredTxs = state.transactions.filter(t => {
    const mk = getTxMonth(t);
    if (!qTokens.length && !monthSet.has(mk)) return false;
    if (flt.type !== 'all' && t.type !== flt.type) return false;
    if (selectedCatIds.length > 0 && !selectedCatIds.includes(t.categoryId)) return false;
    if (qTokens.length) {
      const cat = getCat(t.categoryId);
      const goal = t.goalId ? getGoal(t.goalId) : null;
      const hay = stripAccents(`${t.subconcept || ''} ${t.note || ''} ${cat.name} ${goal ? goal.name : ''} ${t.amount}`);
      if (!qTokens.every(tok => hay.includes(tok))) return false;
    }
    return true;
  }).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const series = months.map(mk => {
    if (!isFiltered) return { mk, ...getMonthTotals(mk), val: 0 };
    const val = filteredTxs.filter(t => getTxMonth(t) === mk).reduce((s, t) => s + (Number(t.amount) || 0), 0);
    return { mk, val };
  });

  const maxVal = isFiltered
    ? Math.max(50, ...series.map(s => s.val))
    : Math.max(100, ...series.flatMap(s => [s.income, s.expense, s.savings]));

  const totalFiltered = filteredTxs.reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const avgFiltered = totalFiltered / effectiveMonthCount;
  const peakFiltered = isFiltered ? Math.max(0, ...series.map(s => s.val)) : Math.max(0, ...series.map(s => s.expense));
  const selectedMonthTotals = getMonthTotals(ui.currentMonth);
  const selectedMonthTxs = getMonthTx(ui.currentMonth);
  const isWideChart = months.length > 6;

  const typeLabels = { all: 'Todo', expense: 'Gastos', savings: 'Ahorro / Inv.', income: 'Ingresos' };
  const catLabel = selectedCatIds.length === 0
    ? 'Categorías'
    : selectedCatIds.length === 1
      ? getCat(selectedCatIds[0]).name
      : `${selectedCatIds.length} categorías`;
  const barColor = flt.type === 'income' ? '#34D399' : flt.type === 'savings' ? '#818CF8' : '#0A84FF';

  const habits = computeLearnedHabits(ui.currentMonth);
  const pending = habits.filter(h => !h.addedThisMonth && !h.skippedThisMonth && !getCat(h.categoryId).variableMonthly);
  const forecasts = computeForecastForMonth(ui.currentMonth);
  const fcOpen = ui.openCats.has('__forecast__');
  const fcPendingSum = forecasts.filter(x => !x.paidThisMonth && !x.skipped).reduce((s, x) => s + x.expectedAmount, 0);
  const fcDoneCount = forecasts.filter(x => x.paidThisMonth).length;
  const habitsOpen = ui.openCats.has('__habits__');
  const histTxsOpen = ui.openCats.has('__hist_txs__');
  const settingsOpen = ui.openCats.has('__settings__');
  const themeLabels = { auto: 'Automático', light: 'Claro', dark: 'Oscuro' };

  el.innerHTML = `
    <div class="search-pill">
      <span style="color:var(--text-tertiary); display:flex">${iconSvg('search', 17, 2.2)}</span>
      <input type="search" id="flt-search" placeholder="Buscar concepto, nota, categoría o €…" value="${escapeHtml(flt.query || '')}">
      ${flt.query ? `<button type="button" class="search-clear" id="flt-search-clear" aria-label="Borrar búsqueda">×</button>` : ''}
    </div>

    <div class="filter-bar">
      <button class="filter-pill ${flt.type !== 'all' ? 'active' : ''}" id="flt-type">${iconSvg('filter', 13, 2.4)} ${typeLabels[flt.type]}</button>
      <button class="filter-pill ${selectedCatIds.length ? 'active' : ''}" id="flt-cat">${escapeHtml(catLabel)}</button>
      <button class="filter-pill" id="flt-months">${periodLabel}</button>
      ${isFiltered ? `<button class="filter-pill" id="flt-reset" style="color:var(--red)">Limpiar</button>` : ''}
    </div>

    ${isFiltered ? `
      <div class="sum-banner">
        <div>
          <span class="sum-banner-label">Sumatorio (${filteredTxs.length} mov. · ${qTokens.length ? 'todos los meses' : periodLabel})</span>
          <div style="font-size:11.5px; opacity:0.8">${escapeHtml(selectedCatIds.length ? selectedCatIds.map(id => getCat(id).name).join(' + ') : (qTokens.length ? `"${flt.query.trim()}"` : typeLabels[flt.type]))}</div>
        </div>
        <span class="sum-banner-val">${formatMoney(totalFiltered)}</span>
      </div>
    ` : ''}

    <div class="glass-card">
      <div class="section-head" style="padding:0 0 6px">
        <span class="section-title">${isFiltered ? `Evolución · ${escapeHtml(selectedCatIds.length ? catLabel : typeLabels[flt.type])}` : (isYearMode ? `Año ${curYear} (ciclo nómina)` : `Últimos ${nMonths} meses`)}</span>
        <span class="pill-tag" style="background:var(--fill); color:var(--text-secondary)">${filteredTxs.length} mov.</span>
      </div>
      ${state.transactions.length === 0 ? `
        <div class="empty-state" style="padding:20px 10px">
          <p>Aún no tienes datos registrados. Añade un movimiento o <strong>sube tu extracto del banco (PDF o CSV)</strong> para categorizar todo 2026 en segundos.</p>
          <button type="button" class="bubble-inline-btn" id="btn-empty-import-bank" style="margin:12px auto 0">${iconSvg('plus', 14, 2.6)} Subir extracto (PDF / CSV)</button>
        </div>
      ` : `
      <div class="chart-scroll" id="chart-scroll">
        <div class="chart-bars ${isWideChart ? 'wide' : ''}">
          ${series.map(s => {
            const lbl = MONTHS_SHORT[parseMonthKey(s.mk).month];
            if (isFiltered) {
              const h = s.val > 0 ? Math.max(4, Math.round((s.val / maxVal) * 100)) : 2;
              const shortV = state.privacyMode ? '••' : (s.val >= 1000 ? `${(s.val / 1000).toFixed(1)}k` : (s.val > 0 ? Math.round(s.val) : ''));
              return `
                <button type="button" class="chart-col ${s.mk === ui.currentMonth ? 'selected' : ''}" data-pick-month="${s.mk}">
                  <span class="chart-val-top">${shortV}</span>
                  <div class="chart-stack"><div class="chart-bar filtered" style="height:${h}%; background:${barColor}"></div></div>
                  <span class="chart-lbl">${lbl}</span>
                </button>
              `;
            }
            const incH = s.income > 0 ? Math.max(4, Math.round((s.income / maxVal) * 100)) : 2;
            const expH = s.expense > 0 ? Math.max(4, Math.round((s.expense / maxVal) * 100)) : 2;
            const savH = s.savings > 0 ? Math.max(4, Math.round((s.savings / maxVal) * 100)) : 2;
            return `
              <button type="button" class="chart-col ${s.mk === ui.currentMonth ? 'selected' : ''}" data-pick-month="${s.mk}">
                <div class="chart-stack">
                  <div class="chart-bar income" style="height:${incH}%"></div>
                  <div class="chart-bar expense" style="height:${expH}%"></div>
                  <div class="chart-bar savings" style="height:${savH}%"></div>
                </div>
                <span class="chart-lbl">${lbl}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
      ${isWideChart ? `<div style="text-align:center; font-size:10.5px; color:var(--text-tertiary); margin-top:2px">← Desliza para ver los ${months.length} meses · toca un mes para revisarlo →</div>` : ''}
      ${isFiltered ? `
        <div class="kpi-strip">
          <div class="kpi-box"><span class="kpi-label">Total</span><span class="kpi-val">${formatMoney(totalFiltered)}</span></div>
          <div class="kpi-box"><span class="kpi-label">Media / ${effectiveMonthCount}m</span><span class="kpi-val">${formatMoney(Math.round(avgFiltered))}</span></div>
          <div class="kpi-box"><span class="kpi-label">Mes más alto</span><span class="kpi-val">${formatMoney(peakFiltered)}</span></div>
        </div>
      ` : `
        <div class="month-detail-strip">
          <div class="md-box"><span class="md-lbl">Ing. ${MONTHS_SHORT[parseMonthKey(ui.currentMonth).month]}</span><span class="md-val inc">${formatMoney(selectedMonthTotals.income)}</span></div>
          <div class="md-box"><span class="md-lbl">Gastos</span><span class="md-val">${formatMoney(selectedMonthTotals.expense)}</span></div>
          <div class="md-box"><span class="md-lbl">Ahorro/Inv.</span><span class="md-val sav">${formatMoney(selectedMonthTotals.savings)}</span></div>
        </div>
        <div class="hero-legend" style="justify-content:center; color:var(--text-secondary)">
          <span><i class="dot" style="background:#34D399"></i>Ingresos</span>
          <span><i class="dot" style="background:#0A84FF"></i>Gastos</span>
          <span><i class="dot" style="background:#818CF8"></i>Ahorro / Inv.</span>
        </div>
      `}
      `}
    </div>

    ${isFiltered ? `
      <div class="cat-card ${histTxsOpen ? 'open' : ''}" id="hist-txs-card">
        <button type="button" class="cat-head" id="hist-txs-toggle" aria-expanded="${histTxsOpen}">
          <div class="icon-box sm" style="background:rgba(0,122,255,0.12); color:var(--accent)">${iconSvg('layers', 17)}</div>
          <div class="cat-meta">
            <div class="cat-name">Movimientos filtrados</div>
            <div class="cat-count">${filteredTxs.length} movimiento${filteredTxs.length === 1 ? '' : 's'} · toca para ${histTxsOpen ? 'ocultar' : 'ver'}</div>
          </div>
          <div class="cat-chevron">${iconSvg('chevron', 15, 2.5)}</div>
        </button>
        <div class="cat-body-wrap">
          <div class="cat-body-inner">
            <div class="cat-body">
              ${filteredTxs.length ? `<div class="tx-list">${filteredTxs.map(t => renderTxRow(t, false)).join('')}</div>` : `<p style="font-size:13px; color:var(--text-tertiary)">Sin movimientos con este filtro.</p>`}
            </div>
          </div>
        </div>
      </div>
    ` : selectedMonthTxs.length ? `
      <div class="cat-card ${histTxsOpen ? 'open' : ''}" id="hist-txs-card">
        <button type="button" class="cat-head" id="hist-txs-toggle" aria-expanded="${histTxsOpen}">
          <div class="icon-box sm" style="background:rgba(0,122,255,0.12); color:var(--accent)">${iconSvg('calendar', 17)}</div>
          <div class="cat-meta">
            <div class="cat-name">Movimientos de ${formatMonthLong(ui.currentMonth)}</div>
            <div class="cat-count">${selectedMonthTxs.length} movimiento${selectedMonthTxs.length === 1 ? '' : 's'} · toca para ${histTxsOpen ? 'ocultar' : 'ver'}</div>
          </div>
          <div class="cat-chevron">${iconSvg('chevron', 15, 2.5)}</div>
        </button>
        <div class="cat-body-wrap">
          <div class="cat-body-inner">
            <div class="cat-body">
              <div class="tx-list">${selectedMonthTxs.map(t => renderTxRow(t, false)).join('')}</div>
            </div>
          </div>
        </div>
      </div>
    ` : ''}

    <div class="cat-card ${fcOpen ? 'open' : ''}" id="forecast-card">
      <button type="button" class="cat-head" id="forecast-toggle" aria-expanded="${fcOpen}">
        <div class="icon-box sm" style="background:var(--orange-soft); color:var(--orange)">${iconSvg('calendar', 17)}</div>
        <div class="cat-meta">
          <div class="cat-name">Previsión de cobros (${MONTHS_SHORT[parseMonthKey(ui.currentMonth).month]})</div>
          <div class="cat-count">${forecasts.length ? `${fcDoneCount}/${forecasts.length} verificados · faltan ~${formatMoney(fcPendingSum)}` : 'Se llena solo con tu historial'}</div>
        </div>
        <div class="cat-chevron">${iconSvg('chevron', 15, 2.5)}</div>
      </button>
      <div class="cat-body-wrap">
        <div class="cat-body-inner">
          <div class="cat-body">
            ${forecasts.length ? forecasts.map(fc => {
              const cat = getCat(fc.categoryId);
              const done = fc.paidThisMonth || fc.skipped;
              return `
                <div class="learned-row">
                  <button type="button" data-fc-day="${escapeHtml(fc.key)}" data-fc-cur="${fc.expectedDay}" data-fc-name="${escapeHtml(fc.subconcept)}" style="display:flex; align-items:center; gap:11px; flex:1; min-width:0; text-align:left">
                    ${renderIconBox(cat, 'sm')}
                    <div class="tx-info">
                      <div class="tx-title">
                        <span>${escapeHtml(fc.subconcept)}</span>
                        <span class="pill-tag" style="background:${fc.cadence === 'Anual' ? 'var(--orange-soft)' : 'var(--fill)'}; color:${fc.cadence === 'Anual' ? 'var(--orange)' : 'var(--text-secondary)'}">${fc.cadence}</span>
                      </div>
                      <div class="tx-meta">Día ${fc.expectedDay} · ~${formatMoney(fc.expectedAmount)}${fc.skipped && !fc.paidThisMonth ? ' · Saltado' : ''}</div>
                    </div>
                  </button>
                  ${fc.paidThisMonth
                    ? `<span class="mini-pill-btn done">Llegó ✓</span>`
                    : fc.skipped
                      ? `<button type="button" class="skip-pill" data-unskip-key="${escapeHtml(fc.key)}">Deshacer</button>`
                      : `<button type="button" class="skip-pill" data-skip-key="${escapeHtml(fc.key)}">Este mes no</button>`
                  }
                </div>
              `;
            }).join('') : `
              <p style="font-size:12.5px; color:var(--text-tertiary)">Detectará automáticamente suscripciones mensuales, trimestrales y pagos anuales (seguro coche, ITV, asociaciones, etc.) en cuanto existan en tu historial. No añade movimientos falsos: se marca solo <strong>Llegó ✓</strong> al subir tu extracto.</p>
            `}
          </div>
        </div>
      </div>
    </div>

    <div class="cat-card ${habitsOpen ? 'open' : ''}" id="habits-card">
      <button type="button" class="cat-head" id="habits-toggle" aria-expanded="${habitsOpen}">
        <div class="icon-box sm" style="background:var(--indigo-soft); color:var(--indigo)">${iconSvg('repeat', 17)}</div>
        <div class="cat-meta">
          <div class="cat-name">Habituales aprendidos</div>
          <div class="cat-count">${habits.length} detectado${habits.length === 1 ? '' : 's'}${pending.length ? ` · ${pending.length} pendientes` : ''}</div>
        </div>
        <div class="cat-chevron">${iconSvg('chevron', 15, 2.5)}</div>
      </button>
      <div class="cat-body-wrap">
        <div class="cat-body-inner">
          <div class="cat-body">
            ${pending.length ? `<button type="button" class="bubble-inline-btn" id="add-all-pending" style="margin:0 0 4px">Añadir fijos pendientes (${pending.length})</button>` : ''}
            ${habits.length ? habits.map(h => {
              const cat = getCat(h.categoryId);
              const isVar = !!cat.variableMonthly;
              return `
                <div class="learned-row">
                  <button type="button" data-edit-habit="${escapeHtml(h.key)}" style="display:flex; align-items:center; gap:11px; flex:1; min-width:0; text-align:left">
                    ${renderIconBox(cat, 'sm')}
                    <div class="tx-info">
                      <div class="tx-title">${escapeHtml(h.subconcept)}</div>
                      <div class="tx-meta">${cat.name} · ${h.skippedThisMonth ? 'Saltado este mes (0 €)' : (isVar ? 'Variable cada mes' : `~${formatMoney(h.suggestedAmount)}/mes`)}</div>
                    </div>
                  </button>
                  ${h.addedThisMonth ? `
                    <button class="mini-pill-btn" data-edit-habit="${escapeHtml(h.key)}" style="background:var(--green-soft); color:var(--green)">Listo</button>
                  ` : h.skippedThisMonth ? `
                    <button class="skip-pill" data-unskip-key="${escapeHtml(h.key)}">Restaurar</button>
                  ` : `
                    <div style="display:flex; gap:5px; align-items:center">
                      <button class="skip-pill" data-edit-habit="${escapeHtml(h.key)}">Editar</button>
                      <button class="mini-pill-btn" data-habit-key="${escapeHtml(h.key)}">${isVar ? '€' : '+'}</button>
                    </div>
                  `}
                </div>
              `;
            }).join('') : `
              <p style="font-size:13px; color:var(--text-tertiary)">En cuanto repitas gastos en 2 meses distintos o los marques como Habitual, aparecerán aquí.</p>
            `}
          </div>
        </div>
      </div>
    </div>

    <div class="cat-card ${settingsOpen ? 'open' : ''}" id="settings-card">
      <button class="cat-head" id="settings-toggle" aria-expanded="${settingsOpen}">
        <div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('settings', 18)}</div>
        <div class="cat-meta">
          <div class="cat-name">Ajustes y datos</div>
          <div class="cat-count">Tus datos se guardan en este dispositivo · v34</div>
        </div>
        <div class="cat-chevron">${iconSvg('chevron', 15, 2.5)}</div>
      </button>
      <div class="cat-body-wrap">
        <div class="cat-body-inner">
          <div class="cat-body">
            <div class="setting-row">
              <div>
                <div class="setting-title">Nube privada (PC ↔ móvil)</div>
                <div class="setting-desc">${sbUser ? `Conectado: ${escapeHtml(sbUser.email)}` : 'Sincroniza automático con tu cuenta'}</div>
              </div>
              <button class="mini-pill-btn ${sbUser ? 'done' : ''}" id="btn-cloud-auth">${sbUser ? 'Sync ✓' : 'Entrar'}</button>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">Apariencia</div><div class="setting-desc">Modo claro, oscuro o del sistema</div></div>
              <button class="mini-pill-btn" id="btn-theme">${themeLabels[state.theme]}</button>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">Nuevo apartado</div><div class="setting-desc">Crea una categoría personalizada</div></div>
              <button class="mini-pill-btn" id="btn-new-cat">+ Crear</button>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">Copia JSON</div><div class="setting-desc">Guarda o restaura tus datos</div></div>
              <div style="display:flex; gap:6px">
                <button class="mini-pill-btn" id="btn-export-json">Exportar</button>
                <button class="mini-pill-btn" id="btn-import-json">Importar</button>
              </div>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">Subir extracto bancario</div><div class="setting-desc">PDF o CSV del año — autocategoriza</div></div>
              <button class="mini-pill-btn" id="btn-import-bank">Subir</button>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">Limpiar traspasos internos</div><div class="setting-desc">Quita movimientos entre cuentas (deja Bizum)</div></div>
              <button class="mini-pill-btn danger" id="btn-clean-transfers">Revisar</button>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">Limpiar importación</div><div class="setting-desc">Borra solo lo subido (deja tus manuales)</div></div>
              <button class="mini-pill-btn danger" id="btn-clean-import">Revisar</button>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">Excel / CSV</div><div class="setting-desc">Descarga tus movimientos</div></div>
              <button class="mini-pill-btn" id="btn-export-csv">CSV</button>
            </div>
            <div class="setting-row">
              <div><div class="setting-title">${state.isDemoData ? 'Empezar de cero' : 'Borrar datos'}</div><div class="setting-desc">${state.isDemoData ? 'Quita el ejemplo inicial' : 'Elimina todos tus apuntes'}</div></div>
              <button class="mini-pill-btn danger" id="btn-clear-all">Limpiar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const searchInp = document.getElementById('flt-search');
  if (searchInp) {
    searchInp.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      flt.query = e.target.value;
      renderHistory();
      const again = document.getElementById('flt-search');
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch {} }
    });
  }
  const searchClr = document.getElementById('flt-search-clear');
  if (searchClr) {
    searchClr.addEventListener('click', () => { flt.query = ''; renderHistory(); });
  }

  document.getElementById('flt-type').addEventListener('click', () => {
    openBubblePicker({
      title: 'Filtrar por tipo', selected: flt.type, chips: true,
      options: [
        { value: 'all', label: 'Todo' },
        { value: 'expense', label: 'Gastos' },
        { value: 'savings', label: 'Ahorro / Inv.' },
        { value: 'income', label: 'Ingresos' }
      ],
      onSelect: (v) => { flt.type = v; flt.categoryIds = []; flt.categoryId = 'all'; renderHistory(); }
    });
  });

  document.getElementById('flt-cat').addEventListener('click', () => {
    const opts = flt.type === 'all' ? state.categories : getCatsByType(flt.type);
    const picked = new Set(Array.isArray(flt.categoryIds) ? flt.categoryIds : []);
    const drawCatFilter = () => {
      openSheet('Filtrar categorías', `
        <div class="imp-summary">
          <span>Puedes marcar varias (ej. Nómina + Extra)</span>
          <button type="button" class="section-link" id="cf-clear">Todas</button>
        </div>
        <div class="imp-list">
          ${opts.map(c => {
            const on = picked.has(c.id);
            return `
              <button type="button" class="imp-row" data-cf-id="${c.id}" style="width:100%; text-align:left">
                <div class="imp-check ${on ? 'on' : ''}">${iconSvg('check', 12, 3)}</div>
                ${renderIconBox(c, 'sm')}
                <div class="imp-info"><div class="imp-title">${escapeHtml(c.name)}</div></div>
              </button>
            `;
          }).join('')}
        </div>
      `, (body) => {
        body.querySelector('#cf-clear').addEventListener('click', () => { picked.clear(); drawCatFilter(); });
        body.querySelectorAll('[data-cf-id]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.cfId;
            if (picked.has(id)) picked.delete(id);
            else picked.add(id);
            drawCatFilter();
          });
        });
      }, () => {
        flt.categoryIds = [...picked];
        flt.categoryId = 'all';
        renderHistory();
        return true;
      });
    };
    drawCatFilter();
  });

  document.getElementById('flt-months').addEventListener('click', () => {
    const yrNow = new Date().getFullYear();
    openBubblePicker({
      title: 'Periodo', selected: String(flt.months),
      options: [
        { value: `year:${yrNow}`, label: `Año ${yrNow}`, sub: 'Los 12 meses completos (÷12)' },
        { value: `year:${yrNow + 1}`, label: `Año ${yrNow + 1}`, sub: 'Incluye la nómina de dic anterior' },
        { value: '3', label: 'Últimos 3 meses' },
        { value: '6', label: 'Últimos 6 meses' },
        { value: '12', label: 'Últimos 12 meses' }
      ],
      onSelect: (v) => { flt.months = v.startsWith('year:') ? v : Number(v); renderHistory(); }
    });
  });

  const resetBtn = document.getElementById('flt-reset');
  if (resetBtn) resetBtn.addEventListener('click', () => { flt.type = 'all'; flt.categoryId = 'all'; flt.categoryIds = []; flt.query = ''; renderHistory(); });

  el.querySelectorAll('.tx-row').forEach(r => r.addEventListener('click', () => openEditTxSheet(r.dataset.txId)));
  bindSwipeHandlers(el);
  el.querySelectorAll('.chart-col').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.currentMonth = btn.dataset.pickMonth;
      state.uiLastMonth = ui.currentMonth;
      saveState();
      renderHeader();
      renderHistory();
    });
  });
  // Mantener visible el mes seleccionado dentro del scroll horizontal del gráfico
  const chScroll = document.getElementById('chart-scroll');
  if (chScroll && isWideChart) {
    const selCol = chScroll.querySelector('.chart-col.selected');
    if (selCol) {
      requestAnimationFrame(() => {
        chScroll.scrollLeft = Math.max(0, selCol.offsetLeft - chScroll.clientWidth / 2 + selCol.clientWidth / 2);
      });
    }
  }
  el.querySelectorAll('[data-fc-day]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.fcDay;
      const curDay = Number(btn.dataset.fcCur) || 1;
      const name = btn.dataset.fcName || 'Cobro fijo';
      openSheet(`Día previsto · ${name}`, `
        <div class="bubble-grid">
          <div class="bubble-trigger">
            <span class="bt-caption">Día del mes (1–31)</span>
            <input type="number" min="1" max="31" inputmode="numeric" id="fc-day-inp" class="bt-input" style="font-size:20px; font-weight:700; color:var(--accent)" value="${curDay}">
          </div>
        </div>
        <p style="font-size:12px; color:var(--text-tertiary); text-align:center">Se recordará siempre para este cobro fijo. Pulsa <strong>Listo</strong> arriba para guardar.</p>
      `, null, () => {
        const val = parseInt((document.getElementById('fc-day-inp') || {}).value, 10);
        if (!val || val < 1 || val > 31) { showToast('Pon un día entre 1 y 31'); return false; }
        if (!state.forecastDays || typeof state.forecastDays !== 'object') state.forecastDays = {};
        state.forecastDays[key] = val;
        saveState();
        renderHistory();
        showToast(`${name}: actualizado al día ${val}`);
        return true;
      });
    });
  });

  el.querySelectorAll('[data-edit-habit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const h = habits.find(x => x.key === btn.dataset.editHabit);
      if (h) openEditHabitSheet(h);
    });
  });
  el.querySelectorAll('[data-skip-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleSkipHabit(ui.currentMonth, btn.dataset.skipKey, true);
      renderHistory();
      showToast('Marcado como no realizado este mes');
    });
  });
  el.querySelectorAll('[data-unskip-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleSkipHabit(ui.currentMonth, btn.dataset.unskipKey, false);
      renderHistory();
    });
  });
  el.querySelectorAll('.learned-row [data-habit-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const h = habits.find(x => x.key === btn.dataset.habitKey);
      if (h && !h.addedThisMonth) addHabitTransaction(h);
    });
  });

  const addAll = document.getElementById('add-all-pending');
  if (addAll) {
    addAll.addEventListener('click', () => {
      const ids = [];
      for (const h of pending) {
        const tx = {
          id: uid(), type: h.type, categoryId: h.categoryId, subconcept: h.subconcept,
          amount: h.suggestedAmount, date: `${ui.currentMonth}-01`, recurring: true, note: ''
        };
        state.transactions.push(tx); ids.push(tx.id);
      }
      saveState(); renderHistory();
      showToast(`Añadidos ${ids.length} fijos`, 'Deshacer', () => {
        const s = new Set(ids);
        state.transactions = state.transactions.filter(t => !s.has(t.id));
        saveState(); renderActiveView();
      });
    });
  }

  const fcToggle = document.getElementById('forecast-toggle');
  if (fcToggle) {
    fcToggle.addEventListener('click', () => {
      const card = document.getElementById('forecast-card');
      if (ui.openCats.has('__forecast__')) { ui.openCats.delete('__forecast__'); card.classList.remove('open'); }
      else { ui.openCats.add('__forecast__'); card.classList.add('open'); }
    });
  }
  const htToggle = document.getElementById('hist-txs-toggle');
  if (htToggle) {
    htToggle.addEventListener('click', () => {
      const card = document.getElementById('hist-txs-card');
      if (ui.openCats.has('__hist_txs__')) { ui.openCats.delete('__hist_txs__'); card.classList.remove('open'); }
      else { ui.openCats.add('__hist_txs__'); card.classList.add('open'); }
    });
  }
  const hbToggle = document.getElementById('habits-toggle');
  if (hbToggle) {
    hbToggle.addEventListener('click', () => {
      const card = document.getElementById('habits-card');
      if (ui.openCats.has('__habits__')) { ui.openCats.delete('__habits__'); card.classList.remove('open'); }
      else { ui.openCats.add('__habits__'); card.classList.add('open'); }
    });
  }

  document.getElementById('settings-toggle').addEventListener('click', () => {
    const card = document.getElementById('settings-card');
    if (ui.openCats.has('__settings__')) { ui.openCats.delete('__settings__'); card.classList.remove('open'); }
    else { ui.openCats.add('__settings__'); card.classList.add('open'); }
  });

  document.getElementById('btn-cloud-auth').addEventListener('click', openCloudAuthSheet);
  document.getElementById('btn-theme').addEventListener('click', () => {
    openBubblePicker({
      title: 'Apariencia', selected: state.theme,
      options: [
        { value: 'auto', label: 'Automático', sub: 'Igual que tu teléfono' },
        { value: 'light', label: 'Claro', sub: 'Cristal luminoso' },
        { value: 'dark', label: 'Oscuro', sub: 'Cristal nocturno' }
      ],
      onSelect: (val) => { state.theme = val; applyTheme(); saveState(); renderHistory(); }
    });
  });

  document.getElementById('btn-new-cat').addEventListener('click', openNewCategorySheet);
  document.getElementById('btn-export-json').addEventListener('click', exportJson);
  document.getElementById('btn-export-csv').addEventListener('click', exportCsv);
  document.getElementById('btn-import-json').addEventListener('click', () => document.getElementById('import-file-input').click());
  document.getElementById('btn-import-bank').addEventListener('click', () => document.getElementById('import-bank-input').click());
  document.getElementById('btn-clean-transfers').addEventListener('click', openCleanTransfersSheet);
  document.getElementById('btn-clean-import').addEventListener('click', openCleanImportSheet);
  const emptyImpBank = document.getElementById('btn-empty-import-bank');
  if (emptyImpBank) emptyImpBank.addEventListener('click', () => document.getElementById('import-bank-input').click());
  document.getElementById('btn-clear-all').addEventListener('click', () => {
    if (confirm('¿Quieres borrar todos los movimientos para empezar de cero?')) {
      state.transactions = []; state.isDemoData = false; saveState(); renderActiveView(); showToast('Todo limpio');
    }
  });
}

// ==========================================================
// SHEETS: EDIT TX, MONTH PICKER, NEW CATEGORY
// ==========================================================
function openEditTxSheet(txId) {
  const tx = state.transactions.find(t => t.id === txId);
  if (!tx) return;
  const cat = getCat(tx.categoryId);
  let draftSub = tx.subconcept || cat.name;
  let draftRec = !!tx.recurring;
  let draftBudget = tx.budgetMonth || '';
  let draftPhoto = tx.photo || '';
  let draftGoal = tx.goalId || '';
  const isPay = tx.type === 'income' || tx.categoryId === 'nomina' || tx.categoryId === 'nomina_extra';

  const draw = () => {
    const bodyEl = document.getElementById('sheet-body');
    const dateVal = (bodyEl && bodyEl.querySelector('#edit-date')) ? bodyEl.querySelector('#edit-date').value : tx.date;
    const dmk = (dateVal || todayStr()).slice(0, 7);
    const nmk = shiftMonthKey(dmk, 1);
    const effBudget = draftBudget || dmk;
    const budgetLbl = effBudget === nmk ? `Mes siguiente (${formatMonthShort(nmk)})` : formatMonthShort(effBudget);

    const saveFromSheet = () => {
      const amtEl = bodyEl.querySelector('#edit-amount');
      const val = parseFloat(String(amtEl ? amtEl.value : tx.amount).replace(',', '.'));
      if (!val || val <= 0) { showToast('Importe no válido'); return false; }
      const newDate = (bodyEl.querySelector('#edit-date') || {}).value || tx.date;
      const newDmk = newDate.slice(0, 7);
      tx.amount = val;
      tx.subconcept = draftSub;
      tx.date = newDate;
      tx.recurring = draftRec;
      tx.budgetMonth = (isPay && draftBudget && draftBudget !== newDmk) ? draftBudget : '';
      tx.goalId = (tx.type === 'savings' || tx.type === 'expense') ? (draftGoal || '') : '';
      tx.photo = draftPhoto || '';
      tx.note = ((bodyEl.querySelector('#edit-note') || {}).value || '').trim();
      saveState();
      renderActiveView();
      showToast('Cambios guardados');
      return true;
    };

    openSheet('Editar movimiento', `
      <div class="bubble-grid">
        <div class="bubble-trigger">
          <div class="bt-left">${renderIconBox(cat, 'sm')}<span class="bt-value">${escapeHtml(cat.name)}</span></div>
          <input type="number" step="0.01" inputmode="decimal" id="edit-amount" class="bt-input" style="font-size:20px; font-weight:700; color:var(--accent)" value="${tx.amount}">
        </div>
        <button class="bubble-trigger" id="edit-pick-sub">
          <div><span class="bt-caption">Concepto</span><span class="bt-value">${escapeHtml(draftSub)}</span></div>
          <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <button class="bubble-trigger" id="edit-pick-rec">
          <div><span class="bt-caption">Frecuencia</span><span class="bt-value">${draftRec ? 'Habitual · cada mes' : 'Solo esta vez'}</span></div>
          <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <div class="bubble-trigger">
          <span class="bt-caption">Fecha</span>
          <input type="date" id="edit-date" class="bt-input" style="color:var(--accent); font-weight:600" value="${escapeHtml(dateVal)}">
        </div>
        ${isPay ? `
          <button type="button" class="bubble-trigger" id="edit-pick-budget">
            <div><span class="bt-caption">Cuenta para el mes de</span><span class="bt-value">${escapeHtml(budgetLbl)}</span></div>
            <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
          </button>
        ` : `
          <button type="button" class="bubble-trigger" id="edit-pick-goal">
            <div><span class="bt-caption">${isFromSavingsCat(tx.categoryId) ? 'Sale de la hucha' : 'Hucha / meta asociada'}</span><span class="bt-value">${escapeHtml(draftGoal && getGoal(draftGoal) ? getGoal(draftGoal).name : 'Ninguna')}</span></div>
            <span class="bt-chip">Elegir ${iconSvg('chevron', 13, 2.5)}</span>
          </button>
        `}
        <div class="bubble-trigger">
          <span class="bt-caption">Nota</span>
          <input type="text" id="edit-note" class="bt-input" placeholder="Opcional" value="${escapeHtml(tx.note || '')}">
        </div>
        <div class="bubble-trigger">
          <div class="bt-left">
            ${draftPhoto
              ? `<img src="${draftPhoto}" class="photo-thumb" id="edit-photo-preview" alt="Ticket">`
              : `<div class="icon-box sm" style="background:var(--fill); color:var(--text-secondary)">${iconSvg('camera', 16)}</div>`
            }
            <div>
              <span class="bt-caption">Ticket / Foto</span>
              <span class="bt-value" style="font-size:13.5px; color:var(--text-secondary)">${draftPhoto ? 'Toca para ampliar' : 'Sin foto'}</span>
            </div>
          </div>
          <div style="display:flex; gap:6px; align-items:center">
            ${draftPhoto ? `<button type="button" class="skip-pill" id="edit-photo-remove">Quitar</button>` : ''}
            <label class="bt-chip" style="cursor:pointer; color:var(--accent)">
              ${draftPhoto ? 'Cambiar' : 'Subir'}
              <input type="file" id="edit-photo-input" accept="image/*" hidden>
            </label>
          </div>
        </div>
      </div>
      <button class="primary-btn danger" id="edit-delete">Eliminar movimiento</button>
    `, (body) => {
      body.querySelector('#edit-pick-sub').addEventListener('click', () => {
        const subs = [...new Set([draftSub, ...getSubconceptsForCat(tx.categoryId)])];
        openBubblePicker({
          title: 'Concepto', selected: draftSub, chips: true,
          options: subs.map(s => ({ value: s, label: s })),
          onSelect: (val) => { draftSub = val; draw(); }
        });
      });
      body.querySelector('#edit-pick-rec').addEventListener('click', () => {
        openBubblePicker({
          title: 'Frecuencia', selected: draftRec ? '1' : '0',
          options: [
            { value: '0', label: 'Solo esta vez' },
            { value: '1', label: 'Habitual · cada mes' }
          ],
          onSelect: (val) => { draftRec = val === '1'; draw(); }
        });
      });
      const gBtn = body.querySelector('#edit-pick-goal');
      if (gBtn) {
        gBtn.addEventListener('click', () => {
          openBubblePicker({
            title: '¿Asociar a una hucha?',
            selected: draftGoal,
            options: [
              { value: '', label: 'Ninguna' },
              ...state.goals.map(g => ({ value: g.id, label: g.name, iconHtml: renderIconBox(g, 'sm') }))
            ],
            onSelect: (val) => { draftGoal = val; draw(); }
          });
        });
      }
      const bBtn = body.querySelector('#edit-pick-budget');
      if (bBtn) {
        bBtn.addEventListener('click', () => {
          openBubblePicker({
            title: '¿Para qué mes cuenta?',
            selected: effBudget,
            options: [
              { value: dmk, label: formatMonthLong(dmk), sub: 'Mismo mes del cobro' },
              { value: nmk, label: formatMonthLong(nmk), sub: 'Mes siguiente' },
              { value: shiftMonthKey(nmk, 1), label: formatMonthLong(shiftMonthKey(nmk, 1)), sub: 'Dos meses después' }
            ],
            onSelect: (val) => { draftBudget = val === dmk ? '' : val; draw(); }
          });
        });
      }
      const epInp = body.querySelector('#edit-photo-input');
      if (epInp) epInp.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        compressImageFile(file, (url) => { draftPhoto = url; draw(); showToast('Foto lista'); });
      });
      const epRem = body.querySelector('#edit-photo-remove');
      if (epRem) epRem.addEventListener('click', () => { draftPhoto = ''; draw(); });
      const epPrev = body.querySelector('#edit-photo-preview');
      if (epPrev) epPrev.addEventListener('click', () => openPhotoLightbox(draftPhoto));

      body.querySelector('#edit-delete').addEventListener('click', () => {
        closeSheet(false);
        deleteTransactionById(txId);
      });
    }, saveFromSheet);
  };
  draw();
}

function openMonthPicker() {
  ui.pickerYear = parseMonthKey(ui.currentMonth).year;
  const draw = () => {
    openSheet('Elegir mes', `
      <div class="year-bar">
        <button id="yr-prev" style="padding:4px 12px">‹</button>
        <span>${ui.pickerYear}</span>
        <button id="yr-next" style="padding:4px 12px">›</button>
      </div>
      <div class="month-grid">
        ${MONTHS_ES.map((name, idx) => {
          const mk = `${ui.pickerYear}-${pad2(idx + 1)}`;
          return `<button class="month-cell ${mk === ui.currentMonth ? 'active' : ''}" data-mk="${mk}">${name.slice(0, 3)}</button>`;
        }).join('')}
      </div>
    `, (body) => {
      body.querySelector('#yr-prev').addEventListener('click', () => { ui.pickerYear--; draw(); });
      body.querySelector('#yr-next').addEventListener('click', () => { ui.pickerYear++; draw(); });
      body.querySelectorAll('.month-cell').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.currentMonth = btn.dataset.mk;
          state.uiLastMonth = ui.currentMonth;
          saveState();
          closeSheet();
          renderHeader();
          renderActiveView();
        });
      });
    });
  };
  draw();
}

function openNewCategorySheet() {
  let type = 'expense';
  let icon = 'star';
  const typeNames = { expense: 'Gasto', savings: 'Ahorro / Inversión', income: 'Ingreso' };

  const draw = () => {
    openSheet('Nuevo apartado', `
      <div class="bubble-grid">
        <button class="bubble-trigger" id="nc-pick-type">
          <div><span class="bt-caption">Tipo</span><span class="bt-value">${typeNames[type]}</span></div>
          <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <button class="bubble-trigger" id="nc-pick-icon">
          <div class="bt-left">
            <div class="icon-box sm" style="background:rgba(0,122,255,0.12); color:var(--accent)">${iconSvg(icon, 17)}</div>
            <span class="bt-value">Icono</span>
          </div>
          <span class="bt-chip">Cambiar ${iconSvg('chevron', 13, 2.5)}</span>
        </button>
        <div class="bubble-trigger">
          <input type="text" id="nc-name" class="bt-input" style="text-align:left" placeholder="Nombre (ej. Mascota, Viajes…)">
        </div>
      </div>
      <button class="primary-btn" id="nc-save">Crear apartado</button>
    `, (body) => {
      body.querySelector('#nc-pick-type').addEventListener('click', () => {
        openBubblePicker({
          title: 'Tipo', selected: type,
          options: [
            { value: 'expense', label: 'Gasto' },
            { value: 'savings', label: 'Ahorro / Inversión' },
            { value: 'income', label: 'Ingreso' }
          ],
          onSelect: (v) => { type = v; draw(); }
        });
      });
      body.querySelector('#nc-pick-icon').addEventListener('click', () => {
        const iconList = ['paw', 'star', 'heart', 'bolt', 'car', 'gift', 'home', 'dumbbell', 'shirt', 'cart', 'tag'];
        openBubblePicker({
          title: 'Elige icono', selected: icon, chips: true,
          options: iconList.map(k => ({ value: k, label: k })),
          onSelect: (v) => { icon = v; draw(); }
        });
      });
      body.querySelector('#nc-save').addEventListener('click', () => {
        const name = body.querySelector('#nc-name').value.trim();
        if (!name) { showToast('Escribe un nombre'); return; }
        state.categories.push({
          id: 'cat_' + uid(), type, name, icon,
          color: '#007AFF', bg: 'rgba(0,122,255,0.12)',
          subconcepts: [name, 'Otro'], defaultAmounts: [15, 30, 50, 100]
        });
        saveState();
        closeSheet();
        renderActiveView();
        showToast(`Apartado "${name}" creado`);
      });
    });
  };
  draw();
}

// ==========================================================
// IMPORT / EXPORT
// ==========================================================
function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function exportJson() {
  downloadFile(JSON.stringify(state, null, 2), `cuentas-copia-${todayStr()}.json`, 'application/json');
  showToast('Copia JSON descargada');
}
function exportCsv() {
  const header = 'Fecha,Tipo,Categoría,Concepto,Importe (€),Habitual,Nota\n';
  const rows = state.transactions.slice().sort((a, b) => (a.date || '').localeCompare(b.date || '')).map(t => {
    const cat = getCat(t.categoryId);
    const tipo = t.type === 'income' ? 'Ingreso' : t.type === 'savings' ? 'Ahorro/Inv' : 'Gasto';
    return [t.date, tipo, `"${cat.name}"`, `"${(t.subconcept || '')}"`, String(t.amount).replace('.', ','), t.recurring ? 'Sí' : 'No', `"${(t.note || '')}"`].join(',');
  });
  downloadFile('\uFEFF' + header + rows.join('\n'), `cuentas-${todayStr()}.csv`, 'text/csv;charset=utf-8');
  showToast('CSV descargado');
}
function handleImportFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (!Array.isArray(data.transactions)) throw new Error();
      state = { ...state, ...data, categories: normalizeCategories(data.categories || DEFAULT_CATEGORIES) };
      saveState(); applyTheme(); renderActiveView();
      showToast('Copia importada');
    } catch { showToast('Archivo no válido'); }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ==========================================================
// IMPORTADOR INTELIGENTE DE EXTRACTOS (PDF / CSV / TXT)
// ==========================================================
const AUTO_CAT_RULES = [
  { catId: 'nomina', type: 'income', onlyPos: true, words: ['nomina', 'nómina', 'haberes', 'salario', 'sueldo'] },
  { catId: 'nomina_extra', type: 'income', onlyPos: true, words: ['paga extra', 'bonus', 'incentivo', 'comision', 'comisión'] },
  { catId: 'transporte', type: 'expense', words: ['repsol', 'cepsa', 'bp ', 'galp', 'shell', 'plenoil', 'petroprix', 'ballenoil', 'alcampo gas', 'gasolin', 'estacion de servicio', 'estación de servicio', 'e.s.', 'combustible', 'carburante', 'parking', 'peaje', 'autopista', 'renfe', 'metro', 'uber', 'cabify', 'taxi', 'bolt', 'emt', 'tmb', 'crtm', 'itv', 'taller'] },
  { catId: 'suscripciones', type: 'expense', words: ['skyshowtime', 'netflix', 'spotify', 'disney', 'hbo', 'max.com', 'prime video', 'amazon prime', 'apple.com/bill', 'icloud', 'google *', 'youtube', 'crunchyroll', 'dazn', 'movistar', 'vodafone', 'orange', 'digi', 'o2 ', 'pepephone', 'masmovil', 'lowi', 'simyo', 'patreon', 'openai', 'chatgpt', 'dropbox'] },
  { catId: 'ocio', type: 'expense', words: ['planeta comic', 'planeta cómic', 'planeta deagostini', 'comic', 'cómic', 'norma editorial', 'panini', 'ecc ', 'fnac', 'casa del libro', 'libreria', 'librería', 'cine', 'yelmo', 'cinesa', 'kinepolis', 'ticketmaster', 'entradas', 'steam', 'playstation', 'nintendo', 'xbox', 'twitch', 'hotel', 'booking', 'airbnb', 'vueling', 'ryanair', 'iberia'] },
  { catId: 'deporte', type: 'expense', words: ['decathlon', 'sprinter', 'adidas', 'gym', 'gimnasio', 'fitness', 'mcfit', 'basic-fit', 'basicfit', 'synergym', 'altafit', 'vivagym', 'myprotein', 'prozis', 'deporvillage', 'running', 'padel', 'pádel', 'playtomic', 'crossfit'] },
  { catId: 'ropa', type: 'expense', words: ['zara', 'pull&bear', 'pull and bear', 'bershka', 'stradivarius', 'massimo dutti', 'h&m', 'uniqlo', 'mango', 'primark', 'lefties', 'springfield', 'cortefiel', 'zalando', 'shein', 'asos', 'nike', 'foot locker', 'jd sports', 'jack & jones', 'scalpers'] },
  { catId: 'mascota', type: 'expense', words: ['tiendanimal', 'kiwoko', 'zooplus', 'veterinari', 'clinica vet', 'clínica vet', 'pienso', 'mascota', 'guaw'] },
  { catId: 'comida', type: 'expense', words: ['mercadona', 'carrefour', 'lidl', 'aldi', 'dia ', 'eroski', 'alcampo', 'consum', 'hipercor', 'bonpreu', 'ahorramas', 'el corte ingles super', 'glovo', 'ubereats', 'uber eats', 'just eat', 'justeat', 'mcdonalds', 'burger', 'kfc', 'vips', 'foster', 'goiko', 'restaurante', 'cafeter', 'starbucks', 'panader', 'pasteler', 'telepizza', 'dominos', 'bar '] },
  { catId: 'inversion', type: 'savings', words: ['myinvestor', 'trade republic', 'degiro', 'interactive brokers', 'indexa', 'finizens', 'etf', 'fondo de inversion', 'acciones'] },
  { catId: 'ahorro', type: 'savings', words: ['traspaso ahorro', 'hucha', 'ahorro mensual', 'cuenta ahorro'] },
  { catId: 'casa', type: 'expense', words: ['alquiler', 'comunidad', 'dinero casa', 'aporte casa', 'iberdrola', 'endesa', 'naturgy', 'agua', 'canal de isabel'] }
];

function stripAccents(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function isInternalTransferText(concept) {
  const norm = stripAccents(concept || '');
  // Los Bizum SÍ cuentan siempre como ingreso/gasto real
  if (norm.includes('bizum')) return false;
  return /(traspaso\s+(desde|a|entre|hacia|de)\s+(otra\s+)?cuenta|traspaso\s+intern|transferencia\s+intern|traspaso\s+propio|traspaso\s+(recibido|emitido)|^traspaso\b|entre\s+mis\s+cuentas)/.test(norm);
}

function learnMerchantRule(concept, categoryId, type) {
  const key = stripAccents(concept || '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!key || key.length < 3) return;
  if (!state.merchantRules || typeof state.merchantRules !== 'object') state.merchantRules = {};
  state.merchantRules[key] = { categoryId, type };
}

function autoCategorizeText(concept, amount) {
  const norm = stripAccents(concept).replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const isPos = Number(amount) > 0;

  // 0) Reglas aprendidas directamente de tus correcciones anteriores (la prioridad máxima)
  if (state.merchantRules && typeof state.merchantRules === 'object') {
    if (state.merchantRules[norm]) {
      const r = state.merchantRules[norm];
      return { categoryId: r.categoryId, type: r.type, learned: true };
    }
    for (const [k, r] of Object.entries(state.merchantRules)) {
      if (k.length >= 4 && (norm.includes(k) || k.includes(norm))) {
        if ((isPos && r.type === 'income') || (!isPos && r.type !== 'income')) {
          return { categoryId: r.categoryId, type: r.type, learned: true };
        }
      }
    }
  }

  // 1) Aprender primero de movimientos anteriores del usuario
  for (const t of state.transactions) {
    const prev = stripAccents(t.subconcept || '');
    if (prev && prev.length >= 4 && norm.includes(prev)) {
      if ((isPos && t.type === 'income') || (!isPos && t.type !== 'income')) {
        return { categoryId: t.categoryId, type: t.type, learned: true };
      }
    }
  }

  // 2) Reglas inteligentes España (Repsol, Planeta Cómic, SkyShowtime, etc.)
  for (const r of AUTO_CAT_RULES) {
    if (r.onlyPos && !isPos) continue;
    if (r.catId === 'inversion' || r.catId === 'ahorro') {
      if (r.words.some(w => norm.includes(stripAccents(w)))) {
        return { categoryId: r.catId, type: 'savings' };
      }
      continue;
    }
    if (r.words.some(w => norm.includes(stripAccents(w)))) {
      if (isPos && r.type === 'expense') continue;
      return { categoryId: r.catId, type: isPos ? 'income' : r.type };
    }
  }

  return isPos
    ? { categoryId: 'extra', type: 'income' }
    : { categoryId: 'otros', type: 'expense' };
}

function parseEsNumber(str) {
  if (!str) return NaN;
  let s = String(str).replace(/[€$\s\u00a0]/g, '').replace(/[^0-9.,\-+]/g, '');
  if (!s) return NaN;
  const lastComma = s.lastIndexOf(',');
  const lastDot = s.lastIndexOf('.');
  if (lastComma > lastDot) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (lastDot > lastComma && lastComma !== -1) {
    s = s.replace(/,/g, '');
  } else if (lastDot !== -1 && /\.\d{3}(\b|$)/.test(s)) {
    s = s.replace(/\./g, '');
  }
  const n = parseFloat(s);
  return isNaN(n) ? NaN : n;
}

function normalizeDateToken(tok) {
  const s = String(tok || '').trim();
  let m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  if (m) return `${m[1]}-${pad2(m[2])}-${pad2(m[3])}`;
  m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
  if (m) {
    const yr = m[3].length === 2 ? `20${m[3]}` : m[3];
    return `${yr}-${pad2(m[2])}-${pad2(m[1])}`;
  }
  return '';
}

function splitCsvRow(line, sep) {
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === sep && !inQuotes) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function cleanBankConcept(raw) {
  let s = String(raw || '')
    .replace(/[\u00a0]/g, ' ')
    .replace(/^[\s,;:"'·\-_]+|[\s,;:"'·\-_]+$/g, '')
    .replace(/,{2,}/g, ' ')
    .replace(/;{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Quitar prefijos típicos feos de bancos españoles
  s = s.replace(/^(compra en|pago en|compra tarjeta|cargo|recibo|adeudo)\s+/i, '');
  const low = stripAccents(s);
  if (low.includes('abono de nomina') || low === 'nomina' || low.startsWith('nomina ')) return 'Nómina';
  if (low.includes('apple.com/bill') || low.includes('itunes.com')) return 'Suscripción Apple';
  if (low.includes('hbo max') || low.includes('hbomax')) return 'HBO Max';
  if (low.includes('skyshowtime')) return 'SkyShowtime';
  if (low.includes('planeta comic') || low.includes('planeta deagostini')) return 'Planeta Cómic';
  return s.slice(0, 60) || 'Movimiento bancario';
}

function detectCsvSeparator(lines) {
  const sample = lines.slice(0, 12);
  const scores = { ';': 0, '\t': 0, ',': 0 };
  for (const sep of [';', '\t', ',']) {
    const counts = sample.map(l => splitCsvRow(l, sep).length);
    const good = counts.filter(c => c >= 3);
    scores[sep] = good.length * 10 + (good.length ? Math.min(...good) : 0);
  }
  let best = null, bestScore = 0;
  for (const [sep, sc] of Object.entries(scores)) {
    if (sc > bestScore) { bestScore = sc; best = sep; }
  }
  return bestScore >= 13 ? best : null;
}

function parseBankLines(rawText) {
  const lines = String(rawText || '').split(/\r?\n/).map(l => l.trim()).filter(l => l.length >= 5);
  const items = [];
  const sep = detectCsvSeparator(lines);
  const dateRx = /(\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b|\b\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}\b)/;
  const amtRx = /([+\-−]?\d{1,3}(?:[.\s]\d{3})*(?:,\d{2})|[+\-−]?\d+(?:[.,]\d{2}))\s*€?/g;

  // Detectar índices de columnas si el CSV tiene cabecera (Fecha, Concepto, Importe, Saldo)
  let colMap = { date: -1, concept: -1, amount: -1, balance: -1 };
  let startIdx = 0;
  if (sep) {
    for (let i = 0; i < Math.min(20, lines.length); i++) {
      const cols = splitCsvRow(lines[i], sep).map(c => stripAccents(c));
      const dIdx = cols.findIndex(c => c.includes('fecha'));
      const aIdx = cols.findIndex(c => c.includes('importe') || c.includes('cantidad') || c.includes('monto') || c.includes('eur'));
      const cIdx = cols.findIndex(c => c.includes('concepto') || c.includes('descrip') || c.includes('detalle') || c.includes('movimiento') || c.includes('comercio'));
      const bIdx = cols.findIndex(c => c.includes('saldo') || c.includes('balance'));
      if (dIdx !== -1 && (aIdx !== -1 || cIdx !== -1)) {
        colMap = { date: dIdx, concept: cIdx, amount: aIdx, balance: bIdx };
        startIdx = i + 1;
        break;
      }
    }
  }

  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i];
    let date = '', concept = '', amount = NaN;

    if (sep) {
      const cols = splitCsvRow(line, sep);
      if (colMap.date !== -1 && cols[colMap.date]) {
        date = normalizeDateToken(cols[colMap.date]);
      }
      if (!date) {
        for (const c of cols) {
          const nd = normalizeDateToken(c);
          if (nd) { date = nd; break; }
        }
      }
      if (!date) continue;

      if (colMap.concept !== -1 && cols[colMap.concept]) {
        concept = cols[colMap.concept];
      }
      if (colMap.amount !== -1 && cols[colMap.amount]) {
        amount = parseEsNumber(cols[colMap.amount].replace('−', '-'));
      }

      // Fallback si no había cabecera clara (evitamos SIEMPRE la columna Saldo)
      if (!concept || isNaN(amount)) {
        const numCands = [];
        cols.forEach((c, idx) => {
          if (idx === colMap.balance) return;
          if (!c || normalizeDateToken(c)) return;
          if (/^[+\-−]?\s*[\d.\s,]+€?$/.test(c) && /\d/.test(c)) {
            const n = parseEsNumber(c.replace('−', '-'));
            if (!isNaN(n) && Math.abs(n) > 0 && Math.abs(n) < 500000) numCands.push({ idx, n });
          } else if (!concept && c.length >= 3) {
            concept = c;
          } else if (c.length > concept.length && !/^\d+$/.test(c)) {
            concept = c;
          }
        });
        if (isNaN(amount) && numCands.length) {
          // Si hay varios importes, ignoramos el último si parece saldo (muy grande o sin signo cuando el primero tiene signo)
          amount = numCands[0].n;
        }
      }
    } else {
      const dm = line.match(dateRx);
      if (!dm) continue;
      date = normalizeDateToken(dm[1]);
      if (!date) continue;
      const amts = [...line.matchAll(amtRx)]
        .map(x => parseEsNumber(x[1].replace('−', '-')))
        .filter(n => !isNaN(n) && Math.abs(n) > 0 && Math.abs(n) < 500000);
      if (!amts.length) continue;
      amount = amts[0];
      concept = line.replace(dateRx, ' ').replace(dateRx, ' ').replace(amtRx, ' ');
    }

    if (!date || isNaN(amount) || amount === 0) continue;
    concept = cleanBankConcept(concept);
    const isTransfer = isInternalTransferText(concept);
    const guess = autoCategorizeText(concept, amount);
    items.push({
      id: uid(),
      include: !isTransfer, // Los traspasos internos vienen desmarcados para que tú los revises
      isTransfer,
      learned: !!guess.learned,
      date,
      subconcept: concept,
      amount: Math.abs(amount),
      rawAmount: amount,
      type: guess.type,
      categoryId: guess.categoryId
    });
  }
  return items;
}

function openCleanTransfersSheet() {
  const candidates = state.transactions.filter(t => isInternalTransferText(`${t.subconcept || ''} ${t.note || ''}`));
  if (!candidates.length) {
    showToast('No hay traspasos internos detectados');
    return;
  }
  const selectedIds = new Set(candidates.map(t => t.id));

  const draw = () => {
    const selList = candidates.filter(t => selectedIds.has(t.id));
    const totalSel = selList.reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const doRemove = () => {
      if (!selectedIds.size) { showToast('No marcaste ninguno'); return true; }
      const backup = state.transactions.filter(t => selectedIds.has(t.id));
      state.transactions = state.transactions.filter(t => !selectedIds.has(t.id));
      saveState();
      renderActiveView();
      showToast(`Quitados ${backup.length} traspasos`, 'Deshacer', () => {
        state.transactions.push(...backup);
        saveState();
        renderActiveView();
      });
      return true;
    };

    openSheet(`Traspasos (${selectedIds.size})`, `
      <div class="imp-summary" style="flex-direction:column; align-items:stretch; gap:4px">
        <div style="display:flex; justify-content:space-between; gap:8px">
          <span>Suma ficticia seleccionada: <strong>${formatMoney(totalSel)}</strong></span>
          <button type="button" class="section-link" id="tr-toggle">${selectedIds.size === candidates.length ? 'Ninguno' : 'Todos'}</button>
        </div>
        <span style="font-size:11px; color:var(--text-secondary)">Los Bizum NO se incluyen aquí. Revisa y pulsa <strong>Listo</strong> para quitarlos.</span>
      </div>
      <div class="imp-list">
        ${candidates.map(t => {
          const on = selectedIds.has(t.id);
          return `
            <div class="imp-row ${on ? '' : 'skipped'}">
              <button type="button" class="imp-check ${on ? 'on' : ''}" data-tr-id="${t.id}">${iconSvg('check', 12, 3)}</button>
              <div class="imp-info">
                <div class="imp-title">${escapeHtml(t.subconcept)}</div>
                <div class="imp-meta"><span>${t.date}</span><span>${escapeHtml(getCat(t.categoryId).name)}</span></div>
              </div>
              <div class="tx-amount ${t.type}" style="font-size:13px">${t.type === 'income' ? '+' : '−'}${formatMoney(t.amount)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `, (body) => {
      body.querySelector('#tr-toggle').addEventListener('click', () => {
        if (selectedIds.size === candidates.length) selectedIds.clear();
        else candidates.forEach(t => selectedIds.add(t.id));
        draw();
      });
      body.querySelectorAll('[data-tr-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.trId;
          if (selectedIds.has(id)) selectedIds.delete(id);
          else selectedIds.add(id);
          draw();
        });
      });
    }, doRemove);
  };
  draw();
}

function openCleanImportSheet() {
  // Detecta movimientos importados: o bien marcados con importBatch, o los que vinieron con comas sueltas del fallo de v15
  const flagged = state.transactions.filter(t => {
    const s = String(t.subconcept || '');
    return !!t.importBatch || s.includes(',,') || s.startsWith(',') || /,\s*,/.test(s);
  });
  const candidates = flagged.length ? flagged : state.transactions.filter(t => !t.recurring && !t.note && !t.goalId && !t.photo);

  if (!candidates.length) {
    showToast('No hay movimientos importados para limpiar');
    return;
  }

  const selectedIds = new Set(flagged.length ? flagged.map(t => t.id) : []);

  const draw = () => {
    const removeSelected = () => {
      if (!selectedIds.size) { showToast('No seleccionaste ninguno'); return true; }
      const backup = state.transactions.filter(t => selectedIds.has(t.id));
      state.transactions = state.transactions.filter(t => !selectedIds.has(t.id));
      saveState();
      renderActiveView();
      showToast(`Eliminados ${backup.length} importados`, 'Deshacer', () => {
        state.transactions.push(...backup);
        saveState();
        renderActiveView();
      });
      return true;
    };

    openSheet(`Limpiar (${selectedIds.size})`, `
      <div class="imp-summary">
        <span>${flagged.length ? 'Detectados del archivo' : 'Selecciona los que quieras quitar'}</span>
        <button type="button" class="section-link" id="cl-toggle">${selectedIds.size === candidates.length ? 'Ninguno' : 'Todos'}</button>
      </div>
      <div class="imp-list">
        ${candidates.map(t => {
          const on = selectedIds.has(t.id);
          return `
            <div class="imp-row ${on ? '' : 'skipped'}">
              <button type="button" class="imp-check ${on ? 'on' : ''}" data-cl-id="${t.id}">${iconSvg('check', 12, 3)}</button>
              <div class="imp-info">
                <div class="imp-title">${escapeHtml(t.subconcept)}</div>
                <div class="imp-meta"><span>${t.date}</span><span>${escapeHtml(getCat(t.categoryId).name)}</span></div>
              </div>
              <div class="tx-amount ${t.type}" style="font-size:13px">${t.type === 'income' ? '+' : '−'}${formatMoney(t.amount)}</div>
            </div>
          `;
        }).join('')}
      </div>
      <p style="font-size:11.5px; color:var(--text-tertiary); text-align:center">Solo se borrarán los marcados en azul. Pulsa <strong>Listo</strong> arriba para limpiar.</p>
    `, (body) => {
      body.querySelector('#cl-toggle').addEventListener('click', () => {
        if (selectedIds.size === candidates.length) selectedIds.clear();
        else candidates.forEach(t => selectedIds.add(t.id));
        draw();
      });
      body.querySelectorAll('[data-cl-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.clId;
          if (selectedIds.has(id)) selectedIds.delete(id);
          else selectedIds.add(id);
          draw();
        });
      });
    }, removeSelected);
  };
  draw();
}

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  return new Promise((resolve, reject) => {
    const sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    sc.onload = () => window.Tesseract ? resolve(window.Tesseract) : reject(new Error('ocr missing'));
    sc.onerror = () => reject(new Error('No se pudo cargar OCR'));
    document.head.appendChild(sc);
  });
}

const KNOWN_STOCKS = [
  { match: ['walt disney', 'disney'], name: 'Walt Disney', ticker: 'DIS', currency: 'USD', kind: 'stock' },
  { match: ['celsius', 'celh'], name: 'Celsius Holdings', ticker: 'CELH', currency: 'USD', kind: 'stock' },
  { match: ['novo nordisk', 'novo-b', 'nvo', 'nov.de', 'nov '], name: 'Novo Nordisk', ticker: 'NVO', currency: 'USD', kind: 'stock' },
  { match: ['alphabet', 'google', 'googl', 'goog'], name: 'Alphabet (Google)', ticker: 'GOOGL', currency: 'USD', kind: 'stock' },
  { match: ['apple'], name: 'Apple', ticker: 'AAPL', currency: 'USD', kind: 'stock' },
  { match: ['microsoft'], name: 'Microsoft', ticker: 'MSFT', currency: 'USD', kind: 'stock' },
  { match: ['amazon'], name: 'Amazon', ticker: 'AMZN', currency: 'USD', kind: 'stock' },
  { match: ['nvidia'], name: 'NVIDIA', ticker: 'NVDA', currency: 'USD', kind: 'stock' },
  { match: ['meta platforms', 'facebook', 'meta'], name: 'Meta', ticker: 'META', currency: 'USD', kind: 'stock' },
  { match: ['tesla'], name: 'Tesla', ticker: 'TSLA', currency: 'USD', kind: 'stock' },
  { match: ['netflix'], name: 'Netflix', ticker: 'NFLX', currency: 'USD', kind: 'stock' },
  { match: ['amd', 'advanced micro'], name: 'AMD', ticker: 'AMD', currency: 'USD', kind: 'stock' },
  { match: ['palantir'], name: 'Palantir', ticker: 'PLTR', currency: 'USD', kind: 'stock' },
  { match: ['coca-cola', 'coca cola'], name: 'Coca-Cola', ticker: 'KO', currency: 'USD', kind: 'stock' },
  { match: ['mcdonald'], name: "McDonald's", ticker: 'MCD', currency: 'USD', kind: 'stock' },
  { match: ['mastercard'], name: 'Mastercard', ticker: 'MA', currency: 'USD', kind: 'stock' },
  { match: ['visa'], name: 'Visa', ticker: 'V', currency: 'USD', kind: 'stock' },
  { match: ['nike'], name: 'Nike', ticker: 'NKE', currency: 'USD', kind: 'stock' },
  { match: ['sony'], name: 'Sony', ticker: 'SONY', currency: 'USD', kind: 'stock' },
  { match: ['spotify'], name: 'Spotify', ticker: 'SPOT', currency: 'USD', kind: 'stock' },
  { match: ['broadcom'], name: 'Broadcom', ticker: 'AVGO', currency: 'USD', kind: 'stock' },
  { match: ['uber'], name: 'Uber', ticker: 'UBER', currency: 'USD', kind: 'stock' },
  { match: ['airbnb'], name: 'Airbnb', ticker: 'ABNB', currency: 'USD', kind: 'stock' },
  { match: ['paypal'], name: 'PayPal', ticker: 'PYPL', currency: 'USD', kind: 'stock' },
  { match: ['adobe'], name: 'Adobe', ticker: 'ADBE', currency: 'USD', kind: 'stock' },
  { match: ['berkshire'], name: 'Berkshire Hathaway', ticker: 'BRK-B', currency: 'USD', kind: 'stock' },
  { match: ['vwce', 'ftse all-world', 'vanguard ftse all'], name: 'Vanguard FTSE All-World', ticker: 'VWCE.DE', currency: 'EUR', kind: 'etf' },
  { match: ['iwda', 'swda', 'msci world'], name: 'MSCI World ETF', ticker: 'IWDA.AS', currency: 'EUR', kind: 'etf' },
  { match: ['sxr8', 'vuaa', 'cspx', 's&p 500', 'sp500'], name: 'S&P 500 ETF', ticker: 'SXR8.DE', currency: 'EUR', kind: 'etf' },
  { match: ['inditex'], name: 'Inditex', ticker: 'ITX.MC', currency: 'EUR', kind: 'stock' },
  { match: ['santander'], name: 'Banco Santander', ticker: 'SAN.MC', currency: 'EUR', kind: 'stock' },
  { match: ['bbva'], name: 'BBVA', ticker: 'BBVA.MC', currency: 'EUR', kind: 'stock' },
  { match: ['iberdrola'], name: 'Iberdrola', ticker: 'IBE.MC', currency: 'EUR', kind: 'stock' },
  { match: ['telefonica'], name: 'Telefónica', ticker: 'TEF.MC', currency: 'EUR', kind: 'stock' }
];

function parseBrokerOcrText(text) {
  const raw = String(text || '');
  const low = stripAccents(raw);
  const out = {
    name: '',
    ticker: '',
    kind: (low.includes('etf') || low.includes('ucits') || low.includes('msci') || low.includes('s&p') || low.includes('vwce')) ? 'etf' : 'stock',
    currency: raw.includes('€') && !raw.includes('$') ? 'EUR' : 'USD',
    platform: 'Trading 212',
    shares: '',
    avgPrice: '',
    currentPrice: ''
  };

  if (low.includes('trading 212') || low.includes('trading212')) out.platform = 'Trading 212';
  else if (low.includes('trade republic')) out.platform = 'Trade Republic';
  else if (low.includes('myinvestor')) out.platform = 'MyInvestor';
  else if (low.includes('degiro')) out.platform = 'DEGIRO';
  else if (low.includes('interactive brokers') || low.includes('ibkr')) out.platform = 'Interactive Brokers';
  else if (low.includes('revolut')) out.platform = 'Revolut';

  // 1) Coincidencia directa con diccionario de acciones/ETFs conocidos (Disney, Google, Apple, etc.)
  for (const st of KNOWN_STOCKS) {
    if (st.match.some(m => low.includes(m))) {
      out.name = st.name;
      out.ticker = st.ticker;
      out.kind = st.kind;
      // Si la captura no fuerza explícitamente €, usamos la moneda habitual del activo
      if (!raw.includes('€')) out.currency = st.currency;
      break;
    }
  }

  // Limpiar líneas que solo son hora de la barra de estado (ej. "09:39", "9:39", "9,39") o batería
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const isClockLine = (l) => /^\s*\d{1,2}[:.]\d{2}\b/.test(l) && l.length <= 16;

  // Helpers para extraer número decimal limpio de un bloque de texto
  const extractFirstNum = (s) => {
    const m = String(s || '').match(/(\d{1,5}(?:[.,]\d{1,6})?)/);
    if (!m) return '';
    const v = parseEsNumber(m[1]);
    return (!isNaN(v) && v > 0) ? String(v) : '';
  };

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (isClockLine(l)) continue;
    const nl = stripAccents(l);
    const next = (lines[i + 1] && !isClockLine(lines[i + 1])) ? lines[i + 1] : '';
    const combined = `${l} ${next}`;

    // Títulos / shares (muy común en Trading 212: "Acciones", "Shares", "Cantidad", "N.º de acciones")
    if (!out.shares && /(acciones|titulos|particip|shares|cantidad|quantity|tu posicion|your position|n\.?º)/.test(nl)) {
      // Buscar número que NO sea un símbolo de moneda (ni la hora)
      const ms = [...combined.matchAll(/(?<![€$])\b(\d{1,5}(?:[.,]\d{1,8})?)\b(?![€$%])/g)];
      for (const m of ms) {
        const val = parseEsNumber(m[1]);
        if (!isNaN(val) && val > 0 && val < 100000 && val !== 212) {
          out.shares = String(val);
          break;
        }
      }
    }

    // Precio medio
    if (!out.avgPrice && /(precio medio|promedio|avg\.?\s*price|average price|average cost|coste medio|precio compra)/.test(nl)) {
      const m = combined.match(/(?:€|\$|EUR|USD)?\s*(\d{1,5}[.,]\d{1,4})\s*(?:€|\$|EUR|USD)?/);
      if (m) {
        const v = parseEsNumber(m[1]);
        if (!isNaN(v) && v > 0) out.avgPrice = String(v);
      }
    }

    // Precio actual (exigimos símbolo de moneda € o $ para NO confundirlo jamás con la hora 9:39!)
    if (!out.currentPrice && /(?:€|\$)\s*\d{1,5}[.,]\d{2}|\d{1,5}[.,]\d{2}\s*(?:€|\$)/.test(l)) {
      const pm = l.match(/(?:€|\$)\s*(\d{1,5}[.,]\d{2})|(\d{1,5}[.,]\d{2})\s*(?:€|\$)/);
      const token = pm ? (pm[1] || pm[2]) : '';
      const v = parseEsNumber(token);
      if (!isNaN(v) && v > 0) {
        out.currentPrice = String(v);
        if (l.includes('$') && !l.includes('€')) out.currency = 'USD';
        else if (l.includes('€')) out.currency = 'EUR';
      }
    }

    // Ticker fallback (solo si no lo pillamos en KNOWN_STOCKS)
    if (!out.ticker) {
      const tm = l.match(/\b([A-Z]{2,5}(?:\.[A-Z]{1,2})?)\b/);
      const ban = ['EUR', 'USD', 'GBP', 'ETF', 'BUY', 'SELL', 'CFD', 'ISA', 'TAX', 'AVG', 'MIN', 'MAX', 'NOW', 'DAY', 'HOY', 'MES', 'ANO', 'VER', 'MAS', 'MUA', 'INV', 'PIE', 'TOT'];
      if (tm && !ban.includes(tm[1])) out.ticker = tm[1];
    }
  }

  if (!out.name) {
    out.name = out.ticker || '';
  }
  if (!out.currentPrice && out.avgPrice) out.currentPrice = out.avgPrice;
  return out;
}

function prepareOcrImage(file, callback) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      // Imagen de alta nitidez (1500px + contraste suave) solo para OCR
      const maxOcr = 1500;
      let w = img.width, h = img.height;
      if (w > maxOcr || h > maxOcr) {
        if (w >= h) { h = Math.round((h * maxOcr) / w); w = maxOcr; }
        else { w = Math.round((w * maxOcr) / h); h = maxOcr; }
      }
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.filter = 'contrast(1.25) saturate(0)';
      ctx.drawImage(img, 0, 0, w, h);
      const ocrUrl = c.toDataURL('image/png');

      // Miniatura comprimida (800px JPEG) para guardar en localStorage
      const maxThumb = 800;
      let tw = img.width, th = img.height;
      if (tw > maxThumb || th > maxThumb) {
        if (tw >= th) { th = Math.round((th * maxThumb) / tw); tw = maxThumb; }
        else { tw = Math.round((tw * maxThumb) / th); th = maxThumb; }
      }
      const tc = document.createElement('canvas');
      tc.width = tw; tc.height = th;
      tc.getContext('2d').drawImage(img, 0, 0, tw, th);
      const thumbUrl = tc.toDataURL('image/jpeg', 0.62);
      callback(ocrUrl, thumbUrl);
    };
    img.onerror = () => showToast('No se pudo leer la imagen');
    img.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

async function handleStockPhotoScan(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;

  showToast('Leyendo captura en alta nitidez…');
  prepareOcrImage(file, async (ocrUrl, thumbUrl) => {
    try {
      const T = await loadTesseract();
      const res = await T.recognize(ocrUrl, 'spa+eng');
      const parsed = parseBrokerOcrText(res && res.data ? res.data.text : '');
      parsed.photo = thumbUrl;
      openAssetSheet(null, parsed);
      // Si hemos detectado ticker, pedimos ya precio real de mercado para no depender del OCR
      if (parsed.ticker) {
        showToast(`Detectado: ${parsed.name || parsed.ticker} · revisa títulos y PM`);
      } else {
        showToast('Captura lista · comprueba los campos');
      }
    } catch {
      openAssetSheet(null, { platform: 'Trading 212', photo: thumbUrl });
      showToast('Captura adjuntada · completa los números');
    }
  });
}

function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return new Promise((resolve, reject) => {
    const sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    sc.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        resolve(window.pdfjsLib);
      } else reject(new Error('pdfjs missing'));
    };
    sc.onerror = () => reject(new Error('No se pudo cargar el lector PDF'));
    document.head.appendChild(sc);
  });
}

async function extractTextFromPdf(file) {
  const pdfjs = await loadPdfJs();
  const buf = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: buf }).promise;
  const allLines = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    // Agrupar fragmentos por coordenada Y para reconstruir cada fila del extracto
    const rows = new Map();
    for (const it of tc.items) {
      if (!it.str || !it.str.trim()) continue;
      const y = Math.round(it.transform[5] / 4) * 4;
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push({ x: it.transform[4], s: it.str.trim() });
    }
    const sortedYs = [...rows.keys()].sort((a, b) => b - a);
    for (const y of sortedYs) {
      const line = rows.get(y).sort((a, b) => a.x - b.x).map(o => o.s).join(' ');
      allLines.push(line);
    }
  }
  return allLines.join('\n');
}

async function handleBankImportFile(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  showToast('Leyendo extracto…');
  try {
    let text = '';
    if (file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf') {
      text = await extractTextFromPdf(file);
    } else {
      text = await file.text();
    }
    const items = parseBankLines(text);
    if (!items.length) {
      showToast('No detecté filas claras · prueba exportarlo como CSV');
      return;
    }
    openImportPreviewSheet(items, file.name);
  } catch (err) {
    showToast('Error leyendo el archivo · prueba formato CSV');
  }
}

function openImportPreviewSheet(items, fileName) {
  const draw = () => {
    const activeItems = items.filter(i => i.include);
    const activeCount = activeItems.length;
    const sumInc = activeItems.filter(i => i.type === 'income').reduce((s, i) => s + i.amount, 0);
    const sumExp = activeItems.filter(i => i.type !== 'income').reduce((s, i) => s + i.amount, 0);
    const doImport = () => {
      const batchId = 'imp_' + uid();
      const existingKeys = new Set(state.transactions.map(t => `${t.date}|${Number(t.amount)}|${stripAccents(t.subconcept)}`));
      let added = 0, skippedDup = 0;
      for (const it of items) {
        if (!it.include) continue;
        const dupKey = `${it.date}|${Number(it.amount)}|${stripAccents(it.subconcept)}`;
        if (existingKeys.has(dupKey)) { skippedDup++; continue; }
        existingKeys.add(dupKey);
        state.transactions.push({
          id: uid(),
          type: it.type,
          categoryId: it.categoryId,
          subconcept: it.subconcept,
          amount: it.amount,
          date: it.date,
          recurring: false,
          importBatch: batchId,
          note: ''
        });
        added++;
      }
      saveState();
      renderActiveView();
      showToast(`Importados ${added}${skippedDup ? ` (${skippedDup} repetidos omitidos)` : ''}`);
      return true;
    };

    openSheet(`Revisar (${activeCount})`, `
      <div class="imp-summary" style="flex-direction:column; align-items:stretch; gap:4px">
        <div style="display:flex; justify-content:space-between; gap:8px">
          <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap">${escapeHtml(fileName)}</span>
          <button type="button" class="section-link" id="imp-toggle-all">${activeCount === items.length ? 'Ninguno' : 'Todos'}</button>
        </div>
        <div style="font-size:11.5px; color:var(--text-secondary)">
          Ingresos: <strong style="color:var(--green)">+${formatMoney(sumInc)}</strong> · Salidas: <strong>−${formatMoney(sumExp)}</strong>
        </div>
      </div>
      <div class="imp-list">
        ${items.slice(0, 150).map((it, idx) => {
          const cat = getCat(it.categoryId);
          return `
            <div class="imp-row ${it.include ? '' : 'skipped'}">
              <button type="button" class="imp-check ${it.include ? 'on' : ''}" data-imp-chk="${idx}">${iconSvg('check', 12, 3)}</button>
              <div class="imp-info">
                <div class="imp-title">${escapeHtml(it.subconcept)}</div>
                <div class="imp-meta">
                  <span>${it.date}</span>
                  <button type="button" class="imp-cat-btn" data-imp-cat="${idx}" style="background:${cat.bg}; color:${cat.color}">
                    ${escapeHtml(cat.name)}
                  </button>
                  ${it.learned ? `<span class="pill-tag" style="background:var(--green-soft); color:var(--green)">Aprendido</span>` : ''}
                  ${it.isTransfer ? `<span class="pill-tag" style="background:var(--orange-soft); color:var(--orange)">Traspaso interno</span>` : ''}
                </div>
              </div>
              <div class="tx-amount ${it.type}" style="font-size:13.5px">${it.type === 'income' ? '+' : '−'}${formatMoney(it.amount)}</div>
            </div>
          `;
        }).join('')}
        ${items.length > 150 ? `<p style="text-align:center; font-size:12px; color:var(--text-tertiary)">Mostrando los primeros 150 de ${items.length} (se importarán todos los marcados).</p>` : ''}
      </div>
      <p style="font-size:11.5px; color:var(--text-tertiary); text-align:center">Toca la categoría de cualquier fila para cambiarla. Pulsa <strong>Listo</strong> arriba para importar.</p>
    `, (body) => {
      body.querySelector('#imp-toggle-all').addEventListener('click', () => {
        const nextVal = activeCount !== items.length;
        items.forEach(i => { i.include = nextVal; });
        draw();
      });
      body.querySelectorAll('[data-imp-chk]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = items[Number(btn.dataset.impChk)];
          it.include = !it.include;
          draw();
        });
      });
      body.querySelectorAll('[data-imp-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = items[Number(btn.dataset.impCat)];
          openBubblePicker({
            title: it.subconcept.slice(0, 26),
            selected: it.categoryId,
            options: state.categories.map(c => ({
              value: c.id, label: c.name, iconHtml: renderIconBox(c, 'sm')
            })),
            onSelect: (cid) => {
              const cat = getCat(cid);
              it.categoryId = cid;
              it.type = cat.type;
              it.learned = true;
              // Guardamos la regla para que el próximo mes lo categorice solo
              learnMerchantRule(it.subconcept, cid, cat.type);
              saveState();
              draw();
            }
          });
        });
      });
    }, doImport);
  };
  draw();
}

// ==========================================================
// INIT
// ==========================================================
function init() {
  loadState();

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('fab-add').addEventListener('click', () => {
    if (ui.activeTab === 'add') switchTab(ui.prevTab || 'home');
    else switchTab('add');
  });

  document.getElementById('month-prev').addEventListener('click', () => {
    ui.currentMonth = shiftMonthKey(ui.currentMonth, -1);
    state.uiLastMonth = ui.currentMonth; saveState();
    renderHeader(); renderActiveView();
  });
  document.getElementById('month-next').addEventListener('click', () => {
    ui.currentMonth = shiftMonthKey(ui.currentMonth, 1);
    state.uiLastMonth = ui.currentMonth; saveState();
    renderHeader(); renderActiveView();
  });

  document.getElementById('privacy-toggle').addEventListener('click', () => {
    state.privacyMode = !state.privacyMode;
    saveState();
    updatePrivacyIcon();
    renderActiveView();
    showToast(state.privacyMode ? 'Importes ocultos' : 'Importes visibles');
  });

  document.getElementById('month-picker-btn').addEventListener('click', openMonthPicker);
  document.getElementById('bubble-backdrop').addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    if (Date.now() < ui.bubbleOpenedAt + 140) return;
    ui.bubbleBlockUntil = Date.now() + 340;
    closeBubblePicker();
  });
  document.getElementById('sheet-backdrop').addEventListener('click', () => closeSheet(false));
  document.getElementById('sheet-close').addEventListener('click', () => closeSheet(true));
  document.getElementById('import-file-input').addEventListener('change', handleImportFile);
  document.getElementById('import-bank-input').addEventListener('change', handleBankImportFile);
  document.getElementById('import-stock-photo').addEventListener('change', handleStockPhotoScan);

  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  if ('serviceWorker' in navigator) {
    let swRefreshed = false;
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update())
      .catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!swRefreshed) {
        swRefreshed = true;
        window.location.reload();
      }
    });
  }

  // Restaurar la última pestaña visitada (para no volver siempre a Inicio al refrescar)
  const startTab = ui.activeTab || 'home';
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === startTab);
  });
  document.getElementById('fab-add').classList.toggle('active', startTab === 'add');
  document.querySelectorAll('.view').forEach(v => {
    v.classList.toggle('active', v.id === `view-${startTab}`);
  });
  renderHeader();
  renderActiveView();
  initSupabase();
}

document.addEventListener('DOMContentLoaded', init);
