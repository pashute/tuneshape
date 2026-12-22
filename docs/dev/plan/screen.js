const view = document.documentElement.dataset.view;
const views = {
  notes: { title: 'Find your sound.', subtitle: 'A new way to see the notes you play.', label: 'Notes', file: 'notes.screenshot.html', icon: 'keyboard' },
  rhythm: { title: 'Feel the rhythm.', subtitle: 'Give your ideas a pulse and make them move.', label: 'Rhythm', file: 'rhythm.screen.html', icon: 'drum' },
  tune: { title: 'Bring it together.', subtitle: 'Where your notes and rhythm find their shape.', label: 'Tune', file: 'tune.screen.html', icon: 'speaker' }
};
const icons = {
  keyboard: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v8m4-8v8m4-8v8m4-8v8M7 13h12"/>',
  drum: '<ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v9c0 1.7 3.6 3 8 3s8-1.3 8-3V7M7 10v7m10-7v7M8 3l2 2m6-2-2 2"/>',
  speaker: '<path d="M4 10v4h4l5 4V6l-5 4H4zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  spark: '<path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3zM18 16l.5 2 2 .5-2 .5-.5 2-.5-2-2-.5 2-.5z"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
const notes = [
  ['D', 'Re', true], ['D♯', 'Ri', false], ['E', 'Mi', true], ['F', 'Fa', true],
  ['F♯', 'Fi', false], ['G', 'Sol', true], ['G♯', 'Si', false], ['A', 'La', true],
  ['A♯', 'Li', false], ['B', 'Ti', true], ['C', 'Do', true], ['C♯', 'Di', false]
];
const chord = new Set(['A', 'C', 'E']);
const center = 310;
const point = (radius, position) => {
  const angle = (position * 30 - 90) * Math.PI / 180;
  return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
};
const points = positions => positions.map(([r, p]) => point(r, p).map(n => n.toFixed(1)).join(',')).join(' ');
const polygon = radius => points(Array.from({ length: 12 }, (_, i) => [radius, i - .5]));

function shape() {
  const isRhythm = view === 'rhythm';
  const whitePositions = notes.map((note, i) => note[2] ? [284, i] : null).filter(Boolean);
  const chordPositions = [2, 7, 10].map(i => [158, i]);
  const keys = notes.map(([letter, solfege, white], i) => {
    const [x, y] = point(218, i);
    const [hx, hy] = point(302, i);
    const selected = !isRhythm && chord.has(letter);
    const label = isRhythm ? String(i + 1).padStart(2, '0') : letter;
    const secondary = isRhythm ? (i % 3 === 0 ? 'BEAT' : 'step') : solfege;
    const fill = selected ? '#303e60' : (white ? '#282a36' : '#1a1b25');
    const stroke = selected ? '#779cfa' : (white ? '#595967' : '#343440');
    const wedge = points([[184, i - .5], [250, i - .5], [250, i + .5], [184, i + .5]]);
    return `<g class="note-key ${white ? '' : 'key-sharp'}" role="button" tabindex="0" aria-label="${isRhythm ? `Rhythm step ${i + 1}` : `${letter}, ${solfege}${i === 0 ? ', anchor at 12 o’clock' : ''}`}" data-note="${label}">
      <polygon class="key-shape" points="${wedge}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
      <text class="key-letter" x="${x}" y="${y - 2}" text-anchor="middle" dominant-baseline="middle">${label}</text>
      <text class="key-do" x="${x}" y="${y + 15}" text-anchor="middle">${secondary}</text>
      <text class="hour" x="${hx}" y="${hy + 3}" text-anchor="middle">${i === 0 && !isRhythm ? '⚓ 12' : (i || 12)}</text>
    </g>`;
  }).join('');
  const rhythmLines = [0, 3, 6, 9].map(i => {
    const [x, y] = point(150, i);
    return `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}" stroke="#b098ff" stroke-width="1.5" opacity=".8"/><circle cx="${x}" cy="${y}" r="5" fill="#b9a5ff"/>`;
  }).join('');
  return `<svg class="shape-svg" viewBox="0 0 620 620" role="group" aria-label="${isRhythm ? 'Twelve rhythm positions' : 'Chromatic dodecagon, D anchored at twelve o’clock'}">
    <defs>
      <radialGradient id="glow"><stop stop-color="#6553a0" stop-opacity=".17"/><stop offset="1" stop-color="#6553a0" stop-opacity="0"/></radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <circle cx="310" cy="310" r="235" fill="url(#glow)"/>
    <polygon points="${polygon(184)}" fill="#151720" stroke="#42404f"/>
    <polygon points="${polygon(164)}" fill="none" stroke="#30303e" stroke-dasharray="3 7"/>
    ${isRhythm ? rhythmLines : `<polygon points="${points(whitePositions)}" fill="none" stroke="#e4e0ea" stroke-opacity=".5" stroke-width="1.4"/>
      <polygon points="${points(chordPositions)}" fill="#739dff" fill-opacity=".09" stroke="#78a8ff" stroke-width="2"/>
      ${chordPositions.map(([r, p]) => { const [x, y] = point(r, p); return `<circle cx="${x}" cy="${y}" r="7" fill="#81aaff" opacity=".35" filter="url(#blur)"/><circle cx="${x}" cy="${y}" r="3.5" fill="#a0bdff"/>`; }).join('')}`}
    ${keys}
    <rect x="231" y="267" width="158" height="86" rx="12" fill="#1e1f2c" stroke="#454252"/>
    <text x="310" y="290" text-anchor="middle" fill="#9291a4" font-size="9" font-weight="700" letter-spacing="1.5">${isRhythm ? 'CURRENT PATTERN' : 'PLAYED NOTES'}</text>
    <text id="shape-main" x="310" y="318" text-anchor="middle" fill="${isRhythm ? '#c8b7ff' : '#a9c3ff'}" font-size="22" font-weight="700">${isRhythm ? '4 / 4' : 'Am'}</text>
    <text id="shape-detail" x="310" y="338" text-anchor="middle" fill="#a09faf" font-size="10">${isRhythm ? 'One measure · 4 beats' : 'A  ·  C  ·  E'}</text>
  </svg>`;
}

function sideContent() {
  if (view === 'rhythm') return `<section class="card"><div class="card-title"><h2>Rhythm pattern</h2><span class="badge">4 / 4</span></div>
    <div class="chord-name">96 <span>BPM · easy pace</span></div><div class="divider"></div><span class="micro">Step sequencer</span>
    <div class="rhythm-grid"><span>Kick</span>${Array.from({ length: 8 }, (_, i) => `<i class="beat ${i === 0 || i === 4 ? 'on' : ''}"></i>`).join('')}
    <span>Snare</span>${Array.from({ length: 8 }, (_, i) => `<i class="beat ${i === 2 || i === 6 ? 'warm' : ''}"></i>`).join('')}
    <span>Hi-hat</span>${Array.from({ length: 8 }, (_, i) => `<i class="beat ${i % 2 === 0 ? 'on' : ''}"></i>`).join('')}</div></section>`;
  if (view === 'tune') return `<section class="card"><div class="card-title"><h2>In this tune</h2><span class="badge">D MINOR</span></div>
    <div class="tune-list"><div class="tune-item"><span>01 &nbsp; Opening</span><span>Dm</span></div><div class="tune-item"><span>02 &nbsp; A little movement</span><span>Am</span></div><div class="tune-item"><span>03 &nbsp; Coming home</span><span>Dm</span></div></div>
    <div class="divider"></div><div class="detail-row"><span>Time signature</span><strong>4 / 4</strong></div><div class="detail-row"><span>Tempo</span><strong>96 BPM</strong></div></section>`;
  return `<section class="card"><div class="card-title"><h2>Chord details</h2><span class="badge">MINOR</span></div>
    <div class="chord-name">Am <span>A minor</span></div><div class="note-pills"><span>A</span><span>C</span><span>E</span></div>
    <div class="divider"></div><div class="detail-row"><span>Root note</span><strong>A</strong></div><div class="detail-row"><span>Chord quality</span><strong>Minor triad</strong></div><div class="detail-row"><span>Scale context</span><strong>D minor</strong></div></section>`;
}

const current = views[view];
document.getElementById('app').innerHTML = `<div class="app-shell">
  <header class="topbar"><div class="brand"><span class="brand-mark">✳</span><span>TuneShape</span><small>v1.0.1.1</small></div>
    <nav class="view-switch" aria-label="Screen previews">${Object.entries(views).map(([key, item]) => `<a href="${item.file}" class="${view === key ? 'active' : ''}" ${view === key ? 'aria-current="page"' : ''}>${icon(item.icon)} ${item.label}</a>`).join('')}</nav>
    <div class="top-actions"><button class="icon-button" id="settings-button" aria-label="Settings" aria-expanded="false" aria-controls="settings">${icon('menu')}</button>
      <div class="settings" id="settings" hidden><strong>About this preview</strong><p>This is a visual mockup, not a MIDI instrument. Run from a local server with <code>python3 -m http.server 8000</code> and open <code>http://localhost:8000</code>. Web MIDI requires a secure context and permission.</p></div></div>
  </header>
  <main class="workspace"><div class="intro"><div><span class="eyebrow">YOUR CREATIVE SPACE / ${current.label.toUpperCase()}</span><h1>${current.title}</h1><p>${current.subtitle}</p></div><div class="intro-label"><span class="live-dot"></span> A LITTLE SPACE TO CREATE</div></div>
    <div class="layout"><section class="board" aria-label="${current.label} shape">
      <div class="board-header"><div class="selectors"><div><span class="selector-label">${view === 'rhythm' ? 'Time signature' : 'Scale'}</span><span class="selector-value">${view === 'rhythm' ? '4 / 4' : 'Minor'} <span class="chevron">⌄</span></span></div>
      <div><span class="selector-label">${view === 'rhythm' ? 'Tempo' : 'Key'}</span><span class="selector-value">${view === 'rhythm' ? '96 BPM' : 'D'} <span class="chevron">⌄</span></span></div>
      ${view === 'rhythm' ? '' : '<div><span class="selector-label">Chord</span><span class="selector-value">Am <span class="chevron">⌄</span></span></div>'}</div>
      <span class="board-hint"><span class="hint-icon">?</span> ${view === 'rhythm' ? 'A shape for every beat' : 'Click a note to explore'}</span></div>
      <div class="shape-wrap">${shape()}</div>
      <div class="board-footer">${view === 'rhythm' ? '<span class="legend"><i class="purple"></i> Beat</span><span class="legend"><i></i> Step</span>' : '<span class="legend"><i></i> White keys</span><span class="legend"><i class="blue"></i> Am chord</span><span class="legend"><i class="purple"></i> D anchor</span>'}</div></section>
      <aside class="sidebar">${sideContent()}<section class="card activity"><div class="card-title"><h2>${view === 'tune' ? 'Your session' : 'A little inspiration'}</h2><span class="subtle">✳</span></div>
      <div class="activity-line"><span class="activity-icon">${icon('spark')}</span><span><strong>${view === 'rhythm' ? 'Start with a pulse' : 'See how it all connects'}</strong>${view === 'rhythm' ? 'Every beat has a place.' : 'Music is a shape waiting to happen.'}</span></div>
      <div class="activity-line"><span class="activity-icon">${icon('clock')}</span><span><strong>Take your time</strong>Experiment, listen, and explore.</span></div></section></aside></div>
    <div class="transport"><div class="transport-left"><button class="play" id="play-button" aria-label="Preview playback">▶</button><div class="transport-label"><strong>${view === 'rhythm' ? 'Rhythm sketch' : view === 'tune' ? 'Untitled tune' : 'Your sound'}</strong><span>Design preview</span></div></div>
      <div class="transport-center"><span>00:00</span><span class="muted">/</span><span class="muted">00:16</span></div><div class="transport-right">4 / 4 &nbsp; · &nbsp; 96 BPM</div></div>
    <div class="status" role="status" aria-live="polite"><span class="status-dot"></span><b>STATUS</b><span id="status-message">Design preview only · No MIDI is sent</span></div>
  </main></div>`;

const statusMessage = document.getElementById('status-message');
const settings = document.getElementById('settings');
document.getElementById('settings-button').addEventListener('click', event => {
  settings.hidden = !settings.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!settings.hidden));
});
document.getElementById('play-button').addEventListener('click', () => {
  statusMessage.textContent = 'Design preview only · Playback is not available';
});
document.querySelectorAll('.note-key').forEach(key => {
  const activate = () => {
    statusMessage.textContent = `${view === 'rhythm' ? 'Selected step' : 'Selected note'} ${key.dataset.note} · Design preview only, no MIDI is sent`;
    document.getElementById('shape-main').textContent = key.dataset.note;
    document.getElementById('shape-detail').textContent = view === 'rhythm' ? 'Selected step' : 'Selected note';
  };
  key.addEventListener('click', activate);
  key.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activate();
    }
  });
});
