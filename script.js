// Utility: log entries to the Operations Log
function logEvent(text){
  const log = document.getElementById('log');
  const li = document.createElement('li');
  const ts = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
  li.textContent = `[${ts}] ${text}`;
  log.prepend(li);
}

// Manual Override: toggles critical mode and emergency banner
const overrideBtn = document.getElementById('overrideBtn');
const statusPanel = document.getElementById('main-status');
const statusIndicator = document.getElementById('statusIndicator');

overrideBtn.addEventListener('click', () => {
  const critical = statusPanel.classList.toggle('critical');
  statusIndicator.classList.toggle('critical', critical);
  statusIndicator.classList.toggle('ok', !critical);
  statusIndicator.textContent = critical ? 'CRITICAL' : 'NORMAL';
  document.querySelector('.status-note').textContent = critical ? 'Alert: Manual override engaged. Verify systems!' : 'Environmental controls within nominal parameters.';
  logEvent(critical ? 'Manual override engaged — entering EMERGENCY mode.' : 'Manual override disengaged — returning to NORMAL.');
});

// Resource bar helpers
const oxyBar = document.getElementById('oxygenBar');
const powBar = document.getElementById('powerBar');
const oxyVal = document.getElementById('oxygenVal');
const powVal = document.getElementById('powerVal');

function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

function setResource(elBar, elVal, pct){
  const p = clamp(Math.round(pct), 0, 100);
  elBar.style.width = p + '%';
  elVal.textContent = p + '%';
}

// Simulate a small random tick to show transitions
const simulateBtn = document.getElementById('simulateTick');
simulateBtn.addEventListener('click', () => {
  const nextO = clamp(parseInt(oxyBar.style.width) + (Math.random() * 10 - 5), 0, 100);
  const nextP = clamp(parseInt(powBar.style.width) + (Math.random() * 10 - 5), 0, 100);
  setResource(oxyBar, oxyVal, nextO);
  setResource(powBar, powVal, nextP);
  logEvent(`Resource update: O2 ${Math.round(nextO)}%, Power ${Math.round(nextP)}%`);
});

// Crew filter toggle
const segButtons = document.querySelectorAll('.seg-btn');
const crewList = document.getElementById('crewList');
segButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    segButtons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected','true');
    const filter = btn.dataset.filter; // 'active' or 'rest'
    [...crewList.children].forEach(item => {
      const show = item.dataset.state === filter;
      item.style.display = show ? 'flex' : 'none';
    });
    logEvent(`Crew filter set to: ${filter === 'active' ? 'Active Missions' : 'Rest / Standby'}`);
  });
});
// Initialize default filter (Active Missions)
segButtons[0].click();

// Solar Radiation Monitor — simulated reading
const radBadge = document.getElementById('radBadge');
const refreshRad = document.getElementById('refreshRad');

function setRadiation(level){
  radBadge.classList.remove('low','mod','high');
  if(level === 'low'){ radBadge.classList.add('low'); radBadge.textContent = 'LOW'; }
  else if(level === 'mod'){ radBadge.classList.add('mod'); radBadge.textContent = 'MODERATE'; }
  else { radBadge.classList.add('high'); radBadge.textContent = 'HIGH'; }
}

function randomRadiation(){
  const r = Math.random();
  if(r < 0.6) return 'low';
  if(r < 0.9) return 'mod';
  return 'high';
}

function refreshRadiation(){
  const lvl = randomRadiation();
  setRadiation(lvl);
  logEvent(`Solar Radiation reading: ${lvl.toUpperCase()}`);
}

refreshRad.addEventListener('click', refreshRadiation);
// Initial reading
refreshRadiation();

// Seed log
logEvent('Systems boot complete. All modules reporting.');
