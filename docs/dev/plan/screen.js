const view = document.documentElement.dataset.view;
const views = {
  rhythm: { title: 'Feel the rhythm.', label: 'Rhythm', file: 'rhythm.screenshot.html', icon: 'drum' },
  notes: { title: 'Find your sound.', label: 'Notes', file: 'notes.screenshot.html', icon: 'keyboard' },
  tune: { title: 'Bring it together.', label: 'Tune', file: 'tune.screenshot.html', icon: 'speaker' },
  tunotation: { title: 'Write the music.', label: 'Tunotation', file: 'TunoTation.screenshot.html', icon: 'score' }
};
const icons = {
  keyboard: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v8m4-8v8m4-8v8m4-8v8M7 13h12"/>',
  drum: '<ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v9c0 1.7 3.6 3 8 3s8-1.3 8-3V7M7 10v7m10-7v7M8 3l2 2m6-2-2 2"/>',
  speaker: '<path d="M4 10v4h4l5 4V6l-5 4H4zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  score: '<path d="M3 5h18M3 9h18M3 13h18M3 17h18M3 21h18M15 5v10"/><ellipse cx="12.5" cy="16" rx="2.5" ry="1.5" transform="rotate(-20 12.5 16)"/>',
  metronome: '<path d="M9 3h6l5 18H4L9 3zm3 4v8m0-3 5-5M9 18h6"/>',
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
const rhythmPoint = (radius, beat) => {
  const angle = (beat * 22.5 - 90) * Math.PI / 180;
  return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
};
const rhythmPolygon = radius => Array.from({ length: 16 }, (_, i) =>
  rhythmPoint(radius, i - .5).map(n => n.toFixed(1)).join(',')
).join(' ');

function shape() {
  const isRhythm = view === 'rhythm';
  const whitePositions = notes.map((note, i) => note[2] ? [284, i] : null).filter(Boolean);
  const chordPositions = [2, 7, 10].map(i => [177, i]);
  const keys = notes.map(([letter, solfege, white], i) => {
    const renderKey = (lower = false) => {
    const [x, y] = point(lower ? 153 : 218, i);
    const [hx, hy] = point(302, i);
    const selected = !isRhythm && chord.has(letter);
    const label = isRhythm ? String(i + 1).padStart(2, '0') : letter;
    const secondary = isRhythm ? (i % 3 === 0 ? 'BEAT' : 'step') : solfege;
    const fill = selected ? '#303e60' : (white ? '#282a36' : '#1a1b25');
    const stroke = selected ? '#779cfa' : (white ? '#595967' : '#343440');
    const inner = lower ? 123 : 184;
    const outer = lower ? 181 : 250;
    const wedge = points([[inner, i - .5], [outer, i - .5], [outer, i + .5], [inner, i + .5]]);
    return `<g class="note-key ${white ? '' : 'key-sharp'} ${lower ? 'lower-key' : ''}" role="button" tabindex="0" aria-label="${isRhythm ? `Rhythm step ${i + 1}` : `${letter}, ${solfege}, ${lower ? 'lower octave' : 'upper octave'}${i === 0 ? ', scale anchor at 12 o’clock' : ''}`}" data-note="${label}" data-octave="${lower ? 'lower' : 'upper'}">
      <polygon class="key-shape" points="${wedge}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
      <text class="key-letter" x="${x}" y="${y - 2}" text-anchor="middle" dominant-baseline="middle">${label}</text>
      <text class="key-do" x="${x}" y="${y + 15}" text-anchor="middle">${lower ? 'lower' : secondary}</text>
      ${lower ? '' : `<text class="hour" x="${hx}" y="${hy + 3}" text-anchor="middle">${i === 0 && !isRhythm ? '⚓ 12' : (i || 12)}</text>`}
    </g>`;
    };
    return renderKey() + (isRhythm ? '' : renderKey(true));
  }).join('');
  const kickBeats = new Set([0, 4, 8]);
  const snareBeats = new Set([1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15]);
  const rhythmLines = Array.from({ length: 16 }, (_, beat) => {
    const [rimX, rimY] = rhythmPoint(235, beat);
    const [innerX, innerY] = rhythmPoint(184, beat);
    const [numberX, numberY] = rhythmPoint(251, beat);
    const [lineX, lineY] = rhythmPoint(126, beat);
    const kick = kickBeats.has(beat);
    const snare = snareBeats.has(beat);
    return `<line x1="${innerX}" y1="${innerY}" x2="${rimX}" y2="${rimY}" stroke="${beat % 4 === 0 ? '#666278' : '#383845'}" stroke-width="${beat % 4 === 0 ? 1.5 : 1}"/>
      ${kick || snare ? `<line class="rhythm-stroke" data-track="${kick ? 'kick' : 'snare'}" data-beat="${beat}" x1="${center}" y1="${center}" x2="${lineX}" y2="${lineY}" stroke="${kick ? '#73a4ff' : '#e9a386'}" stroke-width="${kick ? 3 : 2}" opacity=".9"/>` : ''}
      <text class="rhythm-number ${beat % 4 === 0 ? 'bar-start' : ''}" x="${numberX}" y="${numberY}" text-anchor="middle" dominant-baseline="middle">${beat + 1}</text>`;
  }).join('');
  return `<svg class="shape-svg" viewBox="0 0 620 620" role="group" aria-label="${isRhythm ? 'Sixteen beats across four bars of 4/4' : 'Chromatic dodecagon, D anchored at twelve o’clock'}">
    <defs>
      <radialGradient id="glow"><stop stop-color="#6553a0" stop-opacity=".17"/><stop offset="1" stop-color="#6553a0" stop-opacity="0"/></radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <circle cx="310" cy="310" r="235" fill="url(#glow)"/>
    <polygon points="${isRhythm ? rhythmPolygon(235) : polygon(184)}" fill="#151720" stroke="#42404f"/>
    <polygon points="${isRhythm ? rhythmPolygon(184) : polygon(164)}" fill="none" stroke="#30303e" stroke-dasharray="${isRhythm ? 'none' : '3 7'}"/>
    ${isRhythm ? rhythmLines : `<polygon points="${points(whitePositions)}" fill="none" stroke="#e4e0ea" stroke-opacity=".5" stroke-width="1.4"/>
      ${keys}
      <g pointer-events="none"><polygon points="${points(chordPositions)}" fill="#739dff" fill-opacity=".09" stroke="#78a8ff" stroke-width="2"/>
      ${chordPositions.map(([r, p]) => { const [x, y] = point(r, p); return `<circle cx="${x}" cy="${y}" r="7" fill="#81aaff" opacity=".35" filter="url(#blur)"/><circle cx="${x}" cy="${y}" r="3.5" fill="#a0bdff"/>`; }).join('')}</g>`}
    <rect x="231" y="267" width="158" height="86" rx="12" fill="#1e1f2c" stroke="#454252"/>
    <text x="310" y="290" text-anchor="middle" fill="#9291a4" font-size="9" font-weight="700" letter-spacing="1.5">${isRhythm ? 'CURRENT PATTERN' : 'PLAYED NOTES'}</text>
    <text id="shape-main" x="310" y="318" text-anchor="middle" fill="${isRhythm ? '#c8b7ff' : '#a9c3ff'}" font-size="22" font-weight="700">${isRhythm ? '4 bars' : 'Am'}</text>
    <text id="shape-detail" x="310" y="338" text-anchor="middle" fill="#a09faf" font-size="10">${isRhythm ? '16 beats · 4 / 4' : 'A  ·  C  ·  E'}</text>
  </svg>`;
}

function miniRhythmShape() {
  const vertices = Array.from({ length: 16 }, (_, i) => {
    const angle = (i * 22.5 - 90) * Math.PI / 180;
    return [60 + 48 * Math.cos(angle), 60 + 48 * Math.sin(angle)];
  });
  const outline = vertices.map(p => p.join(',')).join(' ');
  return `<svg class="mini-shape" viewBox="0 0 120 120" aria-hidden="true">
    <polygon points="${outline}" fill="#1b1b28" stroke="#4a465a"/>
    ${vertices.map(([x, y], i) => `<line x1="60" y1="60" x2="${x}" y2="${y}" stroke="${i % 4 === 0 ? (i === 12 ? '#585568' : '#73a4ff') : '#e9a386'}" stroke-width="${i % 4 === 0 ? 2 : 1}"/>`).join('')}
    <circle cx="60" cy="60" r="20" fill="#1b1b28"/>
    <text x="60" y="64" text-anchor="middle" fill="#e1dafa" font-size="9" font-weight="700">4 × 4 / 4</text>
  </svg>`;
}

function notesSidebar() {
  return `<section class="card preview-card"><div class="card-title"><h2>Rhythm</h2><a href="rhythm.screenshot.html">Open view →</a></div>
    <div class="preview-content">${miniRhythmShape()}<div><strong>4 × 4 / 4</strong><p>96 BPM</p></div></div></section>
    <section class="card preview-card"><div class="card-title"><h2>Tune</h2><a href="tune.screenshot.html">Open view →</a></div>
    <div class="preview-content"><span class="mini-tune">${tuneShape(['G'], 'G')}</span><div><strong>Untitled tune</strong><p>Notes and rhythm</p></div></div></section>
    <section class="card chat"><div class="card-title"><h2>Chat</h2>${icon('spark')}</div>
    <p>What do you want to do?</p><div class="suggestions">
      <button type="button">Import a song from YouTube.</button>
      <button type="button">Set the instrument sound (guitar riffs from American Pie).</button>
      <button type="button">Make the rhythm more bouncy.</button>
    </div><form id="chat-form"><label class="sr-only" for="chat-input">Your message</label><input id="chat-input" placeholder="Ask TuneShape…" autocomplete="off"><button type="submit" aria-label="Send message">↑</button></form></section>`;
}

function notesControls() {
  return `<div class="notes-controls">
    <div class="control"><span class="selector-label">Metronome</span><div class="control-row"><button type="button" class="icon-button metronome" id="metronome-button" aria-label="Metronome" aria-pressed="false">${icon('metronome')}</button><label class="sr-only" for="metronome-sound">Metronome sound</label><select id="metronome-sound"><option>Finger snap</option></select></div></div>
    <div class="control"><label class="selector-label" for="chord-mode">Chord</label><select id="chord-mode"><option>Single finger</option></select></div>
    <div class="control"><span class="selector-label">Chord progression</span><span class="progression">G, C, D, Em</span></div>
  </div>`;
}

const tuneMeasures = [
  { chords: ['G'], notes: ['G', 'B', 'D', 'G'] },
  { chords: ['C', 'D'], notes: ['C', 'E', 'D', 'F♯'] },
  { chords: ['D'], notes: ['D', 'F♯', 'A', 'D'] },
  { chords: ['Am'], notes: ['A', 'C', 'E', 'A'] }
];
const chordNotes = { G: ['G', 'B', 'D'], C: ['C', 'E', 'G'], D: ['D', 'F♯', 'A'], Am: ['A', 'C', 'E'] };
const notePoint = (index, radius = 37) => {
  const angle = (index * 30 - 90) * Math.PI / 180;
  return [50 + radius * Math.cos(angle), 50 + radius * Math.sin(angle)];
};

function tuneShape(chords, pressedNote) {
  const colors = ['#83b7ff', '#e5a5ff'];
  return `<svg class="tune-shape" viewBox="0 0 100 100" role="img" aria-label="${chords.join(' and ')} chord${chords.length > 1 ? 's' : ''}, note ${pressedNote}">
    <circle cx="50" cy="50" r="42" fill="#171925" stroke="#46455b"/>
    ${chords.map((name, i) => `<polygon class="tune-chord" points="${chordNotes[name].map(note => notePoint(notes.findIndex(item => item[0] === note)).join(',')).join(' ')}" fill="${colors[i]}" fill-opacity=".08" stroke="${colors[i]}" stroke-width="1.7"/>`).join('')}
    ${notes.map(([note], i) => { const [x, y] = notePoint(i); return `<circle cx="${x}" cy="${y}" r="${note === pressedNote ? 4.5 : 1.8}" fill="${note === pressedNote ? '#ffe38c' : '#636477'}"/>`; }).join('')}
    <circle cx="50" cy="50" r="14" fill="#191a27"/>
    <text x="50" y="55" text-anchor="middle" fill="#ffe38c" font-size="16" font-weight="700">${pressedNote}</text>
  </svg>`;
}

function tuneBoard() {
  return `<div class="tune-board">
    <div class="tune-heading"><div><span class="micro">FOUR MEASURES · 4 / 4</span><h2>Untitled tune</h2><p>Example notes shown at each beat · design preview</p></div>
      <div class="show-options"><span>Show:</span><label><input id="show-drums" type="checkbox"> drums</label><label><input id="show-chords" type="checkbox" checked> chords</label></div></div>
    <div class="measure-grid">${tuneMeasures.map((measure, index) => `<section class="measure">
      <div class="measure-title"><span>MEASURE ${index + 1}</span><span class="measure-chords">${measure.chords.join(' + ')}</span></div>
      <div class="measure-shape">${tuneShape(measure.chords, measure.notes[0])}</div>
      <div class="chord-style">${measure.chords.map(name => `${name} ${name.endsWith('m') ? 'minor' : 'major'}`).join(' / ')}</div>
      <div class="beat-notes" aria-label="Select an example beat">${measure.notes.map((note, beat) => `<button type="button" class="tune-beat ${beat === 0 ? 'active' : ''}" data-measure="${index}" data-beat="${beat}" aria-pressed="${beat === 0}" aria-label="Measure ${index + 1}, beat ${beat + 1}, note ${note}"><small>${beat + 1}</small><strong>${note}</strong></button>`).join('')}</div>
      <div class="drum-placeholder" hidden>Drums · no percussion in this preview</div>
    </section>`).join('')}</div>
    <p class="tune-caption">Chord progression: G, C, D, Am · Two chords in a measure are superimposed.</p>
  </div>`;
}

const notationExamples = [
  ['3.5:1/4', '3.9:1/4', '3.12:1/4', '3.5:1/4'],
  ['3.10:1/4', '3.2:1/4', '3.12:1/4', '3.4:1/4'],
  ['3.12:1/4', '3.4:1/4', '3.7:1/4', '3.12:1/4'],
  ['3.7:1/4', '3.10:1/4', '3.2:1/4', '3.7:1/4']
];

function notationBoard() {
  return `<div class="notation-board">
    <div class="notation-options">
      <label>Measures per phrase <input id="phrase-measures" type="number" min="1" max="64" value="16"></label>
      <label>Measures per row <input id="measures-per-row" type="number" min="1" max="8" value="4"></label>
      <fieldset><legend>Lyrics</legend><label><input type="checkbox"> Original</label><label><input type="checkbox"> Syllabic</label></fieldset>
      <label>Duration 1 / <input id="notation-duration" type="number" min="1" value="16"></label>
      <label>BPM <input id="notation-bpm" type="number" min="1" value="96"></label>
      <fieldset><legend>Pitch</legend><label><input type="radio" name="notation-mode" value="absolute" checked> Absolute</label><label><input type="radio" name="notation-mode" value="relative"> Relative</label></fieldset>
    </div>
    <div class="notation-help"><strong>Anchor: D3 · 12 o’clock</strong><span>Absolute: <code>octave.hour:duration</code> · Relative: <code>+/-semitones:duration</code> · Pause: <code>z:duration</code></span><span>Across measures: <code>(span: n)</code> · Optional new-measure position: <code>(beat: 2.5/8)</code> = 5/16 · Prefix / suffix instructions: <code>(cresc, pp, ff, pizz)</code></span></div>
    <p class="notation-label">EXAMPLE NOTES · FOUR BEATS PER MEASURE</p>
    <div id="notation-measures" class="notation-measures" aria-label="Notation measures"></div>
    <p class="notation-disclaimer">Illustrative notes only · Recording and notation conversion are not available in this preview.</p>
  </div>`;
}

function sideContent() {
  if (view === 'tunotation') return `<section class="card"><div class="card-title"><h2>Tunotation</h2><span class="badge">PREVIEW</span></div><p class="subtle">A space for your tune's notation. Editing is not available in this design preview.</p></section>`;
  if (view === 'rhythm') {
    const rhythmTracks = [
      { number: 1, name: 'Snare', variation: 'Snare', active: [1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15], type: 'warm' },
      { number: 2, name: 'Hi-hat', variation: 'Open / Closed', active: [], type: 'on' },
      { number: 3, name: 'Tom', variation: 'Low / High', active: [], type: 'warm' },
      { number: 4, name: 'Cymbals', variation: 'Crash / Ride', active: [], type: 'on' },
      { number: 5, name: 'Kick', variation: 'Bass drum', active: [0, 4, 8], type: 'kick' },
      { number: 6, name: 'Extra', variation: 'Rimshot / Clap', active: [], type: 'warm' }
    ];
    return `<section class="card rhythm-card"><div class="card-title"><h2>Rhythm pattern</h2><span class="badge">4 × 4 / 4</span></div>
      <div class="chord-name">96 <span>BPM · 16 beats</span></div><div class="divider"></div>
      <div class="rhythm-sequencer" role="group" aria-label="Four-bar drum pattern">
        <div class="rhythm-bars"><span></span>${Array.from({ length: 4 }, (_, bar) => `<span>BAR ${bar + 1}</span>`).join('')}</div>
        ${rhythmTracks.map(track => `<div class="rhythm-track"><span class="track-name"><strong>${track.number}. ${track.name}</strong><small>${track.variation}</small></span>
          <div class="rhythm-steps">${Array.from({ length: 16 }, (_, beat) => {
            const active = track.active.includes(beat);
            return `<button type="button" class="step ${beat % 4 === 0 ? 'bar-start' : ''} ${active ? track.type : ''}" data-track="${track.name.toLowerCase()}" data-beat="${beat}" data-active-class="${track.type}" aria-pressed="${active}" aria-label="${track.name}, beat ${beat + 1}${beat % 4 === 0 ? `, bar ${beat / 4 + 1}, beat 1` : ''}" title="${track.name} · beat ${beat + 1}">${beat % 4 === 0 ? `<span>${beat + 1}</span>` : ''}</button>`;
          }).join('')}</div></div>`).join('')}
      </div>      <div class="rhythm-legend"><span><i class="kick"></i> Kick · bass drum</span><span><i class="warm"></i> Snare</span><span>Click a step to toggle</span></div>
    </section>`;
  }
  if (view === 'tune') return `<section class="card"><div class="card-title"><h2>In this tune</h2><span class="badge">D MINOR</span></div>
    <span class="micro">CHORD PROGRESSION</span><div class="tune-list">${['G', 'C', 'D', 'Am'].map((name, i) => `<div class="tune-item"><span>0${i + 1}</span><span>${name}</span></div>`).join('')}</div>
    <div class="divider"></div><div class="detail-row"><span>Time signature</span><strong>4 / 4</strong></div><div class="detail-row"><span>Tempo</span><strong>96 BPM</strong></div></section>`;
  return `<section class="card"><div class="card-title"><h2>Chord details</h2><span class="badge">MINOR</span></div>
    <div class="chord-name">Am <span>A minor</span></div><div class="note-pills"><span>A</span><span>C</span><span>E</span></div>
    <div class="divider"></div><div class="detail-row"><span>Root note</span><strong>A</strong></div><div class="detail-row"><span>Chord quality</span><strong>Minor triad</strong></div><div class="detail-row"><span>Scale context</span><strong>D minor</strong></div></section>`;
}

const current = views[view];
document.getElementById('app').innerHTML = `<div class="app-shell">
  <header class="topbar"><div class="brand"><span class="brand-mark">✳</span><span>TuneShape</span><small>v1.0.1</small></div>
    <nav class="view-switch" aria-label="Screen previews">${Object.entries(views).map(([key, item]) => `<a href="${item.file}" class="${view === key ? 'active' : ''}" ${view === key ? 'aria-current="page"' : ''}>${icon(item.icon)} ${item.label}</a>`).join('')}</nav>
    <div class="top-actions"><button class="icon-button" id="settings-button" aria-label="Settings" aria-expanded="false" aria-controls="settings">${icon('menu')}</button>
      <div class="settings" id="settings" hidden><strong>About this preview</strong><p>This is a visual mockup, not a MIDI instrument. Run from a local server with <code>python3 -m http.server 8000</code> and open <code>http://localhost:8000</code>. Web MIDI requires a secure context and permission.</p></div></div>
  </header>
  <main class="workspace"><div class="intro"><div><span class="eyebrow">YOUR CREATIVE SPACE / ${current.label.toUpperCase()}</span><h1>${current.title}</h1><p>Play the music you see. See the music you play.</p></div>${view === 'notes' ? notesControls() : '<div class="intro-label"><span class="live-dot"></span> A LITTLE SPACE TO CREATE</div>'}</div>
    <div class="layout ${view === 'tunotation' ? 'notation-layout' : ''}"><section class="board" aria-label="${current.label} shape">
      ${view === 'tunotation' || view === 'tune' ? '' : `<div class="board-header"><div class="selectors"><div><span class="selector-label">${view === 'rhythm' ? 'Time signature' : 'Scale'}</span><span class="selector-value">${view === 'rhythm' ? '4 × 4 / 4' : 'Minor'} <span class="chevron">⌄</span></span></div>
      <div><span class="selector-label">${view === 'rhythm' ? 'Tempo' : 'Key'}</span><span class="selector-value">${view === 'rhythm' ? '96 BPM' : 'D'} <span class="chevron">⌄</span></span></div>
      ${view === 'rhythm' || view === 'notes' ? '' : '<div><span class="selector-label">Chord</span><span class="selector-value">Am <span class="chevron">⌄</span></span></div>'}</div>
      <span class="board-hint"><span class="hint-icon">?</span> ${view === 'rhythm' ? '16 beats · four 4/4 bars' : 'Click a note to explore'}</span></div>`}
      ${view === 'tunotation' ? notationBoard() : view === 'tune' ? tuneBoard() : `<div class="shape-wrap">${shape()}</div>
      <div class="board-footer">${view === 'rhythm' ? '<span class="legend"><i class="purple"></i> Beat</span><span class="legend"><i></i> Step</span>' : '<span class="legend"><i></i> White keys</span><span class="legend"><i class="blue"></i> Am chord</span><span class="legend"><i class="purple"></i> D scale anchor</span>'}</div>`}</section>
      ${view === 'tunotation' ? '' : `<aside class="sidebar">${view === 'notes' ? notesSidebar() : `${sideContent()}<section class="card activity"><div class="card-title"><h2>${view === 'tune' ? 'Your session' : 'A little inspiration'}</h2><span class="subtle">✳</span></div>
      <div class="activity-line"><span class="activity-icon">${icon('spark')}</span><span><strong>${view === 'rhythm' ? 'Start with a pulse' : 'See how it all connects'}</strong>${view === 'rhythm' ? 'Every beat has a place.' : 'Music is a shape waiting to happen.'}</span></div>
      <div class="activity-line"><span class="activity-icon">${icon('clock')}</span><span><strong>Take your time</strong>Experiment, listen, and explore.</span></div></section>`}</aside>`}</div>
    ${view === 'tunotation' ? '' : `<div class="transport"><div class="transport-left"><button class="play" id="play-button" aria-label="Preview playback">▶</button><div class="transport-label"><strong>${view === 'rhythm' ? 'Rhythm sketch' : view === 'tune' ? 'Untitled tune' : 'Your sound'}</strong><span>Design preview</span></div></div>
      <div class="transport-center"><span>00:00</span><span class="muted">/</span><span class="muted">00:16</span></div><div class="transport-right">${view === 'rhythm' ? '4 bars · 4 × 4 / 4' : '4 / 4'} &nbsp; · &nbsp; 96 BPM</div></div>
    `}
    <div class="status" role="status" aria-live="polite"><span class="status-dot"></span><b>STATUS</b><span id="status-message">Design preview only · No MIDI is sent</span></div>
  </main></div>`;

const statusMessage = document.getElementById('status-message');
const settings = document.getElementById('settings');
document.getElementById('settings-button').addEventListener('click', event => {
  settings.hidden = !settings.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!settings.hidden));
});
document.getElementById('play-button')?.addEventListener('click', () => {
  statusMessage.textContent = 'Design preview only · Playback is not available';
});
if (view === 'tune') {
  const showChords = document.getElementById('show-chords');
  const showDrums = document.getElementById('show-drums');
  const updateLayers = () => {
    document.querySelectorAll('.tune-chord, .measure-chords, .chord-style').forEach(element => {
      element.style.display = showChords.checked ? '' : 'none';
    });
    document.querySelectorAll('.drum-placeholder').forEach(element => {
      element.hidden = !showDrums.checked;
    });
  };
  showChords.addEventListener('change', updateLayers);
  showDrums.addEventListener('change', updateLayers);
  document.querySelectorAll('.tune-beat').forEach(button => {
    button.addEventListener('click', () => {
      const measure = tuneMeasures[Number(button.dataset.measure)];
      const selectedNote = measure.notes[Number(button.dataset.beat)];
      const section = button.closest('.measure');
      section.querySelector('.measure-shape').innerHTML = tuneShape(measure.chords, selectedNote);
      section.querySelectorAll('.tune-beat').forEach(beat => {
        const selected = beat === button;
        beat.classList.toggle('active', selected);
        beat.setAttribute('aria-pressed', String(selected));
      });
      updateLayers();
      statusMessage.textContent = `Example selected: ${button.getAttribute('aria-label')} · Design preview only, no MIDI is sent`;
    });
  });
}
if (view === 'tunotation') {
  const phraseInput = document.getElementById('phrase-measures');
  const rowInput = document.getElementById('measures-per-row');
  const container = document.getElementById('notation-measures');
  const renderNotation = () => {
    const phraseCount = Number(phraseInput.value);
    const perRow = Number(rowInput.value);
    if (!phraseInput.checkValidity() || !rowInput.checkValidity() || !Number.isInteger(phraseCount) || !Number.isInteger(perRow)) {
      statusMessage.textContent = 'Enter 1–64 measures per phrase and 1–8 measures per row.';
      return;
    }
    const relative = document.querySelector('input[name="notation-mode"]:checked').value === 'relative';
    container.style.setProperty('--measures-per-row', perRow);
    container.innerHTML = Array.from({ length: phraseCount }, (_, index) => {
      const examples = !relative && notationExamples[index] ? notationExamples[index] : [];
      return `<table class="notation-table"><caption>Measure ${index + 1}</caption><thead><tr>${[1, 2, 3, 4].map(beat => `<th scope="col">${beat}</th>`).join('')}</tr></thead><tbody><tr>${Array.from({ length: 4 }, (_, beat) => `<td>${examples[beat] || '—'}</td>`).join('')}</tr></tbody></table>`;
    }).join('');
    statusMessage.textContent = relative ? 'Relative notation conversion is not available in this design preview.' : 'Design preview only · No MIDI is sent';
  };
  phraseInput.addEventListener('change', renderNotation);
  rowInput.addEventListener('change', renderNotation);
  document.querySelectorAll('input[name="notation-mode"]').forEach(input => input.addEventListener('change', renderNotation));
  renderNotation();
}
if (view === 'rhythm') {
  const strokeColors = {
    snare: '#e9a386',
    'hi-hat': '#b09aff',
    tom: '#9bc99c',
    cymbals: '#f0ce7d',
    kick: '#73a4ff',
    extra: '#e59cbd'
  };
  document.querySelectorAll('.step').forEach(step => {
    step.addEventListener('click', () => {
      const track = step.dataset.track;
      const beat = Number(step.dataset.beat);
      const svg = document.querySelector('.shape-svg');
      const existing = svg.querySelector(`.rhythm-stroke[data-track="${track}"][data-beat="${beat}"]`);
      const active = step.getAttribute('aria-pressed') !== 'true';
      step.setAttribute('aria-pressed', String(active));
      step.classList.toggle(step.dataset.activeClass, active);
      if (active && !existing) {
        const angle = (beat * 22.5 - 90) * Math.PI / 180;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('class', `rhythm-stroke ${track}`);
        line.setAttribute('data-track', track);
        line.setAttribute('data-beat', String(beat));
        line.setAttribute('x1', String(center));
        line.setAttribute('y1', String(center));
        line.setAttribute('x2', String(center + 126 * Math.cos(angle)));
        line.setAttribute('y2', String(center + 126 * Math.sin(angle)));
        line.setAttribute('stroke', strokeColors[track]);
        line.setAttribute('stroke-width', track === 'kick' ? '3' : '2');
        line.setAttribute('opacity', '.9');
        svg.append(line);
      } else if (!active && existing) {
        existing.remove();
      }
      statusMessage.textContent = `${step.getAttribute('aria-label')} ${active ? 'on' : 'off'} · Design preview only`;
    });
  });
}
document.querySelectorAll('.note-key').forEach(key => {
  const activate = () => {
    statusMessage.textContent = `${view === 'rhythm' ? 'Selected step' : `Selected ${key.dataset.octave} octave note`} ${key.dataset.note} · Design preview only, no MIDI is sent`;
    document.getElementById('shape-main').textContent = key.dataset.note;
    document.getElementById('shape-detail').textContent = view === 'rhythm' ? 'Selected step' : `${key.dataset.octave} octave`;
  };
  key.addEventListener('click', activate);
  key.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activate();
    }
  });
  if (view === 'notes') {
    document.getElementById('metronome-button').addEventListener('click', () => {
      statusMessage.textContent = 'Design preview only · Metronome sound is not available';
    });
    document.querySelectorAll('.suggestions button').forEach(button => {
      button.addEventListener('click', () => {
        document.getElementById('chat-input').value = button.textContent;
        document.getElementById('chat-input').focus();
      });
    });
    document.getElementById('chat-form').addEventListener('submit', event => {
      event.preventDefault();
      statusMessage.textContent = 'Design preview only · Chat is not available';
    });
  }
});
