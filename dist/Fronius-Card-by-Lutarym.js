/*
 * Fronius Card by Lutarym
 * Lovelace-Karte für den Fronius Wattpilot (Integration: fronius_wattpilot_lutarym)
 * Version: 1.5.0
 * Lizenz: MIT
 */
const CARD_VERSION = '1.5.0';
const CARD_TAG = 'fronius-card-by-lutarym';
const INTEGRATION_DOMAIN = 'fronius_wattpilot_lutarym';

const COLORS = {
  blue: '#4d9bff',
  yellow: '#f4c94a',
  green: '#43c77f',
  white: '#f3f5f8',
  red: '#ff5a5a',
};

const MODELS = {
  'home': 'Go / Home (weiß)',
  'flex-home': 'Flex Home (hell)',
  'flex-pro': 'Flex Pro (anthrazit)',
};

// Texte aus den Übersetzungen der Integration (de.json), Schlüssel sind die Zustände
const CAR_LABEL = {
  unknown_error: 'Unbekannt oder Fehler',
  idle: 'Kein Fahrzeug',
  charging: 'Lädt',
  waitcar: 'Angesteckt, wartet',
  complete: 'Ladung abgeschlossen',
  error: 'Fehler',
};
const LMO_LABEL = { standard: 'Standard', eco: 'Eco Mode', nexttrip: 'Next Trip Mode' };
const MODEL_STATUS_LABEL = {
  notchargingbecausenochargectrldata: 'Kein Laden, keine Ladesteuerungsdaten',
  notchargingbecauseovertemperature: 'Kein Laden wegen Übertemperatur',
  notchargingbecauseaccesscontrolwait: 'Kein Laden, Freigabe fehlt',
  chargingbecauseforcestateon: 'Laden erzwungen',
  notchargingbecauseforcestateoff: 'Laden unterbunden',
  notchargingbecausescheduler: 'Kein Laden wegen Zeitplan',
  notchargingbecauseenergylimit: 'Kein Laden, Energiegrenze erreicht',
  chargingbecauseawattarpricelow: 'Laden wegen niedrigem Strompreis',
  chargingbecauseautomaticstoptestladung: 'Laden, Testladung',
  chargingbecauseautomaticstopnotenoughtime: 'Laden, Zeit reicht nicht',
  chargingbecauseautomaticstop: 'Laden bis zum automatischen Stopp',
  chargingbecauseautomaticstopnoclock: 'Laden, keine Uhrzeit vorhanden',
  chargingbecausepvsurplus: 'Laden mit PV-Überschuss',
  chargingbecausefallbackgoedefault: 'Laden im Rückfallbetrieb',
  chargingbecausefallbackgoescheduler: 'Laden im Rückfallbetrieb mit Zeitplan',
  chargingbecausefallbackdefault: 'Laden im Standard-Rückfallbetrieb',
  notchargingbecausefallbackgoeawattar: 'Kein Laden, Rückfallbetrieb Strompreis',
  notchargingbecausefallbackawattar: 'Kein Laden, Rückfall auf Strompreis',
  notchargingbecausefallbackautomaticstop: 'Kein Laden, Rückfall auf automatischen Stopp',
  chargingbecausecarcompatibilitykeepalive: 'Laden zur Fahrzeugkompatibilität',
  chargingbecausechargepausenotallowed: 'Laden, Pause nicht erlaubt',
  notchargingbecausesimulateunplugging: 'Kein Laden, Abstecken wird simuliert',
  notchargingbecausephaseswitch: 'Kein Laden wegen Phasenumschaltung',
  notchargingbecauseminpauseduration: 'Kein Laden, Mindestpause läuft',
};
// Fehlertexte aus de.json der Integration (Schlüssel = Zustand von err)
const ERR_LABEL = {
  none: 'Kein Fehler', fiac: 'Fehlerstrom Wechselstrom', fidc: 'Fehlerstrom Gleichstrom',
  phase: 'Phasenfehler', overvolt: 'Überspannung', overamp: 'Überstrom', diode: 'Diodenfehler',
  ppinvalid: 'Ungültige Kabelkennung', gndinvalid: 'Erdung fehlerhaft', contactorstuck: 'Schütz klemmt',
  contactormiss: 'Schütz zieht nicht an', fiunknown: 'Fehlerstrom unbekannt', unknown: 'Unbekannt',
  overtemp: 'Übertemperatur', nocomm: 'Keine Kommunikation', statuslockstuckopen: 'Verriegelung klemmt offen',
  statuslockstucklocked: 'Verriegelung klemmt geschlossen',
};
const LED_SOURCE_COLOR = { pv: COLORS.yellow, battery: COLORS.green, grid: COLORS.white };
const LED_SOURCE_OPTIONS = [
  { value: 'pv', label: 'Gelb (PV-Überschuss)' },
  { value: 'battery', label: 'Grün (Hausspeicher)' },
  { value: 'grid', label: 'Weiß (Netz)' },
];

// Fahrzeuge: Fotos (freigestellt, transparenter Hintergrund)
const LAYOUT_OPTIONS = [
  { value: 'landscape', label: 'Querformat (Fahrzeug rechts neben der Wallbox)' },
  { value: 'portrait', label: 'Hochformat (Fahrzeug unter der Wallbox)' },
];
const CAR_STYLE_OPTIONS = [
  { value: 'flow', label: 'Energiefluss (Punkte laufen zum Auto)' },
  { value: 'badge', label: 'Symbol am Foto' },
  { value: 'diagram', label: 'Mini-Diagramm Sonne, Wallbox, Auto' },
  { value: 'glow', label: 'Foto-Glow in Statusfarbe' },
];
const VEHICLE_OPTIONS = [
  { value: 'none', label: 'Keins' },
  { value: 'vw-e-up', label: 'VW e-up' },
  { value: 'byd-dolphin-surf', label: 'BYD Dolphin Surf Comfort' },
];
const VEHICLES = {
  'vw-e-up': { name: 'VW e-up', src: null },
  'byd-dolphin-surf': { name: 'BYD Dolphin Surf Comfort', src: null },
};
// Bild je Chip im Editor. Jeder Chip ist ein Fahrzeug, sein Name kommt aus der Integration.
const CHIP_IMAGE_OPTIONS = [
  { value: 'auto', label: 'Automatisch (Foto am Chipnamen, sonst Symbol)' },
  { value: 'vw-e-up', label: 'Foto VW e-up' },
  { value: 'byd-dolphin-surf', label: 'Foto BYD Dolphin Surf Comfort' },
  { value: 'icon', label: 'Symbol' },
];
// Symbol für Fahrzeuge ohne Foto (Icon aus Home Assistant)
const VEHICLE_ICON = 'mdi:car-electric';
// Eigenes Foto: Pfad wie /local/auto.png, Adresse mit http(s) oder Bilddaten
function safeImageUrl(value) {
  const text = String(value || '').trim();
  return /^(\/|https?:\/\/|data:image\/)/i.test(text) ? text : null;
}
// Woran ein Fahrzeug im Chipnamen erkannt wird, z. B. "e-up", "VW", "Dolphin", "BYD"
const VEHICLE_NAME_PATTERNS = [
  ['vw-e-up', /e[\s._-]*up\b|\bvw\b|volkswagen/i],
  ['byd-dolphin-surf', /dolphin|\bbyd\b/i],
];
// Fahrzeug aus einem Chipnamen, null wenn keins oder mehrere passen
function vehicleFromName(name) {
  const text = String(name || '');
  const hits = VEHICLE_NAME_PATTERNS.filter(([, re]) => re.test(text)).map(([key]) => key);
  return hits.length === 1 ? hits[0] : null;
}

// Demo-Modus: Szenarien, je 14 Sekunden
const DEMO_STEP_MS = 14000;
const DEMO_SCENARIOS = [
  { car: 'idle', lmo: 'standard', status: 'notchargingbecausenochargectrldata', err: 'none', charge: false },
  { car: 'waitcar', lmo: 'standard', status: 'notchargingbecausescheduler', err: 'none', charge: false },
  { car: 'waitcar', lmo: 'eco', status: 'notchargingbecauseaccesscontrolwait', err: 'none', charge: false },
  { car: 'charging', lmo: 'eco', status: 'chargingbecausepvsurplus', err: 'none', charge: true },
  { car: 'charging', lmo: 'standard', status: 'chargingbecauseforcestateon', err: 'none', charge: true },
  { car: 'complete', lmo: 'standard', status: 'notchargingbecausescheduler', err: 'none', charge: false },
  { car: 'error', lmo: 'standard', status: 'notchargingbecauseovertemperature', err: 'overtemp', charge: false },
];

// Zeitwerte der Animation. Im Handbuch nicht angegeben, daher Annahmen.
const RAINBOW_MS = 3000;
const FLASH_MS = 500;
const CHASE_PER_SEC = 6;

// Schlüssel der Integration, die die Karte braucht
const KEYS = {
  amp: 'amp',
  power: 'nrg_ptotal',
  car: 'car',
  session: 'wh',
  total: 'eto',
  error: 'err',
  mode: 'lmo',
  modelStatus: 'modelStatus',
  trx: 'trx',
  cards: 'cards',
};

// Namen der optionalen manuellen Entitäten in der Konfiguration
const CONFIG_NAME = {
  amp: 'charging_current',
  nrg_ptotal: 'power',
  car: 'car',
  wh: 'session_energy',
  eto: 'total_energy',
  err: 'error',
  lmo: 'mode',
  modelStatus: 'model_status',
  trx: 'active_card',
  cards: 'cards',
};

const ENTITY_FIELDS = [
  'charging_current', 'power', 'car', 'model_status', 'session_energy', 'total_energy',
  'error', 'mode', 'active_card', 'cards',
];

const FIELD_LABEL = {
  name: 'Name',
  demo: 'Demo-Modus (alles simuliert)',
  vehicle: 'Fahrzeug ohne aktiven Chip',
  car_style: 'Darstellung des Ladestatus',
  layout: 'Ausrichtung',
  show_car: 'Fahrzeug anzeigen',
  model: 'Modell',
  max_current: 'Höchstwert Ladestrom (A)',
  led_source: 'LED-Farbe beim Laden ohne PV-Überschuss',
  serial: 'Seriennummer (nur bei mehreren Wattpilot)',
  show_status: 'Status anzeigen',
  show_values: 'Werte anzeigen',
  show_chip: 'RFID-Chip anzeigen',
  show_controls: 'Regler anzeigen',
  show_log: 'Ladeprotokoll anzeigen',
  charging_current: 'Ladestrom (Entität)',
  power: 'Ladeleistung (Entität)',
  car: 'Fahrzeugstatus (Entität)',
  model_status: 'Grund des Geräts (Entität)',
  session_energy: 'Energie seit Anstecken (Entität)',
  total_energy: 'Gesamtenergie (Entität)',
  error: 'Fehlerstatus (Entität)',
  mode: 'Lademodus (Entität)',
  active_card: 'Aktive Transaktion (Entität)',
  cards: 'Registrierte RFID-Karten (Entität)',
};

// RFID-Chips: Plätze im Wattpilot (trx = Platz, 0 = ohne Chip)
const MAX_CHIPS = 10;
for (let i = 1; i <= MAX_CHIPS; i++) FIELD_LABEL['chip_' + i] = 'Chip ' + i;
// Zuletzt gelesene Chipnamen und bekannte Chip-Plätze, damit der Editor sie anzeigen kann
const CHIP_NAMES = [];
const KNOWN_CHIPS = new Set();
// Bekannte Chips: Eintrag mit Namen oder mit geladener Energie
const isKnownChip = (k) => !!(k && ((k.name && String(k.name).trim()) || k.energy > 0));

function escapeHtml(text) {
  return String(text ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

class FroniusCardByLutarym extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._built = false;
    this._raf = null;
    this._ledEls = [];
    this._offColor = '#2e333b';
    this._startAt = performance.now();
    this._loop = this._loop.bind(this);
    this._pendingAmp = null;
    this._entityMap = null;
    this._discovering = false;
    this._discovered = false;
    this._discoverMsg = '';
    this._readings = null;
  }

  // ---------- Home-Assistant-Schnittstelle ----------

  setConfig(config) {
    if (!config) throw new Error('Keine Konfiguration angegeben.');
    this._config = Object.assign({
      name: 'Wattpilot',
      model: 'flex-home',
      max_current: 16,
      led_source: 'pv',
      serial: null,
      show_status: false,
      show_values: false,
      show_chip: false,
      show_controls: false,
      show_log: false,
      show_car: false,
      vehicle: 'none',
      car_style: 'flow',
      layout: 'landscape',
      demo: false,
    }, config);
    if (!MODELS[this._config.model]) {
      throw new Error('Unbekanntes Modell: ' + this._config.model + ' (erlaubt: ' + Object.keys(MODELS).join(', ') + ')');
    }
    this._built = false;
    this._build();
    this.shadowRoot.querySelector('.card').dataset.layout = this._config.layout === 'portrait' ? 'portrait' : 'landscape';
    this._update();
    this._syncDemoTimer();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config?.demo && !this._discovered && !this._discovering) this._discover();
    this._update();
  }

  // Im Demo-Modus aktualisiert ein Timer die Anzeige jede Sekunde
  _syncDemoTimer() {
    clearInterval(this._demoTimer);
    this._demoTimer = null;
    if (this._config?.demo && this.isConnected) {
      this._demoTimer = setInterval(() => this._update(), 1000);
    }
  }

  // Werte für den Demo-Modus
  _demoRead() {
    const t = performance.now() - this._startAt;
    const step = Math.floor(t / DEMO_STEP_MS) % DEMO_SCENARIOS.length;
    const sc = DEMO_SCENARIOS[step];
    const phase = (t % DEMO_STEP_MS) / DEMO_STEP_MS;
    const maxA = Number(this._config.max_current);
    const amp = this._demoAmp ?? (sc.charge ? Math.round(6 + (maxA - 6) * phase) : maxA);
    const mode = this._demoMode ?? sc.lmo;
    const connected = ['charging', 'waitcar', 'complete'].includes(sc.car);
    const demoCards = [
      { index: 1, name: 'VW e-up', energy: 42310, last: 5200 },
      { index: 2, name: 'BYD Dolphin', energy: 18720, last: 8400 },
      { index: 3, name: 'Gast', energy: 950, last: 950 },
    ];
    this._rememberChips(demoCards);
    return {
      amp, maxA,
      powerKw: sc.charge ? amp * 0.23 : 0,
      car: sc.car, connected, charging: sc.car === 'charging', complete: sc.car === 'complete',
      hasError: sc.err !== 'none', errKey: sc.err,
      mode, modeOptions: ['standard', 'eco', 'nexttrip'],
      statusKey: sc.status,
      session: 3.2 + (sc.charge ? phase * 4 : 0), total: 2481.7,
      activeCard: sc.charge || sc.car === 'waitcar' ? demoCards[step % 3] : null,
      cardCount: 3,
      cards: demoCards,
    };
  }

  getCardSize() {
    const c = this._config || {};
    let n = 4;
    if (c.show_status) n += 1;
    if (c.show_values) n += 2;
    if (c.show_chip) n += 1;
    if (c.show_controls) n += 2;
    if (c.show_car) n += 3;
    return n;
  }

  static getStubConfig() {
    return { name: 'Wattpilot', model: 'flex-home', max_current: 16, led_source: 'pv' };
  }

  // Visueller Editor in Home Assistant
  static getConfigForm() {
    const entityFields = ENTITY_FIELDS.map((name) => ({ name, selector: { entity: {} } }));
    // Je Chip aus der Integration: Bild und eigenes Foto. Ohne bekannte Chips kein Abschnitt.
    const chipFields = [];
    [...KNOWN_CHIPS].sort((a, b) => a - b).forEach((n) => {
      chipFields.push({ name: 'chip_' + n, selector: { select: { options: CHIP_IMAGE_OPTIONS } } });
      chipFields.push({ name: 'chip_' + n + '_image', selector: { text: {} } });
    });
    return {
      schema: [
        { name: 'name', selector: { text: {} } },
        {
          name: 'model',
          required: true,
          selector: { select: { options: Object.entries(MODELS).map(([value, label]) => ({ value, label })) } },
        },
        { name: 'max_current', selector: { number: { min: 6, max: 32, step: 1, mode: 'box' } } },
        { name: 'led_source', selector: { select: { options: LED_SOURCE_OPTIONS } } },
        { name: 'vehicle', selector: { select: { options: VEHICLE_OPTIONS } } },
        { name: 'car_style', selector: { select: { options: CAR_STYLE_OPTIONS } } },
        { name: 'layout', selector: { select: { options: LAYOUT_OPTIONS } } },
        { name: 'demo', selector: { boolean: {} } },
        { name: 'serial', selector: { text: {} } },
        {
          type: 'expandable',
          title: 'Zusatzinformationen anzeigen',
          name: '',
          flatten: true,
          schema: [
            { name: 'show_status', selector: { boolean: {} } },
            { name: 'show_values', selector: { boolean: {} } },
            { name: 'show_chip', selector: { boolean: {} } },
            { name: 'show_car', selector: { boolean: {} } },
            { name: 'show_controls', selector: { boolean: {} } },
            { name: 'show_log', selector: { boolean: {} } },
          ],
        },
        ...(chipFields.length ? [{
          type: 'expandable',
          title: 'Fahrzeuge (aus den RFID-Chips erkannt)',
          name: '',
          flatten: true,
          schema: chipFields,
        }] : []),
        {
          type: 'expandable',
          title: 'Entitäten manuell angeben (optional)',
          name: '',
          flatten: true,
          schema: entityFields,
        },
      ],
      computeLabel: (field) => {
        const m = /^chip_(\d+)(_image)?$/.exec(field.name || '');
        if (m) {
          const n = CHIP_NAMES[Number(m[1]) - 1] || 'ohne Namen';
          return m[2] ? `Chip ${m[1]} (${n}): eigenes Foto` : `Chip ${m[1]} (${n}): Bild`;
        }
        return FIELD_LABEL[field.name];
      },
      computeHelper: (field) => {
        if (field.name === 'name') return 'Fronius Card by Lutarym v' + CARD_VERSION;
        const m = /^chip_(\d+)(_image)?$/.exec(field.name || '');
        if (m && m[2]) return 'Optional, z. B. /local/autos/zoe.png. Hat Vorrang vor der Auswahl „Bild“.';
        if (m) {
          const auto = vehicleFromName(CHIP_NAMES[Number(m[1]) - 1]);
          return auto ? `Automatisch: Foto ${VEHICLES[auto].name}` : 'Automatisch: Symbol, kein passendes Foto am Chipnamen';
        }
        return undefined;
      },
      assertConfig: (config) => {
        if (config.model && !MODELS[config.model]) throw new Error('Unbekanntes Modell');
      },
    };
  }

  connectedCallback() {
    if (this._raf === null) this._raf = requestAnimationFrame(this._loop);
    this._syncDemoTimer();
  }

  disconnectedCallback() {
    if (this._raf !== null) cancelAnimationFrame(this._raf);
    this._raf = null;
    clearInterval(this._demoTimer);
    this._demoTimer = null;
  }

  // ---------- Entitäten finden ----------

  // Liest die Entitäts-Registry. Die eindeutige Kennung hat die Form "<Seriennummer>_<Schlüssel>".
  async _discover() {
    this._discovering = true;
    try {
      const list = await this._hass.callWS({ type: 'config/entity_registry/list' });
      const bySerial = {};
      list.forEach((entry) => {
        if (entry.platform !== INTEGRATION_DOMAIN || !entry.unique_id) return;
        const idx = entry.unique_id.indexOf('_');
        if (idx < 0) return;
        const serial = entry.unique_id.slice(0, idx);
        const key = entry.unique_id.slice(idx + 1);
        (bySerial[serial] = bySerial[serial] || {})[key] = entry.entity_id;
      });
      const serials = Object.keys(bySerial);
      if (!serials.length) {
        this._discoverMsg = 'Keine Wattpilot-Entitäten gefunden. Ist die Integration eingerichtet?';
      } else {
        const chosen = this._config?.serial && bySerial[this._config.serial] ? this._config.serial : serials[0];
        this._entityMap = bySerial[chosen];
        if (serials.length > 1 && !this._config?.serial) {
          this._discoverMsg = 'Mehrere Wattpilot gefunden, es wird der erste genutzt. Mit "serial" lässt sich das ändern.';
        }
      }
    } catch (e) {
      this._discoverMsg = 'Entitäten konnten nicht automatisch gefunden werden (' + (e?.message || e) + '). Bitte die IDs im Editor unter "Entitäten manuell angeben" eintragen.';
    } finally {
      this._discovered = true;
      this._discovering = false;
      this._update();
    }
  }

  // Kurzer Hinweis in der Karte, vergeht nach 8 Sekunden
  _setNotice(text) {
    this._notice = text;
    clearTimeout(this._noticeTimer);
    this._noticeTimer = setTimeout(() => { this._notice = ''; this._update(); }, 8000);
    this._update();
  }

  // Manuelle Entität hat Vorrang, sonst die automatisch gefundene
  // key ist der Schlüssel der Integration, z. B. "lmo" (siehe KEYS)
  _ent(key) {
    const override = this._config ? this._config[CONFIG_NAME[key]] : null;
    if (override) return override;
    return this._entityMap ? this._entityMap[key] || null : null;
  }

  _state(entityId) {
    if (!entityId || !this._hass || !this._hass.states[entityId]) return null;
    return this._hass.states[entityId];
  }

  _num(entityId) {
    const s = this._state(entityId);
    if (!s) return null;
    const v = parseFloat(s.state);
    return Number.isFinite(v) ? v : null;
  }

  // ---------- Werte lesen ----------

  _read() {
    const amp = this._state(this._ent(KEYS.amp));
    const maxAttr = amp && amp.attributes ? parseFloat(amp.attributes.max) : NaN;
    const maxA = Math.min(Number(this._config.max_current), Number.isFinite(maxAttr) ? maxAttr : Number(this._config.max_current));

    const powerS = this._state(this._ent(KEYS.power));
    let powerKw = powerS ? parseFloat(powerS.state) : NaN;
    if (Number.isFinite(powerKw)) {
      powerKw = powerS.attributes?.unit_of_measurement === 'W' ? powerKw / 1000 : powerKw;
    } else {
      powerKw = null;
    }

    const carS = this._state(this._ent(KEYS.car));
    const car = carS ? carS.state : null;
    const connected = ['charging', 'waitcar', 'complete'].includes(car);
    const charging = car === 'charging';

    const errS = this._state(this._ent(KEYS.error));
    const errKey = errS ? String(errS.state).toLowerCase() : null;
    const hasError = !!errKey && !['none', 'unknown', 'unavailable'].includes(errKey);

    const modeS = this._state(this._ent(KEYS.mode));
    const modeOptions = modeS?.attributes?.options || [];

    const statusS = this._state(this._ent(KEYS.modelStatus));
    const statusKey = statusS ? statusS.state : null;

    const sessionS = this._state(this._ent(KEYS.session));
    const totalS = this._state(this._ent(KEYS.total));
    const toKwh = (s) => {
      if (!s) return null;
      const v = parseFloat(s.state);
      if (!Number.isFinite(v)) return null;
      return s.attributes?.unit_of_measurement === 'Wh' ? v / 1000 : v;
    };

    // Chips und vorgehaltener Chip, Platz 1 ist der erste Chip
    const cards = this._readChips();
    this._rememberChips(cards);
    const activeIndex = this._activeChipIndex();
    const activeCard = activeIndex ? (cards.find((k) => k.index === activeIndex) || null) : null;

    return {
      amp: this._num(this._ent(KEYS.amp)), maxA,
      powerKw, car, connected, charging, complete: car === 'complete',
      hasError, errKey,
      mode: modeS ? modeS.state : null, modeOptions,
      statusKey,
      session: toKwh(sessionS), total: toKwh(totalS),
      activeCard,
      cardCount: cards.length,
      cards,
    };
  }

  // Chips aus der Integration. Ab Integration 2.8 hat jeder Chip die Entität
  // "<Name> Energie gesamt" (Schlüssel cards_<Platz>_energy, Platz ab 0) mit dem
  // Namen im Attribut card_name. Ältere Fassungen liefern nur die Liste
  // "Registrierte RFID-Karten" mit dem Attribut items.
  _readChips() {
    const toWh = (st) => {
      const v = parseFloat(st.state);
      if (!Number.isFinite(v)) return 0;
      const u = st.attributes?.unit_of_measurement;
      return u === 'kWh' ? v * 1000 : u === 'MWh' ? v * 1e6 : v;
    };
    const map = this._entityMap || {};
    const chips = [];
    Object.keys(map).forEach((key) => {
      const m = /^cards_(\d+)_energy$/.exec(key);
      if (!m || Number(m[1]) >= MAX_CHIPS) return;
      const st = this._state(map[key]);
      if (!st) return;
      const name = st.attributes && st.attributes.card_name ? String(st.attributes.card_name) : '';
      const sess = this._state(map[`cards_${m[1]}_session`]);
      chips.push({ index: Number(m[1]) + 1, name, energy: toWh(st), last: sess ? toWh(sess) : null });
    });
    if (chips.length) return chips.sort((a, b) => a.index - b.index);

    const cardsS = this._state(this._ent(KEYS.cards));
    const items = Array.isArray(cardsS?.attributes?.items) ? cardsS.attributes.items : [];
    return items.slice(0, MAX_CHIPS).map((k, i) => ({ index: i + 1, name: k && k.name ? String(k.name) : '', energy: Number(k && k.energy) || 0, last: null }));
  }

  // Chipnamen für diese Karte und für den Editor merken
  _rememberChips(cards) {
    this._chipNames = new Map(cards.map((k) => [k.index, k.name]));
    cards.forEach((k) => {
      CHIP_NAMES[k.index - 1] = k.name;
      if (isKnownChip(k)) KNOWN_CHIPS.add(k.index);
    });
  }

  // Platz des vorgehaltenen Chips oder null. Zuerst "Aktive RFID-Karte"
  // (Attribut card_index, ab 0), dann das Attribut "active" der Chip-Entitäten,
  // zuletzt "Aktive Transaktion" (trx, 0 = ohne Chip).
  _activeChipIndex() {
    const map = this._entityMap || {};
    const ac = this._state(map.active_card);
    if (ac && ac.attributes && 'card_index' in ac.attributes) {
      const n = ac.attributes.card_index;
      return n !== null && n !== undefined && Number.isFinite(Number(n)) ? Number(n) + 1 : null;
    }
    for (const key of Object.keys(map)) {
      const m = /^cards_(\d+)_energy$/.exec(key);
      const st = m ? this._state(map[key]) : null;
      if (st && st.attributes && st.attributes.active === true) return Number(m[1]) + 1;
    }
    const trxS = this._state(this._ent(KEYS.trx));
    const trx = trxS ? parseInt(trxS.state, 10) : NaN;
    return Number.isFinite(trx) && trx > 0 ? trx : null;
  }

  // ---------- Aufbau ----------

  _build() {
    if (this._built || !this._config) return;
    const c = this._config;
    const shape = c.model === 'home' ? this._homeShape() : this._flexShape(c.model === 'flex-pro');
    this._offColor = { 'home': '#c9ced6', 'flex-home': '#d3d8df', 'flex-pro': '#353a42' }[c.model];
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        [hidden] { display: none !important; }
        .card {
          --sub: #5d6676; --line: #d8dee7; --well: #eef2f6; --accent: #0a6c86; --accent-ink: #ffffff;
          background: var(--ha-card-background, var(--card-background-color, #ffffff));
          color: var(--primary-text-color, #161b26);
          border-radius: var(--ha-card-border-radius, 12px);
          box-shadow: var(--ha-card-box-shadow, none);
          padding: 16px; box-sizing: border-box;
          font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
        }
        @media (prefers-color-scheme: dark) {
          .card:not([data-theme="light"]) { --sub: #97a2b1; --line: #262e39; --well: #1d242d; --accent: #5fd0e8; --accent-ink: #061115; }
        }
        .device { max-width: 240px; margin: 0 auto; }
        .hero { display: flex; align-items: center; justify-content: center; gap: 12px; }
        .hero .device { flex: 0 0 40%; max-width: 240px; min-width: 0; margin: 0; }
        .hero .carbox { flex: none; max-width: 260px; width: 100%; }
        .side { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
        .side .val .v { font-size: 13px; white-space: nowrap; }
        .side .val .k { white-space: normal; font-size: 10px; letter-spacing: .02em; }
        .logbox { margin-top: 6px; font-size: 12px; }
        .logbox h3 { margin: 0 0 4px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--sub); }
        .logrow { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0; border-top: 1px solid var(--line); color: var(--primary-text-color, #161b26); }
        .logrow.act { font-weight: 600; color: var(--accent); }
        .hero .carbox[hidden] { display: none; }
        .hero .carwrap { max-width: 100%; }
        .card[data-layout="portrait"] .hero { flex-direction: column; gap: 14px; }
        .card[data-layout="portrait"] .hero .device { flex: none; width: 100%; max-width: 240px; }
        .card[data-layout="portrait"] .hero .side { flex: none; width: 100%; }
        .card[data-layout="portrait"] .hero .carbox { flex: none; width: 100%; max-width: 260px; }
        svg { width: 100%; height: auto; display: block; overflow: visible; }
        .panel { margin-top: 12px; display: grid; gap: 10px; }
        .state { font-size: 16px; font-weight: 650; }
        .sub { color: var(--sub); font-size: 12px; margin-top: 2px; }
        .err { color: #c62828; font-size: 12px; margin-top: 4px; }
        .values { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .val { background: var(--well); border: 1px solid var(--line); border-radius: 10px; padding: 8px 10px; min-width: 0; }
        .val .k { font-size: 10px; color: var(--sub); font-weight: 600; text-transform: uppercase; letter-spacing: .06em; }
        .val .v { font-size: 18px; font-weight: 650; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
        .valhead { grid-column: 1 / -1; font-size: 12px; font-weight: 600; color: var(--primary-text-color, #161b26); }
        .valhead small { display: block; font-size: 11px; font-weight: 400; color: var(--sub); }
        .logrow > span:last-child { white-space: nowrap; }
        .logrow small { display: block; font-size: 10px; color: var(--sub); font-weight: 400; }
        .val .v small { font-size: 11px; font-weight: 500; color: var(--sub); margin-left: 2px; }
        .chip { display: flex; align-items: center; gap: 8px; font-size: 12px; background: var(--well); border: 1px solid var(--line); border-radius: 10px; padding: 7px 10px; }
        .chip .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sub); flex: none; }
        .chip.active .dot { background: var(--accent); }
        .chip b { font-weight: 650; }
        .controls { display: grid; gap: 10px; }
        .row { display: grid; gap: 6px; }
        .row h3 { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: var(--sub); margin: 0; font-weight: 650; }
        .seg { display: flex; flex-wrap: wrap; gap: 6px; }
        button { font: inherit; font-size: 12px; color: var(--primary-text-color, #161b26); background: var(--well); border: 1px solid var(--line); border-radius: 9px; padding: 6px 10px; cursor: pointer; min-height: 34px; }
        button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        button[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
        button:disabled { opacity: .5; cursor: default; }
        .slider { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: center; font-size: 12px; }
        input[type="range"] { width: 100%; accent-color: var(--accent); min-width: 0; }
        output { font-variant-numeric: tabular-nums; font-weight: 650; min-width: 44px; text-align: right; }
        .carbox { display: grid; gap: 6px; justify-items: center; }
        .carwrap { position: relative; width: 100%; max-width: 320px; display: grid; justify-items: center; }
        .carimg { width: 100%; height: auto; display: block; transition: opacity .3s, filter .3s; }
        .carimg.dim { opacity: .4; filter: grayscale(.7); }
        .carsym { display: grid; place-items: center; width: 100%; aspect-ratio: 16 / 9; color: var(--secondary-text-color, var(--sub)); --mdc-icon-size: 88px; transition: opacity .3s, color .3s; }
        .carsym.dim { opacity: .4; }
        .carwrap[data-kind] .carsym { color: var(--c); }
        .carwrap[data-style="glow"] .carsym { filter: drop-shadow(0 6px 12px color-mix(in srgb, var(--c) 45%, transparent)); }
        .carhud { display: flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; width: 100%; margin: 8px auto 0; font-size: 12px; font-weight: 600; color: var(--primary-text-color, #161b26); }
        .hud-icon { flex: none; width: 14px; height: 14px; color: var(--c); }
        .hud-icon svg { width: 14px; height: 14px; display: block; }
        .hud-title { hyphens: auto; }
        .cs { display: none; }
        .carwrap[data-style="badge"] .cs-badge { display: grid; position: absolute; right: 8%; bottom: 16%; width: 34px; height: 34px; border-radius: 50%; place-items: center; background: var(--card-background-color, #fff); color: var(--c); box-shadow: 0 0 0 2px var(--c), 0 0 12px color-mix(in srgb, var(--c) 60%, transparent); }
        .cs-badge svg { width: 18px; height: 18px; display: block; }
        .carwrap[data-style="flow"] .cs-flow { display: block; position: relative; width: 84%; height: 16px; margin-top: 2px; }
        .cs-flow .track { position: absolute; left: 0; right: 0; top: 50%; height: 3px; margin-top: -1.5px; border-radius: 3px; background: color-mix(in srgb, var(--c) 22%, transparent); }
        .cs-flow i { position: absolute; top: 50%; width: 7px; height: 7px; margin-top: -3.5px; border-radius: 50%; background: var(--c); box-shadow: 0 0 8px var(--c); opacity: 0; }
        .carwrap[data-kind="pvcharge"] .cs-flow i, .carwrap[data-kind="charge"] .cs-flow i { animation: csflow 1.6s linear infinite; }
        .carwrap[data-kind="wait"] .cs-flow i { animation: csflow 3.2s linear infinite; }
        .carwrap[data-kind="plug"] .cs-flow i:first-of-type { opacity: 1; left: 50%; }
        .cs-flow i:nth-of-type(2) { animation-delay: -.53s !important; }
        .cs-flow i:nth-of-type(3) { animation-delay: -1.06s !important; }
        @keyframes csflow { from { left: 0; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } to { left: 100%; opacity: 0; } }
        .carwrap[data-style="diagram"] .cs-diagram { display: flex; align-items: center; justify-content: space-between; gap: 4px; width: 84%; margin-top: 4px; }
        .cs-diagram .node { flex: none; width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: rgba(127, 127, 127, .12); color: var(--sub, #6b7280); }
        .cs-diagram .node svg { width: 20px; height: 20px; display: block; }
        .carwrap[data-kind] .cs-diagram .node.car { background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--c); }
        .carwrap[data-kind="pvcharge"] .cs-diagram .node.sun, .carwrap[data-kind="wait"] .cs-diagram .node.sun { background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--c); }
        .carwrap[data-kind="charge"] .cs-diagram .node.wb, .carwrap[data-kind="pvcharge"] .cs-diagram .node.wb, .carwrap[data-kind="plug"] .cs-diagram .node.wb { background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--c); }
        .cs-diagram .link { flex: 1; position: relative; height: 2px; border-radius: 2px; background: rgba(127, 127, 127, .25); overflow: hidden; }
        .cs-diagram .link i { position: absolute; top: -2px; width: 6px; height: 6px; border-radius: 50%; background: var(--c); opacity: 0; }
        .carwrap[data-kind="pvcharge"] .cs-diagram .link i, .carwrap[data-kind="charge"] .cs-diagram .link i { opacity: 1; animation: csdia 1.4s linear infinite; }
        .cs-diagram .link i:nth-of-type(1) { animation-delay: -.7s; }
        @keyframes csdia { from { left: -10%; } to { left: 110%; } }
        .carwrap[data-style="glow"] .carimg { filter: drop-shadow(0 6px 12px color-mix(in srgb, var(--c) 45%, transparent)); }
        @keyframes carpulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
        .carname { font-size: 12px; color: var(--sub); }
        .msg { color: var(--sub); font-size: 11px; }
        .mode-btn { cursor: pointer; }
        .mode-btn.off { cursor: default; opacity: .5; }
        .mode-btn:focus { outline: none; }
        .mode-btn:focus-visible .ring { stroke: #4d9bff; }
        .mode-btn.active .ring { stroke: #4d9bff; stroke-width: 1.6; }
      </style>
      <div class="card" part="card">
        <div class="hero">
        <div class="device">${shape}</div>
        <div class="side">
          <div class="carbox" id="carBox" hidden>
            <div class="carwrap" id="carWrap" data-style="flow">
              <img class="carimg" id="carImg" alt="">
              <div class="carsym" id="carSym" hidden><ha-icon icon="${VEHICLE_ICON}"></ha-icon></div>
              <div class="cs cs-badge" id="csBadge"></div>
              <div class="cs cs-flow"><span class="track"></span><i></i><i></i><i></i></div>
              <div class="cs cs-diagram">
                <span class="node sun"><svg viewBox="-10 -10 20 20" aria-hidden="true"><circle r="3.6" fill="currentColor"/><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M0 -6.5 V-8.5 M0 6.5 V8.5 M-6.5 0 H-8.5 M6.5 0 H8.5 M-4.6 -4.6 L-6 -6 M4.6 4.6 L6 6 M-4.6 4.6 L-6 6 M4.6 -4.6 L6 -6"/></g></svg></span>
                <span class="link"><i></i></span>
                <span class="node wb"><svg viewBox="-10 -10 20 20" aria-hidden="true"><rect x="-4.5" y="-7" width="9" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M-1.5 -2.5 L0.5 0.5 H-0.5 L1.5 3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg></span>
                <span class="link"><i></i></span>
                <span class="node car"><svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M-8 2 L-6 -3 H6 L8 2 V5 H-8 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="-4.5" cy="5.5" r="1.4" fill="currentColor"/><circle cx="4.5" cy="5.5" r="1.4" fill="currentColor"/></svg></span>
              </div>
              <div class="carhud" id="carBadge" hidden></div>
            </div>
            <div class="carname" id="carName"></div>
          </div>
        <div class="panel">
          <div id="statusBox" hidden>
            <div class="state" id="state">-</div>
            <div class="sub" id="sub"></div>
            <div class="err" id="errMsg"></div>
          </div>
          <div class="values" id="valuesBox" hidden>
            <div class="valhead" id="valHead" hidden></div>
            <div class="val"><div class="k">Ladestrom</div><div class="v" id="vA">-</div></div>
            <div class="val"><div class="k">Leistung</div><div class="v" id="vW">-</div></div>
            <div class="val"><div class="k">Energie seit Anstecken</div><div class="v" id="vS">-</div></div>
            <div class="val"><div class="k">Gesamtenergie</div><div class="v" id="vT">-</div></div>
            <div class="val" id="valChip" hidden><div class="k">Gesamt mit diesem Chip</div><div class="v" id="vC">-</div></div>
          </div>
          <div class="chip" id="chipBox" hidden><span class="dot"></span><span id="chipText">Kein Chip aktiv</span></div>
          <div class="controls" id="controlsBox" hidden>
            <div class="row" id="modeRow" hidden>
              <h3>Lademodus</h3>
              <div class="seg" id="modes" role="group" aria-label="Lademodus"></div>
            </div>
            <div class="row">
              <h3>Ladestrom</h3>
              <div class="slider">
                <span class="msg">6 A</span>
                <input type="range" id="amp" min="6" max="${Number(c.max_current)}" step="1" aria-label="Ladestrom in Ampere">
                <output id="ampOut" for="amp">-</output>
              </div>
            </div>
          </div>
          <div class="msg" id="discoverMsg"></div>
        </div>
        <div class="logbox" id="logBox" hidden><h3>Ladeprotokoll (Gesamt pro Fahrzeug)</h3><div id="logRows"></div></div>
        </div>
        </div>
      </div>`;

    const $ = (id) => this.shadowRoot.getElementById(id);
    this._els = {
      statusBox: $('statusBox'), state: $('state'), sub: $('sub'), errMsg: $('errMsg'),
      valuesBox: $('valuesBox'), vA: $('vA'), vW: $('vW'), vS: $('vS'), vT: $('vT'),
      chipBox: $('chipBox'), chipText: $('chipText'),
      controlsBox: $('controlsBox'), amp: $('amp'), ampOut: $('ampOut'),
      modeRow: $('modeRow'), modes: $('modes'), discoverMsg: $('discoverMsg'), disp: $('disp'),
      carBox: $('carBox'), carImg: $('carImg'), carBadge: $('carBadge'), carName: $('carName'),
      carWrap: $('carWrap'), csBadge: $('csBadge'), carSym: $('carSym'),
      logBox: $('logBox'), logRows: $('logRows'),
      valHead: $('valHead'), valChip: $('valChip'), vC: $('vC'),
    };

    this._els.amp.addEventListener('input', () => {
      this._pendingAmp = Number(this._els.amp.value);
      this._els.ampOut.textContent = this._els.amp.value + ' A';
    });
    this._els.amp.addEventListener('change', () => {
      const value = Number(this._els.amp.value);
      this._pendingAmp = null;
      if (this._config.demo) { this._demoAmp = value; this._update(); return; }
      const id = this._ent(KEYS.amp);
      if (id) this._hass?.callService('number', 'set_value', { entity_id: id, value });
    });

    this._ledEls = Array.from(this.shadowRoot.getElementById('led')?.children || []);
    this._modeBtns = Array.from(this.shadowRoot.querySelectorAll('.mode-btn'));
    const press = (btn) => {
      if (this._config.demo) { this._demoMode = btn.dataset.opt; this._update(); return; }
      const id = this._ent(KEYS.mode);
      if (!this._hass) return;
      if (!id) {
        const msg = 'Lademodus-Entität nicht gefunden. Im Editor unter "Entitäten manuell angeben" den Lademodus eintragen.';
        console.warn('[Fronius Card by Lutarym] ' + msg);
        this._setNotice(msg);
        return;
      }
      Promise.resolve(this._hass.callService('select', 'select_option', { entity_id: id, option: btn.dataset.opt }))
        .catch((e) => this._setNotice('Umschalten fehlgeschlagen: ' + (e?.message || e)));
    };
    this._modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => press(btn));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(btn); }
      });
    });
    this._built = true;
  }

  // Wattpilot Go / Home: weißes Gehäuse, Ring als Bogen rechts am Stecker
  _homeShape() {
    const n = 10, cx = 98, cy = 238, rr = 72;
    const dots = [];
    for (let i = 0; i < n; i++) {
      const rad = (i / (n - 1)) * 85 * Math.PI / 180;
      const x = cx + rr * Math.sin(rad), y = cy - rr * Math.cos(rad);
      dots.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.4"/>`);
    }
    return `<svg viewBox="-4 -28 208 366" role="img" aria-label="Fronius Wattpilot Go / Home">
      <defs>
        <linearGradient id="hBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef0f3"/><stop offset="1" stop-color="#d8dce2"/></linearGradient>
        <radialGradient id="hSock" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#2b2f36"/><stop offset="1" stop-color="#050608"/></radialGradient>
        <radialGradient id="hBtn" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#666c76"/><stop offset="1" stop-color="#2f343b"/></radialGradient>
        <filter id="hGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="100" cy="334" rx="70" ry="4" fill="#000" opacity=".25"/>
      <rect x="80" y="-24" width="40" height="28" rx="6" fill="#1b1e24"/>
      <rect x="0" y="0" width="200" height="330" rx="80" fill="url(#hBody)"/>
      <rect x=".5" y=".5" width="199" height="329" rx="79.5" fill="none" stroke="#000" stroke-opacity=".12"/>
      <ellipse cx="100" cy="60" rx="42" ry="11" fill="#d7262e"/>
      <text x="100" y="64.5" text-anchor="middle" font-size="12" font-style="italic" font-weight="700" fill="#ffffff" font-family="system-ui, sans-serif">Fronius</text>
      <g transform="translate(100 102)" fill="none" stroke="#3a3f47" stroke-width="1.6" stroke-linecap="round"><circle r="2"/><path d="M-6 -4 Q-8 0 -6 4"/><path d="M6 -4 Q8 0 6 4"/><path d="M-10 -8 Q-14 0 -10 8"/><path d="M10 -8 Q14 0 10 8"/></g>
      <circle cx="31" cy="165" r="16" fill="url(#hBtn)"/>
      <g class="mode-btn" data-opt="eco" role="button" tabindex="0" aria-label="Eco" transform="translate(98 156)"><circle r="9" fill="transparent"/><path d="M-4 3 C-5 -2 -1 -5 4 -5 C4 0 1 4 -4 3 Z M-4 3 L1 -1" fill="none" stroke="#3a3f47" stroke-width="1.1"/><circle class="ind" cy="-10" r="1.6" fill="#ffffff" stroke="#3a3f47" stroke-width=".4" opacity="0"/></g>
      <g class="mode-btn" data-opt="nexttrip" role="button" tabindex="0" aria-label="Next Trip" transform="translate(114 156)"><circle r="9" fill="transparent"/><circle r="4.5" fill="none" stroke="#3a3f47" stroke-width="1.1"/><path d="M0 -2.5 V0 L2 1.2" fill="none" stroke="#3a3f47" stroke-width="1.1"/><circle class="ind" cy="-10" r="1.6" fill="#ffffff" stroke="#3a3f47" stroke-width=".4" opacity="0"/></g>
      <text x="133" y="160" font-size="12" font-weight="700" fill="#2a2f37" font-family="system-ui, sans-serif">Wattpilot</text>
      <circle cx="98" cy="238" r="68" fill="#15181d"/>
      <circle cx="98" cy="238" r="58" fill="url(#hSock)"/>
      <rect x="84" y="176" width="28" height="7" rx="3" fill="#0b0d10"/>
      <g id="led" filter="url(#hGlow)" fill="#c9ced6">${dots.join('')}</g>
    </svg>`;
  }

  // Wattpilot Flex Home und Flex Pro: Ring mit Segmenten, drei Symbole, Anzeige
  _flexShape(dark) {
    const P = dark
      ? { body: ['#4a4f57', '#3a3e46', '#2a2d33'], face: ['#3c4149', '#2a2e35'], ring: '#353a42', txt: '#e9edf3', sub: '#9aa2ad', logo: '#c9ced6' }
      : { body: ['#eceef2', '#dfe2e7', '#cdd2d9'], face: ['#f5f6f8', '#e4e7ec'], ring: '#d3d8df', txt: '#2a2f37', sub: '#6b7280', logo: '#8a909a' };
    const n = 48;
    const pt = (a, r) => { const t = (a - 90) * Math.PI / 180; return [100 + r * Math.cos(t), 206 + r * Math.sin(t)]; };
    const segs = [];
    for (let i = 0; i < n; i++) {
      const p0 = pt(i * 7.5 + 0.9, 70), p1 = pt((i + 1) * 7.5 - 0.9, 70);
      segs.push(`<path d="M${p0[0].toFixed(2)} ${p0[1].toFixed(2)} A70 70 0 0 1 ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}" fill="none" stroke="${P.ring}" stroke-width="6" stroke-linecap="round"/>`);
    }
    return `<svg viewBox="-4 -4 208 338" role="img" aria-label="Fronius Wattpilot ${dark ? 'Flex Pro' : 'Flex Home'}">
      <defs>
        <linearGradient id="fBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.body[0]}"/><stop offset=".55" stop-color="${P.body[1]}"/><stop offset="1" stop-color="${P.body[2]}"/></linearGradient>
        <radialGradient id="fFace" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="${P.face[0]}"/><stop offset="1" stop-color="${P.face[1]}"/></radialGradient>
        <filter id="fGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <ellipse cx="100" cy="334" rx="74" ry="4" fill="#000" opacity=".25"/>
      <rect x="0" y="0" width="200" height="330" rx="22" fill="url(#fBody)"/>
      <rect x=".5" y=".5" width="199" height="329" rx="21.5" fill="none" stroke="#000" stroke-opacity=".15"/>
      <ellipse cx="100" cy="60" rx="36" ry="9" fill="none" stroke="${P.logo}" stroke-width="1.4"/>
      <text x="100" y="63.5" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="${P.logo}" font-family="system-ui, sans-serif">Fronius</text>
      <circle cx="100" cy="206" r="62" fill="url(#fFace)"/>
      <g id="led" filter="url(#fGlow)">${segs.join('')}</g>
      <g transform="translate(100 176) scale(.9)" fill="none" stroke="${P.txt}" stroke-width="1.6" stroke-linecap="round"><circle r="2"/><path d="M-6 -4 Q-8 0 -6 4"/><path d="M6 -4 Q8 0 6 4"/><path d="M-10 -8 Q-14 0 -10 8"/><path d="M10 -8 Q14 0 10 8"/></g>
      <g class="mode-btn" data-opt="standard" role="button" tabindex="0" aria-label="Standard" transform="translate(78 210)"><circle r="11" fill="transparent"/><circle class="ring" r="8" fill="none" stroke="${P.sub}" stroke-width="1"/><path d="M1 -5 L-3 1 H0 L-1 5 L3 -1 H0 Z" fill="${P.txt}"/><circle class="ind" cy="-14" r="1.8" fill="#ffffff" stroke="#3a3f47" stroke-width=".4" opacity="0"/></g>
      <g class="mode-btn" data-opt="eco" role="button" tabindex="0" aria-label="Eco" transform="translate(100 210)"><circle r="11" fill="transparent"/><circle class="ring" r="8" fill="none" stroke="${P.sub}" stroke-width="1"/><path d="M-4 3 C-5 -2 -1 -5 4 -5 C4 0 1 4 -4 3 Z M-4 3 L1 -1" fill="none" stroke="${P.txt}" stroke-width="1.1" stroke-linejoin="round"/><circle class="ind" cy="-14" r="1.8" fill="#ffffff" stroke="#3a3f47" stroke-width=".4" opacity="0"/></g>
      <g class="mode-btn" data-opt="nexttrip" role="button" tabindex="0" aria-label="Next Trip" transform="translate(122 210)"><circle r="11" fill="transparent"/><circle class="ring" r="8" fill="none" stroke="${P.sub}" stroke-width="1"/><circle r="4" fill="none" stroke="${P.txt}" stroke-width="1"/><path d="M0 -2.5 V0 L2 1.2" fill="none" stroke="${P.txt}" stroke-width="1" stroke-linecap="round"/><circle class="ind" cy="-14" r="1.8" fill="#ffffff" stroke="#3a3f47" stroke-width=".4" opacity="0"/></g>
      <text id="disp" x="121" y="243" text-anchor="middle" font-size="16" font-weight="700" fill="${P.txt}" font-family="ui-monospace, Menlo, Consolas, monospace">-</text>
      <text x="94" y="252" font-size="5" fill="${P.sub}" font-family="system-ui, sans-serif">Session kWh</text>
      <text x="94" y="257" font-size="5" fill="${P.sub}" font-family="system-ui, sans-serif">Total kWh</text>
      <text x="94" y="262" font-size="5" fill="${P.sub}" font-family="system-ui, sans-serif">Power kW</text>
    </svg>`;
  }

  // ---------- Anzeige aktualisieren ----------

  _update() {
    if (!this._config || !this._built) return;
    if (!this._hass && !this._config.demo) return;
    const c = this._config;
    const r = c.demo ? this._demoRead() : this._read();
    this._readings = r;
    const els = this._els;
    const lang = this._hass?.language || 'de';
    const fmt = (v, d) => (v === null || v === undefined) ? '-' : v.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d });

    els.statusBox.hidden = !c.show_status;
    els.valuesBox.hidden = !c.show_values;
    els.chipBox.hidden = !c.show_chip;
    els.controlsBox.hidden = !c.show_controls;
    this._updateCar(r);
    const cardList = (Array.isArray(r.cards) ? r.cards : []).filter(isKnownChip);
    const active = r.activeCard;
    const activeVeh = active ? this._chipVehicle(active.index) : null;
    els.logBox.hidden = !(c.show_log && cardList.length);
    if (!els.logBox.hidden) {
      const groups = new Map();
      cardList.forEach((k) => {
        const veh = this._chipVehicle(k.index);
        const key = veh ? 'v:' + veh : 'c:' + k.index;
        if (!groups.has(key)) groups.set(key, { title: veh ? VEHICLES[veh].name : (k.name || 'Chip ' + k.index), veh, chips: [], energy: 0, act: false, last: [] });
        const g = groups.get(key);
        g.chips.push(k.name || 'Chip ' + k.index);
        g.energy += k.energy;
        if (typeof k.last === 'number') g.last.push(k.last);
        if (active && active.index === k.index) g.act = true;
      });
      els.logRows.innerHTML = [...groups.values()].sort((x, y) => y.energy - x.energy).map((g) =>
        `<div class="logrow${g.act ? ' act' : ''}"><span>${escapeHtml(g.title)}<small>${escapeHtml([g.veh ? 'Chip: ' + g.chips.join(', ') : '', g.chips.length === 1 && g.last.length === 1 ? `letzte Ladung ${fmt(g.last[0] / 1000, 1)} kWh` : ''].filter(Boolean).join(', '))}</small></span><span>${fmt(g.energy / 1000, 2)} kWh</span></div>`
      ).join('');
    }

    // Werte dem Fahrzeug des vorgehaltenen Chips zuordnen
    els.valHead.hidden = !active;
    els.valChip.hidden = !active;
    if (active) {
      const chipName = active.name || 'Chip ' + active.index;
      const who = activeVeh ? VEHICLES[activeVeh].name : chipName;
      els.valHead.innerHTML = `Werte für ${escapeHtml(who)}<small>${activeVeh ? 'Chip ' + escapeHtml(chipName) : 'Chip ' + active.index}</small>`;
      els.vC.innerHTML = `${fmt(active.energy / 1000, 2)}<small>kWh</small>`;
    }

    // Status: Fehler hat Vorrang, sonst der Fahrzeugstatus
    if (r.hasError) els.state.textContent = 'Fehler';
    else els.state.textContent = r.car ? (CAR_LABEL[r.car] || r.car) : '-';
    els.sub.textContent = r.statusKey ? (MODEL_STATUS_LABEL[r.statusKey] || r.statusKey) : '';
    els.errMsg.textContent = r.hasError ? 'Fehler: ' + (ERR_LABEL[r.errKey] || r.errKey || '') : '';

    els.vA.innerHTML = (r.charging && r.amp !== null) ? `${fmt(r.amp, 0)}<small>A</small>` : '-';
    els.vW.innerHTML = r.powerKw !== null ? `${fmt(r.powerKw, 2)}<small>kW</small>` : '-';
    els.vS.innerHTML = r.session !== null ? `${fmt(r.session, 1)}<small>kWh</small>` : '-';
    els.vT.innerHTML = r.total !== null ? `${fmt(r.total, 1)}<small>kWh</small>` : '-';
    if (els.disp) els.disp.textContent = r.powerKw !== null ? fmt(r.powerKw, 1) : '-';

    // Chip: aktive Karte aus trx
    if (r.activeCard) {
      const e = r.activeCard.energy;
      const eTxt = typeof e === 'number' ? ` (${fmt(e / 1000, 2)} kWh)` : '';
      els.chipBox.classList.add('active');
      const vName = activeVeh ? ', ' + VEHICLES[activeVeh].name : '';
      els.chipText.innerHTML = `Chip: <b>${escapeHtml(r.activeCard.name || 'Chip ' + r.activeCard.index)}</b>${eTxt}${escapeHtml(vName)}`;
    } else {
      els.chipBox.classList.remove('active');
      els.chipText.textContent = r.cardCount ? `Kein Chip aktiv (${r.cardCount} registriert)` : 'Kein Chip aktiv';
    }

    // Ladestrom-Regler
    const cur = r.amp ?? Number(c.max_current);
    if (this._pendingAmp === null) {
      els.amp.max = r.maxA;
      els.amp.value = Math.min(cur, r.maxA);
      els.ampOut.textContent = Math.round(cur) + ' A';
    }
    els.amp.disabled = !r.connected || (!c.demo && !this._ent(KEYS.amp));

    // Lademodus: Optionen aus der Entität, Beschriftung auf Deutsch
    if ((c.demo || this._ent(KEYS.mode)) && r.modeOptions.length) {
      els.modeRow.hidden = false;
      const sig = r.modeOptions.join('|');
      if (els.modes.dataset.opts !== sig) {
        els.modes.dataset.opts = sig;
        els.modes.innerHTML = '';
        r.modeOptions.forEach((opt) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = LMO_LABEL[opt] || opt;
          b.dataset.opt = opt;
          b.addEventListener('click', () => {
            this._hass.callService('select', 'select_option', { entity_id: this._ent(KEYS.mode), option: opt });
          });
          els.modes.appendChild(b);
        });
      }
      els.modes.querySelectorAll('button').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.opt === r.mode ? 'true' : 'false');
      });
    } else {
      els.modeRow.hidden = true;
    }

    const hasMode = !!this._ent(KEYS.mode) || !!c.demo;
    (this._modeBtns || []).forEach((btn) => {
      const active = btn.dataset.opt === r.mode;
      btn.classList.toggle('active', active);
      btn.classList.toggle('off', !hasMode);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    els.discoverMsg.textContent = this._notice || (c.demo ? 'Demo-Modus: alle Werte sind simuliert.' : (this._discoverMsg || ''));
  }

  // Aussehen eines Chips: eigenes Foto, gewähltes Foto, Foto am Chipnamen, sonst Symbol.
  // model ist das erkannte oder gewählte Modell (VW e-up, BYD Dolphin) oder null.
  _chipLook(index) {
    const c = this._config;
    const pick = c['chip_' + index];
    let model = null;
    if (pick && VEHICLES[pick]) model = pick;
    else if (!pick || pick === 'auto') model = vehicleFromName(this._chipNames ? this._chipNames.get(index) : CHIP_NAMES[index - 1]);
    const own = safeImageUrl(c['chip_' + index + '_image']);
    const bad = this._badImages || new Set();
    if (own && !bad.has(own)) return { model, src: own };
    if (model) return { model, src: VEHICLES[model].src };
    return { model: null, src: null };
  }

  // Modell eines Chips (für Protokoll und Texte), null wenn keins
  _chipVehicle(index) {
    return this._chipLook(index).model;
  }

  // Fahrzeugfoto mit Statusabzeichen
  _updateCar(r) {
    const els = this._els;
    const c = this._config;
    // Aktiver Chip ist das Fahrzeug. Ohne aktiven Chip das Fahrzeug aus dem Editor.
    const chip = r.activeCard;
    let src = null;
    let name = '';
    if (chip) {
      const look = this._chipLook(chip.index);
      const chipName = chip.name || 'Chip ' + chip.index;
      src = look.src;
      name = look.model ? `${VEHICLES[look.model].name}, Chip ${chipName}` : chipName;
    } else if (VEHICLES[c.vehicle]) {
      src = VEHICLES[c.vehicle].src;
      name = VEHICLES[c.vehicle].name;
    }
    const show = !!(chip || src);
    els.carBox.hidden = !(c.show_car && show);
    if (!show) return;

    // Eigenes Foto lässt sich nicht laden: dann das Symbol zeigen
    if (!els.carImg._lutErr) {
      els.carImg._lutErr = true;
      els.carImg.addEventListener('error', () => {
        const bad = els.carImg.getAttribute('src');
        if (!bad || bad.startsWith('data:')) return;
        (this._badImages = this._badImages || new Set()).add(bad);
        console.warn(`[${CARD_TAG}] Foto nicht gefunden: ${bad}`);
        this._update();
      });
    }
    els.carImg.hidden = !src;
    els.carSym.hidden = !!src;
    if (src && els.carImg.getAttribute('src') !== src) els.carImg.src = src;
    els.carName.textContent = name;

    let kind, text, color, fg;
    if (r.hasError) { kind = 'err'; text = 'Fehler'; color = '#d7262e'; fg = '#fff'; }
    else if (r.complete) { kind = 'done'; text = 'Ladung abgeschlossen'; color = '#43c77f'; fg = '#fff'; }
    else if (r.charging && r.statusKey === 'chargingbecausepvsurplus') { kind = 'pvcharge'; text = 'Lädt mit PV-Überschuss'; color = '#f4c94a'; fg = '#161b26'; }
    else if (r.charging) { kind = 'charge'; text = 'Lädt'; color = '#43c77f'; fg = '#fff'; }
    else if (r.car === 'waitcar' && r.mode === 'eco') { kind = 'wait'; text = 'Wartet auf PV-Überschuss'; color = '#f4c94a'; fg = '#161b26'; }
    else if (r.car === 'waitcar') { kind = 'plug'; text = 'Angesteckt, wartet'; color = '#4d9bff'; fg = '#fff'; }
    else { kind = 'idle'; text = 'Kein Fahrzeug'; color = null; fg = null; }

    els.carImg.classList.toggle('dim', kind === 'idle');
    els.carSym.classList.toggle('dim', kind === 'idle');
    const GLYPH = {
      plug: '<rect x="-5" y="-3" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M-2.5 -3 V-6.5 M2.5 -3 V-6.5 M0 4 V7" stroke="currentColor" stroke-width="1.8"/>',
      wait: '<circle r="3.2" fill="currentColor"/><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M0 -6 V-7.8 M0 6 V7.8 M-6 0 H-7.8 M6 0 H7.8"/></g>',
      pvcharge: '<path d="M1.6 -7 L-4 1.4 H0 L-1.6 7 L4 -1.4 H0 Z" fill="currentColor"/>',
      charge: '<path d="M1.6 -7 L-4 1.4 H0 L-1.6 7 L4 -1.4 H0 Z" fill="currentColor"/>',
      done: '<path d="M-4.5 0 L-1.5 3 L4.5 -3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      err: '<path d="M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    };
    const wrap = els.carWrap;
    wrap.dataset.style = c.car_style || 'flow';
    if (kind === 'idle') { delete wrap.dataset.kind; }
    else { wrap.dataset.kind = kind; }
    wrap.style.setProperty('--c', color || '#4d9bff');
    els.csBadge.innerHTML = `<svg viewBox="-10 -10 20 20" aria-hidden="true">${GLYPH[kind] || ''}</svg>`;
    els.carBadge.hidden = kind === 'idle';
    if (kind !== 'idle') {
      els.carBadge.title = text;
      els.carBadge.innerHTML = `
        <span class="hud-icon"><svg viewBox="-10 -10 20 20" aria-hidden="true">${GLYPH[kind] || ''}</svg></span>
        <span class="hud-title" lang="de">${escapeHtml(text)}</span>`;
    }
  }

  // ---------- LED-Animation ----------

  _loop(now) {
    this._raf = requestAnimationFrame(this._loop);
    if (!this._ledEls.length || !this._readings) return;
    this._paint(now);
  }

  _paint(now) {
    const r = this._readings;
    const n = this._ledEls.length;
    const isHome = this._config.model === 'home';
    const off = this._offColor;
    const lit = r.connected ? Math.round(n * (r.amp ?? 0) / Math.max(1, r.maxA)) : 0;

    let kind = 'idle';
    if (now - this._startAt < RAINBOW_MS) kind = 'rainbow';
    else if (r.hasError) kind = 'flash';
    else if (r.complete) kind = 'done';
    else if (r.charging) kind = 'chase';
    else if (r.connected) kind = 'ready';

    // Laden mit PV-Überschuss erkennt die Karte am Gerätestatus, sonst zählt led_source
    const pvCharging = r.statusKey === 'chargingbecausepvsurplus';
    const chargeColor = pvCharging ? COLORS.yellow : (LED_SOURCE_COLOR[this._config.led_source] || COLORS.yellow);
    const flashOn = Math.floor(now / FLASH_MS) % 2 === 0;
    const runPos = (now / 1000 * CHASE_PER_SEC) % n;

    const modeBlinkOn = Math.floor(now / FLASH_MS) % 2 === 0;
    (this._modeBtns || []).forEach((btn) => {
      const ind = btn.querySelector('.ind');
      if (!ind) return;
      const active = btn.dataset.opt === r.mode;
      let op = 0;
      if (active) op = btn.dataset.opt === 'standard' ? 1 : (modeBlinkOn ? 1 : 0.15);
      ind.setAttribute('opacity', String(op));
    });

    this._ledEls.forEach((e, i) => {
      let c;
      if (kind === 'rainbow') {
        c = `hsl(${Math.round(((i / n) * 360 + now / 8) % 360)}, 90%, 58%)`;
      } else if (kind === 'flash') {
        const top = isHome ? true : (i < 4 || i >= n - 4);
        c = top && flashOn ? COLORS.red : off;
      } else if (kind === 'done') {
        c = COLORS.green;
      } else if (kind === 'chase') {
        if (i < lit) c = chargeColor;
        else {
          let d = Math.abs(i - runPos); d = Math.min(d, n - d);
          c = d < 1.6 ? '#7d8592' : off;
        }
      } else if (kind === 'ready') {
        c = i < lit ? COLORS.blue : off;
      } else {
        c = off;
      }
      if (isHome) e.setAttribute('fill', c);
      else e.setAttribute('stroke', c);
    });
  }
}

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, FroniusCardByLutarym);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TAG)) {
  window.customCards.push({
    type: CARD_TAG,
    name: 'Fronius Card by Lutarym',
    description: 'Wallbox-Grafik des Fronius Wattpilot mit animiertem LED-Ring. Zusatzinformationen sind im Editor zuschaltbar.',
    preview: false,
  });
}

console.info(
  '%c FRONIUS-CARD-BY-LUTARYM %c v' + CARD_VERSION + ' ',
  'color: #fff; background: #0a6c86; font-weight: 700;',
  'color: #0a6c86; background: #e6f4f8; font-weight: 700;'
);
