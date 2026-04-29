const BAR_BLOCKS = 20;
const raichuX = 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e57c0ca5-c162-43e7-b0dc-40f215c30321/dkk6pm0-22e8ce7f-53bc-4a12-a3db-00fed5574468.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9lNTdjMGNhNS1jMTYyLTQzZTctYjBkYy00MGYyMTVjMzAzMjEvZGtrNnBtMC0yMmU4Y2U3Zi01M2JjLTRhMTItYTNkYi0wMGZlZDU1NzQ0NjguZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.qNEmGGiMz72N7IYnv1nXoPJQFu88Cvl544bPJAZSKkg'
const chargingPikachu = "https://media.tenor.com/2FFi4vL5Ea8AAAAM/pika.gif"
const raichuUrl = "https://64.media.tumblr.com/955d4cbad7aefdfdb1c14de9db6a28f1/tumblr_msku11hD231s29bhho3_500.gifv"
const pikachuUrl = "https://64.media.tumblr.com/f3582bf7ed28d63139376f3c908bc8fd/tumblr_msku11hD231s29bhho2_400.gifv"
const pichuUrl = "https://64.media.tumblr.com/5f1a5d0be9479cbd940b9915ca0df95c/tumblr_msku11hD231s29bhho1_400.gifv"

const STATES = {
  charging:    { emoji: '', cls: 'charging', statusCls: 'charging-text', text: '▶ CHARGING...', url: chargingPikachu },
  full:        { emoji: '🔋', cls: '',         statusCls: '',              text: '▶ FULLY CHARGED', url: raichuX },
  high:        { emoji: '🔋', cls: '',         statusCls: '',              text: '▶ NOMINAL', url: raichuUrl },
  medium:      { emoji: '🔋', cls: '',         statusCls: '',              text: '▶ STABLE', url: pikachuUrl },
  low:         { emoji: '🪫', cls: '',         statusCls: 'charging-text', text: '▶ LOW POWER', url: pichuUrl },
  critical:    { emoji: '💀', cls: 'critical', statusCls: 'danger-text',   text: '⚠ CRITICAL ⚠', url: pichuUrl },
  dead:        { emoji: '☠️', cls: 'critical', statusCls: 'danger-text',   text: '⚠ BATTERY DEAD ⚠', url: pichuUrl },
};

function getState(level, charging) {
  if (charging) return STATES.charging;
  if (level >= 1.0)  return STATES.full;
  if (level >= 0.60) return STATES.high;
  if (level >= 0.30) return STATES.medium;
  if (level >= 0.10) return STATES.low;
  if (level > 0)     return STATES.critical;
  return STATES.dead;
}

function fmtTime(secs) {
  if (!secs || secs === Infinity) return null;
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  if (h > 0) return `${h}H ${m}M`;
  return `${m}M`;
}

function renderBar(level) {
  const bar = document.getElementById('pixel-bar');
  bar.innerHTML = '';
  const lit = Math.round(level * BAR_BLOCKS);
  for (let i = 0; i < BAR_BLOCKS; i++) {
    const b = document.createElement('div');
    b.className = 'pixel-block';
    if (i < lit) {
      if (level <= 0.10) b.classList.add('lit-danger');
      else if (level <= 0.30) b.classList.add('lit-warn');
      else b.classList.add('lit');
    }
    bar.appendChild(b);
  }
}

function applyColorVars(level, charging) {
  const root = document.documentElement;
  if (charging) {
    root.style.setProperty('--active', 'var(--warn)');
  } else if (level <= 0.10) {
    root.style.setProperty('--active', 'var(--danger)');
  } else if (level <= 0.30) {
    root.style.setProperty('--active', 'var(--warn)');
  } else {
    root.style.setProperty('--active', 'var(--green)');
  }
}

function update(battery) {
  const level    = battery.level;
  const charging = battery.charging;
  const pct      = Math.round(level * 100);
  const state    = getState(level, charging);

  // Emoji
  // const emojiEl = document.getElementById('emoji');
  const pokemonImg = document.getElementById('pokemonIcon');
  pokemonImg.src = state.url;
  pokemonImg.classList.add('emoji-display');

  // emojiEl.textContent = state.emoji;
  // emojiEl.className = 'emoji-display ' + state.cls;

  // Percent
  const pctEl = document.getElementById('pct');
  pctEl.textContent = pct;

  // Color of pct
  if (level <= 0.10 && !charging)     pctEl.style.cssText = 'color:var(--danger);text-shadow:0 0 20px var(--danger)';
  else if (level <= 0.30 && !charging) pctEl.style.cssText = 'color:var(--warn);text-shadow:0 0 20px var(--warn)';
  else if (charging)                   pctEl.style.cssText = 'color:var(--warn);text-shadow:0 0 20px var(--warn)';
  else                                 pctEl.style.cssText = 'color:var(--green);text-shadow:0 0 20px var(--green),0 0 40px var(--green2)';

  // Bar
  document.getElementById('bar-pct').textContent = pct + '%';
  renderBar(level);

  // Status text
  const stEl = document.getElementById('status-text');
  stEl.textContent = state.text;
  stEl.className = 'status-row ' + state.statusCls;

  // Time remaining / to charge
  const timeEl = document.getElementById('time-text');
  if (charging) {
    const t = fmtTime(battery.chargingTime);
    timeEl.textContent = t ? `FULL IN ${t}` : '';
  } else {
    const t = fmtTime(battery.dischargingTime);
    timeEl.textContent = t ? `REMAIN: ${t}` : '';
  }

  // LED
  const led = document.getElementById('led');
  led.className = 'led' + (charging ? ' charging-led' : (level <= 0.10 ? ' danger-led' : ''));

  applyColorVars(level, charging);
}

async function init() {
  if (!('getBattery' in navigator)) {
    document.getElementById('screen').innerHTML = `
      <div class="no-support">
        ⚠️<br><br>
        BATTERY API<br>
        NOT SUPPORTED<br><br>
        TRY CHROME/<br>CHROMIUM
      </div>`;
    return;
  }

  const battery = await navigator.getBattery();
  update(battery);

  battery.addEventListener('levelchange',    () => update(battery));
  battery.addEventListener('chargingchange', () => update(battery));
  battery.addEventListener('chargingtimechange',    () => update(battery));
  battery.addEventListener('dischargingtimechange', () => update(battery));
}

init();
