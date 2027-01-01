/*
 * Fronius Card by Lutarym
 * Lovelace-Karte für den Fronius Wattpilot (Integration: fronius_wattpilot_lutarym)
 * Version: 1.5.0
 * Lizenz: MIT
 */
// ---------- Sprachen ----------
// Die deutschen Texte stehen im Code und sind zugleich die Schlüssel in TEXTS.
// Reihenfolge der Übersetzungen: Englisch, Französisch, Japanisch.
// Maßgeblich ist die Sprache in Home Assistant, für alle übrigen gilt Englisch.
const TEXT_LANGS = ['en', 'fr', 'ja'];
const TEXTS = {
  'Go / Home (weiß)': ['Go / Home (white)', 'Go / Home (blanc)', 'Go / Home(白)'],
  'Flex Home (hell)': ['Flex Home (light)', 'Flex Home (clair)', 'Flex Home(ライト)'],
  'Flex Pro (anthrazit)': ['Flex Pro (anthracite)', 'Flex Pro (anthracite)', 'Flex Pro(アンスラサイト)'],
  'Unbekannt oder Fehler': ['Unknown or error', 'Inconnu ou erreur', '不明またはエラー'],
  'Kein Fahrzeug': ['No car', 'Aucun véhicule', '車両なし'],
  'Lädt': ['Charging', 'En charge', '充電中'],
  'Angesteckt, wartet': ['Connected, waiting', 'Branché, en attente', '接続済み、待機中'],
  'Ladung abgeschlossen': ['Charging complete', 'Charge terminée', '充電完了'],
  'Fehler': ['Error', 'Erreur', 'エラー'],
  'Standard': ['Standard', 'Standard', '標準'],
  'Eco Mode': ['Eco Mode', 'Mode Eco', 'エコモード'],
  'Next Trip Mode': ['Next Trip Mode', 'Mode Next Trip', 'ネクストトリップモード'],
  'Kein Laden, keine Ladesteuerungsdaten': ['Not charging, no charge control data', 'Pas de charge, aucune donnée de commande', '充電していません、充電制御データなし'],
  'Kein Laden wegen Übertemperatur': ['Not charging due to overtemperature', 'Pas de charge, surchauffe', '過熱のため充電していません'],
  'Kein Laden, Freigabe fehlt': ['Not charging, waiting for access', 'Pas de charge, autorisation manquante', '充電していません、アクセス許可待ち'],
  'Laden erzwungen': ['Charging, forced on', 'Charge forcée', '充電中、強制オン'],
  'Laden unterbunden': ['Not charging, forced off', 'Charge bloquée', '充電していません、強制オフ'],
  'Kein Laden wegen Zeitplan': ['Not charging due to schedule', 'Pas de charge, selon le planning', 'スケジュールにより充電していません'],
  'Kein Laden, Energiegrenze erreicht': ['Not charging, energy limit reached', 'Pas de charge, limite d’énergie atteinte', '充電していません、電力量の上限に到達'],
  'Laden wegen niedrigem Strompreis': ['Charging, low electricity price', 'Charge, prix de l’électricité bas', '充電中、電気料金が安い'],
  'Laden, Testladung': ['Charging, test charge', 'Charge, charge d’essai', '充電中、テスト充電'],
  'Laden, Zeit reicht nicht': ['Charging, not enough time', 'Charge, temps insuffisant', '充電中、時間不足'],
  'Laden bis zum automatischen Stopp': ['Charging until automatic stop', 'Charge jusqu’à l’arrêt automatique', '自動停止まで充電中'],
  'Laden, keine Uhrzeit vorhanden': ['Charging, no clock available', 'Charge, heure non disponible', '充電中、時刻情報なし'],
  'Laden mit PV-Überschuss': ['Charging on PV surplus', 'Charge avec surplus PV', 'PV余剰で充電中'],
  'Laden im Rückfallbetrieb': ['Charging, fallback mode', 'Charge en mode de secours', '充電中、フォールバックモード'],
  'Laden im Rückfallbetrieb mit Zeitplan': ['Charging, fallback with schedule', 'Charge en mode de secours avec planning', '充電中、スケジュール付きフォールバック'],
  'Laden im Standard-Rückfallbetrieb': ['Charging, default fallback', 'Charge en mode de secours par défaut', '充電中、既定のフォールバック'],
  'Kein Laden, Rückfallbetrieb Strompreis': ['Not charging, price fallback mode', 'Pas de charge, mode de secours prix', '充電していません、価格フォールバックモード'],
  'Kein Laden, Rückfall auf Strompreis': ['Not charging, price fallback', 'Pas de charge, repli sur le prix', '充電していません、価格フォールバック'],
  'Kein Laden, Rückfall auf automatischen Stopp': ['Not charging, automatic stop fallback', 'Pas de charge, repli sur l’arrêt automatique', '充電していません、自動停止フォールバック'],
  'Laden zur Fahrzeugkompatibilität': ['Charging for car compatibility', 'Charge pour compatibilité du véhicule', '車両の互換性のため充電中'],
  'Laden, Pause nicht erlaubt': ['Charging, pause not allowed', 'Charge, pause non autorisée', '充電中、休止は許可されていません'],
  'Kein Laden, Abstecken wird simuliert': ['Not charging, unplugging simulated', 'Pas de charge, débranchement simulé', '充電していません、プラグ抜きをシミュレート中'],
  'Kein Laden wegen Phasenumschaltung': ['Not charging, phase switching', 'Pas de charge, changement de phase', '充電していません、相の切り替え中'],
  'Kein Laden, Mindestpause läuft': ['Not charging, minimum pause active', 'Pas de charge, pause minimale en cours', '充電していません、最小休止時間中'],
  'Kein Fehler': ['No error', 'Aucune erreur', 'エラーなし'],
  'Fehlerstrom Wechselstrom': ['Residual current AC', 'Courant résiduel AC', '漏れ電流 AC'],
  'Fehlerstrom Gleichstrom': ['Residual current DC', 'Courant résiduel DC', '漏れ電流 DC'],
  'Phasenfehler': ['Phase error', 'Erreur de phase', '相エラー'],
  'Überspannung': ['Overvoltage', 'Surtension', '過電圧'],
  'Überstrom': ['Overcurrent', 'Surintensité', '過電流'],
  'Diodenfehler': ['Diode error', 'Erreur de diode', 'ダイオードエラー'],
  'Ungültige Kabelkennung': ['Invalid cable coding', 'Codage du câble invalide', '無効なケーブルコード'],
  'Erdung fehlerhaft': ['Invalid ground', 'Mise à la terre défectueuse', '接地不良'],
  'Schütz klemmt': ['Contactor stuck', 'Contacteur bloqué', '接触器の固着'],
  'Schütz zieht nicht an': ['Contactor not engaging', 'Le contacteur ne s’enclenche pas', '接触器が作動しない'],
  'Fehlerstrom unbekannt': ['Residual current unknown', 'Courant résiduel inconnu', '漏れ電流 不明'],
  'Unbekannt': ['Unknown', 'Inconnu', '不明'],
  'Übertemperatur': ['Overtemperature', 'Surchauffe', '過熱'],
  'Keine Kommunikation': ['No communication', 'Aucune communication', '通信なし'],
  'Verriegelung klemmt offen': ['Lock stuck open', 'Verrouillage bloqué ouvert', 'ロックが開いたまま固着'],
  'Verriegelung klemmt geschlossen': ['Lock stuck closed', 'Verrouillage bloqué fermé', 'ロックが閉じたまま固着'],
  'Gelb (PV-Überschuss)': ['Yellow (PV surplus)', 'Jaune (surplus PV)', '黄(PV余剰)'],
  'Grün (Hausspeicher)': ['Green (home battery)', 'Vert (batterie domestique)', '緑(家庭用蓄電池)'],
  'Weiß (Netz)': ['White (grid)', 'Blanc (réseau)', '白(系統)'],
  'Querformat (Fahrzeug rechts neben der Wallbox)': ['Landscape (car to the right of the wallbox)', 'Paysage (véhicule à droite de la borne)', '横向き(車両は充電器の右)'],
  'Hochformat (Fahrzeug unter der Wallbox)': ['Portrait (car below the wallbox)', 'Portrait (véhicule sous la borne)', '縦向き(車両は充電器の下)'],
  'Energiefluss (Punkte laufen zum Auto)': ['Energy flow (dots move to the car)', 'Flux d’énergie (points vers la voiture)', 'エネルギーフロー(点が車両へ移動)'],
  'Symbol am Foto': ['Symbol on the photo', 'Symbole sur la photo', '写真上のアイコン'],
  'Mini-Diagramm Sonne, Wallbox, Auto': ['Mini diagram sun, wallbox, car', 'Mini-schéma soleil, borne, voiture', 'ミニ図 太陽、充電器、車両'],
  'Foto-Glow in Statusfarbe': ['Photo glow in status color', 'Halo de la photo dans la couleur d’état', '状態色の写真グロー'],
  'Keins': ['None', 'Aucun', 'なし'],
  'Automatisch (Foto am Chipnamen, sonst Symbol)': ['Automatic (photo by chip name, otherwise symbol)', 'Automatique (photo selon le nom de la puce, sinon symbole)', '自動(チップ名から写真、なければアイコン)'],
  'Foto VW e-up': ['Photo VW e-up', 'Photo VW e-up', '写真 VW e-up'],
  'Foto BYD Dolphin Surf Comfort': ['Photo BYD Dolphin Surf Comfort', 'Photo BYD Dolphin Surf Comfort', '写真 BYD Dolphin Surf Comfort'],
  'Symbol': ['Symbol', 'Symbole', 'アイコン'],
  'Name': ['Name', 'Nom', '名前'],
  'Demo-Modus (alles simuliert)': ['Demo mode (everything simulated)', 'Mode démo (tout est simulé)', 'デモモード(すべてシミュレーション)'],
  'Fahrzeug ohne aktiven Chip': ['Car without active chip', 'Véhicule sans puce active', '有効なチップがないときの車両'],
  'Darstellung des Ladestatus': ['Charging status display', 'Affichage de l’état de charge', '充電状態の表示方法'],
  'Ausrichtung': ['Orientation', 'Orientation', '向き'],
  'Fahrzeug anzeigen': ['Show car', 'Afficher le véhicule', '車両を表示'],
  'Modell': ['Model', 'Modèle', 'モデル'],
  'Höchstwert Ladestrom (A)': ['Maximum charging current (A)', 'Courant de charge maximal (A)', '充電電流の最大値(A)'],
  'LED-Farbe beim Laden ohne PV-Überschuss': ['LED color when charging without PV surplus', 'Couleur des LED en charge sans surplus PV', 'PV余剰なしで充電中のLED色'],
  'Seriennummer (nur bei mehreren Wattpilot)': ['Serial number (only with several Wattpilots)', 'Numéro de série (seulement avec plusieurs Wattpilot)', 'シリアル番号(Wattpilotが複数ある場合のみ)'],
  'Status anzeigen': ['Show status', 'Afficher l’état', '状態を表示'],
  'Werte anzeigen': ['Show values', 'Afficher les valeurs', '値を表示'],
  'RFID-Chip anzeigen': ['Show RFID chip', 'Afficher la puce RFID', 'RFIDチップを表示'],
  'Regler anzeigen': ['Show controls', 'Afficher les réglages', '操作部を表示'],
  'Ladeprotokoll anzeigen': ['Show charging log', 'Afficher le journal de charge', '充電記録を表示'],
  'Ladestrom (Entität)': ['Charging current (entity)', 'Courant de charge (entité)', '充電電流(エンティティ)'],
  'Ladeleistung (Entität)': ['Charging power (entity)', 'Puissance de charge (entité)', '充電電力(エンティティ)'],
  'Fahrzeugstatus (Entität)': ['Car state (entity)', 'État du véhicule (entité)', '車両の状態(エンティティ)'],
  'Grund des Geräts (Entität)': ['Device reason (entity)', 'Motif de l’appareil (entité)', 'デバイスの理由(エンティティ)'],
  'Energie seit Anstecken (Entität)': ['Energy since plugging in (entity)', 'Énergie depuis le branchement (entité)', '接続後の電力量(エンティティ)'],
  'Gesamtenergie (Entität)': ['Total energy (entity)', 'Énergie totale (entité)', '合計電力量(エンティティ)'],
  'Fehlerstatus (Entität)': ['Error state (entity)', 'État d’erreur (entité)', 'エラーの状態(エンティティ)'],
  'Lademodus (Entität)': ['Charging mode (entity)', 'Mode de charge (entité)', '充電モード(エンティティ)'],
  'Aktive Transaktion (Entität)': ['Active transaction (entity)', 'Transaction active (entité)', '有効なトランザクション(エンティティ)'],
  'Registrierte RFID-Karten (Entität)': ['Registered RFID cards (entity)', 'Cartes RFID enregistrées (entité)', '登録済みRFIDカード(エンティティ)'],
  'Chip ': ['Chip ', 'Puce ', 'チップ '],
  'Chip: ': ['Chip: ', 'Puce : ', 'チップ: '],
  'Keine Konfiguration angegeben.': ['No configuration given.', 'Aucune configuration indiquée.', '設定が指定されていません。'],
  'Unbekanntes Modell: ': ['Unknown model: ', 'Modèle inconnu : ', '不明なモデル: '],
  ' (erlaubt: ': [' (allowed: ', ' (autorisés : ', ' (使用可能: '],
  'Gast': ['Guest', 'Invité', 'ゲスト'],
  'Zusatzinformationen anzeigen': ['Show additional information', 'Afficher des informations supplémentaires', '追加情報を表示'],
  'Fahrzeuge (aus den RFID-Chips erkannt)': ['Cars (detected from the RFID chips)', 'Véhicules (reconnus par les puces RFID)', '車両(RFIDチップから認識)'],
  'Entitäten manuell angeben (optional)': ['Set entities manually (optional)', 'Indiquer les entités manuellement (facultatif)', 'エンティティを手動で指定(任意)'],
  'ohne Namen': ['unnamed', 'sans nom', '名前なし'],
  'Chip {n} ({name}): eigenes Foto': ['Chip {n} ({name}): own photo', 'Puce {n} ({name}) : photo personnelle', 'チップ{n}({name}): 独自の写真'],
  'Chip {n} ({name}): Bild': ['Chip {n} ({name}): image', 'Puce {n} ({name}) : image', 'チップ{n}({name}): 画像'],
  'Optional, z. B. /local/autos/zoe.png. Hat Vorrang vor der Auswahl „Bild“.': ['Optional, e.g. /local/autos/zoe.png. Takes precedence over the “image” selection.', 'Facultatif, par exemple /local/autos/zoe.png. Prioritaire sur le choix « image ».', '任意。例: /local/autos/zoe.png。「画像」の選択より優先されます。'],
  'Automatisch: Foto {name}': ['Automatic: photo {name}', 'Automatique : photo {name}', '自動: 写真 {name}'],
  'Automatisch: Symbol, kein passendes Foto am Chipnamen': ['Automatic: symbol, no photo matches the chip name', 'Automatique : symbole, aucune photo ne correspond au nom de la puce', '自動: アイコン(チップ名に合う写真なし)'],
  'Unbekanntes Modell': ['Unknown model', 'Modèle inconnu', '不明なモデル'],
  'Keine Wattpilot-Entitäten gefunden. Ist die Integration eingerichtet?': ['No Wattpilot entities found. Is the integration set up?', 'Aucune entité Wattpilot trouvée. L’intégration est-elle configurée ?', 'Wattpilotのエンティティが見つかりません。統合は設定されていますか?'],
  'Mehrere Wattpilot gefunden, es wird der erste genutzt. Mit "serial" lässt sich das ändern.': ['Several Wattpilots found, the first one is used. Change this with "serial".', 'Plusieurs Wattpilot trouvés, le premier est utilisé. Modifiable avec "serial".', 'Wattpilotが複数見つかったため、最初のものを使用します。"serial"で変更できます。'],
  'Entitäten konnten nicht automatisch gefunden werden ({error}). Bitte die IDs im Editor unter "Entitäten manuell angeben" eintragen.': ['Entities could not be found automatically ({error}). Please enter the IDs in the editor under "Set entities manually".', 'Les entités n’ont pas pu être trouvées automatiquement ({error}). Saisissez les ID dans l’éditeur sous « Indiquer les entités manuellement ».', 'エンティティを自動検出できませんでした({error})。エディターの「エンティティを手動で指定」にIDを入力してください。'],
  'Ladestrom': ['Charging current', 'Courant de charge', '充電電流'],
  'Leistung': ['Power', 'Puissance', '電力'],
  'Energie seit Anstecken': ['Energy since plugging in', 'Énergie depuis le branchement', '接続後の電力量'],
  'Gesamtenergie': ['Total energy', 'Énergie totale', '合計電力量'],
  'Gesamt mit diesem Chip': ['Total with this chip', 'Total avec cette puce', 'このチップの合計'],
  'Kein Chip aktiv': ['No chip active', 'Aucune puce active', '有効なチップなし'],
  'Lademodus': ['Charging mode', 'Mode de charge', '充電モード'],
  'Ladestrom in Ampere': ['Charging current in amperes', 'Courant de charge en ampères', '充電電流(アンペア)'],
  'Ladeprotokoll (Gesamt pro Fahrzeug)': ['Charging log (total per car)', 'Journal de charge (total par véhicule)', '充電記録(車両ごとの合計)'],
  'Lademodus-Entität nicht gefunden. Im Editor unter "Entitäten manuell angeben" den Lademodus eintragen.': ['Charging mode entity not found. Enter the charging mode in the editor under "Set entities manually".', 'Entité du mode de charge introuvable. Indiquez le mode de charge dans l’éditeur sous « Indiquer les entités manuellement ».', '充電モードのエンティティが見つかりません。エディターの「エンティティを手動で指定」に充電モードを入力してください。'],
  'Umschalten fehlgeschlagen: ': ['Switching failed: ', 'Échec du changement : ', '切り替えに失敗しました: '],
  'letzte Ladung {kwh} kWh': ['last charge {kwh} kWh', 'dernière charge {kwh} kWh', '前回の充電 {kwh} kWh'],
  'Werte für {name}': ['Values for {name}', 'Valeurs pour {name}', '{name}の値'],
  'Fehler: ': ['Error: ', 'Erreur : ', 'エラー: '],
  'Kein Chip aktiv ({n} registriert)': ['No chip active ({n} registered)', 'Aucune puce active ({n} enregistrées)', '有効なチップなし({n}枚登録済み)'],
  'Demo-Modus: alle Werte sind simuliert.': ['Demo mode: all values are simulated.', 'Mode démo : toutes les valeurs sont simulées.', 'デモモード: すべての値はシミュレーションです。'],
  'Lädt mit PV-Überschuss': ['Charging with PV surplus', 'Charge avec surplus PV', 'PV余剰で充電中'],
  'Wartet auf PV-Überschuss': ['Waiting for PV surplus', 'En attente de surplus PV', 'PV余剰を待機中'],
  'Wallbox-Grafik des Fronius Wattpilot mit animiertem LED-Ring. Zusatzinformationen sind im Editor zuschaltbar.': ['Wallbox graphic of the Fronius Wattpilot with animated LED ring. Additional information can be switched on in the editor.', 'Graphique de la borne Fronius Wattpilot avec anneau LED animé. Des informations supplémentaires peuvent être activées dans l’éditeur.', 'Fronius Wattpilotの充電器グラフィックとアニメーションLEDリング。追加情報はエディターで表示できます。'],
};
let uiHass = null;
function uiLang() {
  const hass = uiHass || document.querySelector('home-assistant')?.hass;
  const raw = hass?.locale?.language || hass?.language || navigator.language || 'en';
  const short = String(raw).slice(0, 2).toLowerCase();
  return short === 'de' || TEXT_LANGS.includes(short) ? short : 'en';
}
function T(text, vars) {
  const i = TEXT_LANGS.indexOf(uiLang());
  let out = (i >= 0 && TEXTS[text]?.[i]) || text;
  for (const key in vars) out = out.split(`{${key}}`).join(vars[key]);
  return out;
}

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
  get 'home'() { return T('Go / Home (weiß)'); },
  get 'flex-home'() { return T('Flex Home (hell)'); },
  get 'flex-pro'() { return T('Flex Pro (anthrazit)'); },
};

// Texte aus den Übersetzungen der Integration (de.json), Schlüssel sind die Zustände
const CAR_LABEL = {
  get unknown_error() { return T('Unbekannt oder Fehler'); },
  get idle() { return T('Kein Fahrzeug'); },
  get charging() { return T('Lädt'); },
  get waitcar() { return T('Angesteckt, wartet'); },
  get complete() { return T('Ladung abgeschlossen'); },
  get error() { return T('Fehler'); },
};
const LMO_LABEL = { get standard() { return T('Standard'); }, get eco() { return T('Eco Mode'); }, get nexttrip() { return T('Next Trip Mode'); } };
const MODEL_STATUS_LABEL = {
  get notchargingbecausenochargectrldata() { return T('Kein Laden, keine Ladesteuerungsdaten'); },
  get notchargingbecauseovertemperature() { return T('Kein Laden wegen Übertemperatur'); },
  get notchargingbecauseaccesscontrolwait() { return T('Kein Laden, Freigabe fehlt'); },
  get chargingbecauseforcestateon() { return T('Laden erzwungen'); },
  get notchargingbecauseforcestateoff() { return T('Laden unterbunden'); },
  get notchargingbecausescheduler() { return T('Kein Laden wegen Zeitplan'); },
  get notchargingbecauseenergylimit() { return T('Kein Laden, Energiegrenze erreicht'); },
  get chargingbecauseawattarpricelow() { return T('Laden wegen niedrigem Strompreis'); },
  get chargingbecauseautomaticstoptestladung() { return T('Laden, Testladung'); },
  get chargingbecauseautomaticstopnotenoughtime() { return T('Laden, Zeit reicht nicht'); },
  get chargingbecauseautomaticstop() { return T('Laden bis zum automatischen Stopp'); },
  get chargingbecauseautomaticstopnoclock() { return T('Laden, keine Uhrzeit vorhanden'); },
  get chargingbecausepvsurplus() { return T('Laden mit PV-Überschuss'); },
  get chargingbecausefallbackgoedefault() { return T('Laden im Rückfallbetrieb'); },
  get chargingbecausefallbackgoescheduler() { return T('Laden im Rückfallbetrieb mit Zeitplan'); },
  get chargingbecausefallbackdefault() { return T('Laden im Standard-Rückfallbetrieb'); },
  get notchargingbecausefallbackgoeawattar() { return T('Kein Laden, Rückfallbetrieb Strompreis'); },
  get notchargingbecausefallbackawattar() { return T('Kein Laden, Rückfall auf Strompreis'); },
  get notchargingbecausefallbackautomaticstop() { return T('Kein Laden, Rückfall auf automatischen Stopp'); },
  get chargingbecausecarcompatibilitykeepalive() { return T('Laden zur Fahrzeugkompatibilität'); },
  get chargingbecausechargepausenotallowed() { return T('Laden, Pause nicht erlaubt'); },
  get notchargingbecausesimulateunplugging() { return T('Kein Laden, Abstecken wird simuliert'); },
  get notchargingbecausephaseswitch() { return T('Kein Laden wegen Phasenumschaltung'); },
  get notchargingbecauseminpauseduration() { return T('Kein Laden, Mindestpause läuft'); },
};
// Fehlertexte aus de.json der Integration (Schlüssel = Zustand von err)
const ERR_LABEL = {
  get none() { return T('Kein Fehler'); }, get fiac() { return T('Fehlerstrom Wechselstrom'); }, get fidc() { return T('Fehlerstrom Gleichstrom'); },
  get phase() { return T('Phasenfehler'); }, get overvolt() { return T('Überspannung'); }, get overamp() { return T('Überstrom'); }, get diode() { return T('Diodenfehler'); },
  get ppinvalid() { return T('Ungültige Kabelkennung'); }, get gndinvalid() { return T('Erdung fehlerhaft'); }, get contactorstuck() { return T('Schütz klemmt'); },
  get contactormiss() { return T('Schütz zieht nicht an'); }, get fiunknown() { return T('Fehlerstrom unbekannt'); }, get unknown() { return T('Unbekannt'); },
  get overtemp() { return T('Übertemperatur'); }, get nocomm() { return T('Keine Kommunikation'); }, get statuslockstuckopen() { return T('Verriegelung klemmt offen'); },
  get statuslockstucklocked() { return T('Verriegelung klemmt geschlossen'); },
};
const LED_SOURCE_COLOR = { pv: COLORS.yellow, battery: COLORS.green, grid: COLORS.white };
const LED_SOURCE_OPTIONS = [
  { value: 'pv', get label() { return T('Gelb (PV-Überschuss)'); } },
  { value: 'battery', get label() { return T('Grün (Hausspeicher)'); } },
  { value: 'grid', get label() { return T('Weiß (Netz)'); } },
];

// Fahrzeuge: Fotos (freigestellt, transparenter Hintergrund)
const LAYOUT_OPTIONS = [
  { value: 'landscape', get label() { return T('Querformat (Fahrzeug rechts neben der Wallbox)'); } },
  { value: 'portrait', get label() { return T('Hochformat (Fahrzeug unter der Wallbox)'); } },
];
const CAR_STYLE_OPTIONS = [
  { value: 'flow', get label() { return T('Energiefluss (Punkte laufen zum Auto)'); } },
  { value: 'badge', get label() { return T('Symbol am Foto'); } },
  { value: 'diagram', get label() { return T('Mini-Diagramm Sonne, Wallbox, Auto'); } },
  { value: 'glow', get label() { return T('Foto-Glow in Statusfarbe'); } },
];
const VEHICLE_OPTIONS = [
  { value: 'none', get label() { return T('Keins'); } },
  { value: 'vw-e-up', label: 'VW e-up' },
  { value: 'byd-dolphin-surf', label: 'BYD Dolphin Surf Comfort' },
];
const VEHICLES = {
  'vw-e-up': { name: 'VW e-up', src: null },
  'byd-dolphin-surf': { name: 'BYD Dolphin Surf Comfort', src: null },
};
// Bild je Chip im Editor. Jeder Chip ist ein Fahrzeug, sein Name kommt aus der Integration.
const CHIP_IMAGE_OPTIONS = [
  { value: 'auto', get label() { return T('Automatisch (Foto am Chipnamen, sonst Symbol)'); } },
  { value: 'vw-e-up', get label() { return T('Foto VW e-up'); } },
  { value: 'byd-dolphin-surf', get label() { return T('Foto BYD Dolphin Surf Comfort'); } },
  { value: 'icon', get label() { return T('Symbol'); } },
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
  get name() { return T('Name'); },
  get demo() { return T('Demo-Modus (alles simuliert)'); },
  get vehicle() { return T('Fahrzeug ohne aktiven Chip'); },
  get car_style() { return T('Darstellung des Ladestatus'); },
  get layout() { return T('Ausrichtung'); },
  get show_car() { return T('Fahrzeug anzeigen'); },
  get model() { return T('Modell'); },
  get max_current() { return T('Höchstwert Ladestrom (A)'); },
  get led_source() { return T('LED-Farbe beim Laden ohne PV-Überschuss'); },
  get serial() { return T('Seriennummer (nur bei mehreren Wattpilot)'); },
  get show_status() { return T('Status anzeigen'); },
  get show_values() { return T('Werte anzeigen'); },
  get show_chip() { return T('RFID-Chip anzeigen'); },
  get show_controls() { return T('Regler anzeigen'); },
  get show_log() { return T('Ladeprotokoll anzeigen'); },
  get charging_current() { return T('Ladestrom (Entität)'); },
  get power() { return T('Ladeleistung (Entität)'); },
  get car() { return T('Fahrzeugstatus (Entität)'); },
  get model_status() { return T('Grund des Geräts (Entität)'); },
  get session_energy() { return T('Energie seit Anstecken (Entität)'); },
  get total_energy() { return T('Gesamtenergie (Entität)'); },
  get error() { return T('Fehlerstatus (Entität)'); },
  get mode() { return T('Lademodus (Entität)'); },
  get active_card() { return T('Aktive Transaktion (Entität)'); },
  get cards() { return T('Registrierte RFID-Karten (Entität)'); },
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
    if (!config) throw new Error(T('Keine Konfiguration angegeben.'));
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
      throw new Error(T('Unbekanntes Modell: ') + this._config.model + T(' (erlaubt: ') + Object.keys(MODELS).join(', ') + ')');
    }
    this._built = false;
    this._lang = uiLang();
    this._build();
    this.shadowRoot.querySelector('.card').dataset.layout = this._config.layout === 'portrait' ? 'portrait' : 'landscape';
    this._update();
    this._syncDemoTimer();
  }

  set hass(hass) {
    this._hass = hass;
    uiHass = hass;
    // Andere Sprache: die Karte neu aufbauen
    if (this._config && this._lang !== uiLang()) this.setConfig(this._config);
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
      { index: 3, name: T('Gast'), energy: 950, last: 950 },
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
          title: T('Zusatzinformationen anzeigen'),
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
          title: T('Fahrzeuge (aus den RFID-Chips erkannt)'),
          name: '',
          flatten: true,
          schema: chipFields,
        }] : []),
        {
          type: 'expandable',
          title: T('Entitäten manuell angeben (optional)'),
          name: '',
          flatten: true,
          schema: entityFields,
        },
      ],
      computeLabel: (field) => {
        const m = /^chip_(\d+)(_image)?$/.exec(field.name || '');
        if (m) {
          const n = CHIP_NAMES[Number(m[1]) - 1] || T('ohne Namen');
          return T(m[2] ? 'Chip {n} ({name}): eigenes Foto' : 'Chip {n} ({name}): Bild', { n: m[1], name: n });
        }
        return FIELD_LABEL[field.name];
      },
      computeHelper: (field) => {
        if (field.name === 'name') return 'Fronius Card by Lutarym v' + CARD_VERSION;
        const m = /^chip_(\d+)(_image)?$/.exec(field.name || '');
        if (m && m[2]) return T('Optional, z. B. /local/autos/zoe.png. Hat Vorrang vor der Auswahl „Bild“.');
        if (m) {
          const auto = vehicleFromName(CHIP_NAMES[Number(m[1]) - 1]);
          return auto ? T('Automatisch: Foto {name}', { name: VEHICLES[auto].name }) : T('Automatisch: Symbol, kein passendes Foto am Chipnamen');
        }
        return undefined;
      },
      assertConfig: (config) => {
        if (config.model && !MODELS[config.model]) throw new Error(T('Unbekanntes Modell'));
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
        this._discoverMsg = T('Keine Wattpilot-Entitäten gefunden. Ist die Integration eingerichtet?');
      } else {
        const chosen = this._config?.serial && bySerial[this._config.serial] ? this._config.serial : serials[0];
        this._entityMap = bySerial[chosen];
        if (serials.length > 1 && !this._config?.serial) {
          this._discoverMsg = T('Mehrere Wattpilot gefunden, es wird der erste genutzt. Mit "serial" lässt sich das ändern.');
        }
      }
    } catch (e) {
      this._discoverMsg = T('Entitäten konnten nicht automatisch gefunden werden ({error}). Bitte die IDs im Editor unter "Entitäten manuell angeben" eintragen.', { error: e?.message || e });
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
            <div class="val"><div class="k">${T('Ladestrom')}</div><div class="v" id="vA">-</div></div>
            <div class="val"><div class="k">${T('Leistung')}</div><div class="v" id="vW">-</div></div>
            <div class="val"><div class="k">${T('Energie seit Anstecken')}</div><div class="v" id="vS">-</div></div>
            <div class="val"><div class="k">${T('Gesamtenergie')}</div><div class="v" id="vT">-</div></div>
            <div class="val" id="valChip" hidden><div class="k">${T('Gesamt mit diesem Chip')}</div><div class="v" id="vC">-</div></div>
          </div>
          <div class="chip" id="chipBox" hidden><span class="dot"></span><span id="chipText">${T('Kein Chip aktiv')}</span></div>
          <div class="controls" id="controlsBox" hidden>
            <div class="row" id="modeRow" hidden>
              <h3>${T('Lademodus')}</h3>
              <div class="seg" id="modes" role="group" aria-label="${T('Lademodus')}"></div>
            </div>
            <div class="row">
              <h3>${T('Ladestrom')}</h3>
              <div class="slider">
                <span class="msg">6 A</span>
                <input type="range" id="amp" min="6" max="${Number(c.max_current)}" step="1" aria-label="${T('Ladestrom in Ampere')}">
                <output id="ampOut" for="amp">-</output>
              </div>
            </div>
          </div>
          <div class="msg" id="discoverMsg"></div>
        </div>
        <div class="logbox" id="logBox" hidden><h3>${T('Ladeprotokoll (Gesamt pro Fahrzeug)')}</h3><div id="logRows"></div></div>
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
        const msg = T('Lademodus-Entität nicht gefunden. Im Editor unter "Entitäten manuell angeben" den Lademodus eintragen.');
        console.warn('[Fronius Card by Lutarym] ' + msg);
        this._setNotice(msg);
        return;
      }
      Promise.resolve(this._hass.callService('select', 'select_option', { entity_id: id, option: btn.dataset.opt }))
        .catch((e) => this._setNotice(T('Umschalten fehlgeschlagen: ') + (e?.message || e)));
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
      <g class="mode-btn" data-opt="standard" role="button" tabindex="0" aria-label="${T('Standard')}" transform="translate(78 210)"><circle r="11" fill="transparent"/><circle class="ring" r="8" fill="none" stroke="${P.sub}" stroke-width="1"/><path d="M1 -5 L-3 1 H0 L-1 5 L3 -1 H0 Z" fill="${P.txt}"/><circle class="ind" cy="-14" r="1.8" fill="#ffffff" stroke="#3a3f47" stroke-width=".4" opacity="0"/></g>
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
        if (!groups.has(key)) groups.set(key, { title: veh ? VEHICLES[veh].name : (k.name || T('Chip ') + k.index), veh, chips: [], energy: 0, act: false, last: [] });
        const g = groups.get(key);
        g.chips.push(k.name || T('Chip ') + k.index);
        g.energy += k.energy;
        if (typeof k.last === 'number') g.last.push(k.last);
        if (active && active.index === k.index) g.act = true;
      });
      els.logRows.innerHTML = [...groups.values()].sort((x, y) => y.energy - x.energy).map((g) =>
        `<div class="logrow${g.act ? ' act' : ''}"><span>${escapeHtml(g.title)}<small>${escapeHtml([g.veh ? T('Chip: ') + g.chips.join(', ') : '', g.chips.length === 1 && g.last.length === 1 ? T('letzte Ladung {kwh} kWh', { kwh: fmt(g.last[0] / 1000, 1) }) : ''].filter(Boolean).join(', '))}</small></span><span>${fmt(g.energy / 1000, 2)} kWh</span></div>`
      ).join('');
    }

    // Werte dem Fahrzeug des vorgehaltenen Chips zuordnen
    els.valHead.hidden = !active;
    els.valChip.hidden = !active;
    if (active) {
      const chipName = active.name || T('Chip ') + active.index;
      const who = activeVeh ? VEHICLES[activeVeh].name : chipName;
      els.valHead.innerHTML = `${T('Werte für {name}', { name: escapeHtml(who) })}<small>${T('Chip ')}${activeVeh ? escapeHtml(chipName) : active.index}</small>`;
      els.vC.innerHTML = `${fmt(active.energy / 1000, 2)}<small>kWh</small>`;
    }

    // Status: Fehler hat Vorrang, sonst der Fahrzeugstatus
    if (r.hasError) els.state.textContent = T('Fehler');
    else els.state.textContent = r.car ? (CAR_LABEL[r.car] || r.car) : '-';
    els.sub.textContent = r.statusKey ? (MODEL_STATUS_LABEL[r.statusKey] || r.statusKey) : '';
    els.errMsg.textContent = r.hasError ? T('Fehler: ') + (ERR_LABEL[r.errKey] || r.errKey || '') : '';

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
      els.chipText.innerHTML = `${T('Chip: ')}<b>${escapeHtml(r.activeCard.name || T('Chip ') + r.activeCard.index)}</b>${eTxt}${escapeHtml(vName)}`;
    } else {
      els.chipBox.classList.remove('active');
      els.chipText.textContent = r.cardCount ? T('Kein Chip aktiv ({n} registriert)', { n: r.cardCount }) : T('Kein Chip aktiv');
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

    els.discoverMsg.textContent = this._notice || (c.demo ? T('Demo-Modus: alle Werte sind simuliert.') : (this._discoverMsg || ''));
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
      const chipName = chip.name || T('Chip ') + chip.index;
      src = look.src;
      name = look.model ? `${VEHICLES[look.model].name}, ${T('Chip ')}${chipName}` : chipName;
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
    if (r.hasError) { kind = 'err'; text = T('Fehler'); color = '#d7262e'; fg = '#fff'; }
    else if (r.complete) { kind = 'done'; text = T('Ladung abgeschlossen'); color = '#43c77f'; fg = '#fff'; }
    else if (r.charging && r.statusKey === 'chargingbecausepvsurplus') { kind = 'pvcharge'; text = T('Lädt mit PV-Überschuss'); color = '#f4c94a'; fg = '#161b26'; }
    else if (r.charging) { kind = 'charge'; text = T('Lädt'); color = '#43c77f'; fg = '#fff'; }
    else if (r.car === 'waitcar' && r.mode === 'eco') { kind = 'wait'; text = T('Wartet auf PV-Überschuss'); color = '#f4c94a'; fg = '#161b26'; }
    else if (r.car === 'waitcar') { kind = 'plug'; text = T('Angesteckt, wartet'); color = '#4d9bff'; fg = '#fff'; }
    else { kind = 'idle'; text = T('Kein Fahrzeug'); color = null; fg = null; }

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
        <span class="hud-title" lang="${uiLang()}">${escapeHtml(text)}</span>`;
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
    get description() { return T('Wallbox-Grafik des Fronius Wattpilot mit animiertem LED-Ring. Zusatzinformationen sind im Editor zuschaltbar.'); },
    preview: false,
  });
}

console.info(
  '%c FRONIUS-CARD-BY-LUTARYM %c v' + CARD_VERSION + ' ',
  'color: #fff; background: #0a6c86; font-weight: 700;',
  'color: #0a6c86; background: #e6f4f8; font-weight: 700;'
);
