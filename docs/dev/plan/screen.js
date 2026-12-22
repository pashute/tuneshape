const view = document.documentElement.dataset.view;
const views = {
  rhythm: { title: 'Feel the rhythm.', label: 'Rhythm', file: 'rhythm.screenshot.html', icon: 'drum' },
  notes: { title: 'Your new instrument.', label: 'Notes', file: 'notes.screenshot.html', icon: 'keyboard' },
  tune: { title: 'Bring it together.', label: 'Tune', file: 'tune.screenshot.html', icon: 'speaker' },
  tunotes: { title: 'Write the music.', label: 'Tunotes', file: 'Tunotes.screenshot.html', icon: 'score' }
};
const icons = {
  keyboard: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v8m4-8v8m4-8v8m4-8v8M7 13h12"/>',
  drum: '<ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v9c0 1.7 3.6 3 8 3s8-1.3 8-3V7M7 10v7m10-7v7M8 3l2 2m6-2-2 2"/>',
  speaker: '<path d="M4 10v4h4l5 4V6l-5 4H4zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  score: '<path d="M3 5h18M3 9h18M3 13h18M3 17h18M3 21h18M15 5v10"/><ellipse cx="12.5" cy="16" rx="2.5" ry="1.5" transform="rotate(-20 12.5 16)"/>',
  metronome: '<path d="M9 3h6l5 18H4L9 3zm3 4v8m0-3 5-5M9 18h6"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z"/>',
  record: '<circle cx="12" cy="12" r="6"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1"/>',
  rewind: '<path d="M5 5v14M19 5 7 12l12 7z"/>',
  back: '<path d="M18 5 6 12l12 7z"/>',
  forward: '<path d="M6 5l12 7-12 7z"/>',
  end: '<path d="M19 5v14M5 5l12 7-12 7z"/>',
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
const chord = new Set(['E', 'G', 'B']);
const center = 310;
const point = (radius, position) => {
  const angle = (position * 30 - 90) * Math.PI / 180;
  return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
};
const points = positions => positions.map(([r, p]) => point(r, p).map(n => n.toFixed(1)).join(',')).join(' ');
const polygon = radius => points(Array.from({ length: 12 }, (_, i) => [radius, i - .5]));
const drumPattern = {
  kick: [[5, 13], [5, 13], [5, 13], [5, 13]],
  snare: [[], [], [], []]
};
const drumTypes = ['None', 'Kick · bass drum', 'Snare', 'Hi-hat · open', 'Hi-hat · closed', 'Tom · low', 'Tom · high', 'Cymbal · crash', 'Cymbal · ride', 'Rimshot', 'Hand clap'];
let drumNames = ['Kick · bass drum', 'Snare'];
let rhythmStorageError = '';
try {
  const saved = sessionStorage.getItem('tuneshape-rhythm-preview');
  if (saved) {
    const data = JSON.parse(saved);
    const validMeasures = measures => Array.isArray(measures) && measures.length === 4 && measures.every(beats =>
      Array.isArray(beats) && beats.every((beat, i) => Number.isInteger(beat) && beat >= 1 && beat <= 16 && (i === 0 || beats[i - 1] < beat))
    );
    if (!Array.isArray(data.names) || data.names.length !== 2 || !data.names.every(name => drumTypes.includes(name)) ||
        (data.names[0] !== 'None' && data.names[0] === data.names[1]) || !data.pattern ||
        !validMeasures(data.pattern.kick) || !validMeasures(data.pattern.snare) ||
        (data.names[0] === 'None' && data.pattern.kick.some(beats => beats.length)) ||
        (data.names[1] === 'None' && data.pattern.snare.some(beats => beats.length))) {
      throw new Error('Invalid saved rhythm');
    }
    drumNames = data.names;
    drumPattern.kick = data.pattern.kick;
    drumPattern.snare = data.pattern.snare;
  }
} catch (error) {
  rhythmStorageError = 'Could not load the saved rhythm; showing the example. Your browser may have blocked session storage.';
}
const phrasePosition = (measure, subdivision) => measure * 16 + subdivision - 1;
const phrasePoint = (radius, position) => {
  const angle = (position * 360 / 64 - 90) * Math.PI / 180;
  return [350 + radius * Math.cos(angle), 350 + radius * Math.sin(angle)];
};
const drumPositions = track => drumPattern[track].flatMap((beats, measure) =>
  beats.map(subdivision => phrasePosition(measure, subdivision))
);
const phrasePoints = (radius, positions) => positions.map(position =>
  phrasePoint(radius, position).map(value => value.toFixed(2)).join(',')
).join(' ');

function drumShapes() {
  const tracks = [
    { key: 'kick', name: drumNames[0], radius: 175, color: '#73a4ff', width: 8 },
    { key: 'snare', name: drumNames[1], radius: 245, color: '#ff6c78', width: 4 }
  ];
  return `<g class="drum-shapes">${tracks.map(track => {
    const positions = drumPositions(track.key);
    if (track.name === 'None' || !positions.length) return '';
    const attributes = `class="drum-shape ${track.key}-shape" data-track="${track.key}" data-positions="${positions.join(',')}" stroke="${track.color}" stroke-width="${track.width}" stroke-linejoin="round"`;
    if (positions.length === 1) {
      const [x, y] = phrasePoint(track.radius, positions[0]);
      return `<circle ${attributes} cx="${x}" cy="${y}" r="3" fill="${track.color}"><title>${track.name}: one hit</title></circle>`;
    }
    const element = positions.length === 2 ? 'polyline' : 'polygon';
    return `<${element} ${attributes} points="${phrasePoints(track.radius, positions)}" fill="${positions.length > 2 && track.key === 'kick' ? '#73a4ff' : 'none'}" fill-opacity=".08"><title>${track.name}</title></${element}>`;
  }).join('')}</g>`;
}

function rhythmShape() {
  const description = drumNames.map((name, i) => `${name}: ${drumPattern[i === 0 ? 'kick' : 'snare'].map((beats, measure) => `measure ${measure + 1}, ${beats.length ? beats.join(', ') : 'no hits'}`).join('; ')}`).join('. ');
  return `<svg class="rhythm-visual" viewBox="0 0 700 700" role="img" aria-label="Four measures of sixteen subdivisions. ${description}">
    <circle cx="350" cy="350" r="290" fill="#171820" stroke="#414050" stroke-width="1"/>
    ${[0, 1, 2, 3].map(measure => {
      const [x, y] = phrasePoint(315, measure * 16);
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" fill="#aaa8bd" font-size="16">M${measure + 1}</text>`;
    }).join('')}
    ${drumShapes()}
    <text x="350" y="346" text-anchor="middle" fill="#e1dcf5" font-size="24" font-weight="700">4 × 16:16</text>
    <text x="350" y="370" text-anchor="middle" fill="#9291a4" font-size="13">96 BPM · phrase</text>
  </svg>`;
}

function measureRhythmShape(measure) {
  const tracks = [
    { key: 'kick', name: drumNames[0], radius: 25, color: '#73a4ff', width: 3 },
    { key: 'snare', name: drumNames[1], radius: 35, color: '#ff6c78', width: 2 }
  ];
  return `<svg class="measure-rhythm-shape" viewBox="0 0 100 100" role="img" aria-label="Measure ${measure + 1}: ${tracks.map(track => `${track.name}, ${drumPattern[track.key][measure].join(', ') || 'no hits'}`).join('; ')}">
    <circle cx="50" cy="50" r="42" fill="#171820" stroke="#414050"/>
    ${tracks.map(track => {
      const positions = drumPattern[track.key][measure];
      if (track.name === 'None' || !positions.length) return '';
      const vertices = positions.map(beat => {
        const angle = ((beat - 1) * 22.5 - 90) * Math.PI / 180;
        return [50 + track.radius * Math.cos(angle), 50 + track.radius * Math.sin(angle)];
      });
      if (vertices.length === 1) return `<circle cx="${vertices[0][0]}" cy="${vertices[0][1]}" r="2" fill="${track.color}"/>`;
      const tag = vertices.length === 2 ? 'polyline' : 'polygon';
      return `<${tag} points="${vertices.map(vertex => vertex.map(value => value.toFixed(2)).join(',')).join(' ')}" fill="none" stroke="${track.color}" stroke-width="${track.width}" stroke-linejoin="round"/>`;
    }).join('')}
  </svg>`;
}

function shape() {
  const whitePositions = notes.map((note, i) => note[2] ? [284, i] : null).filter(Boolean);
  const chordPositions = [2, 5, 9].map(i => [177, i]);
  const keys = notes.map(([letter, solfege, white], i) => {
    const renderKey = (lower = false) => {
    const [x, y] = point(lower ? 153 : 218, i);
    const [hx, hy] = point(302, i);
    const selected = chord.has(letter);
    const label = letter;
    const secondary = solfege;
    const fill = selected ? '#303e60' : (white ? '#282a36' : '#1a1b25');
    const stroke = selected ? '#779cfa' : (white ? '#595967' : '#343440');
    const inner = lower ? 123 : 184;
    const outer = lower ? 181 : 250;
    const wedge = points([[inner, i - .5], [outer, i - .5], [outer, i + .5], [inner, i + .5]]);
    return `<g class="note-key ${white ? '' : 'key-sharp'} ${lower ? 'lower-key' : ''}" role="button" tabindex="0" aria-label="${letter}, ${solfege}, ${lower ? 'lower octave' : 'upper octave'}${i === 0 ? ', clock anchor at 12 o’clock' : ''}${i === 2 ? ', scale anchor' : ''}" data-note="${label}" data-octave="${lower ? 'lower' : 'upper'}">
      <polygon class="key-shape" points="${wedge}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
      <text class="key-letter" x="${x}" y="${y - 2}" text-anchor="middle" dominant-baseline="middle">${label}</text>
      <text class="key-do" x="${x}" y="${y + 15}" text-anchor="middle">${lower ? 'lower' : secondary}</text>
      ${lower ? '' : `<text class="hour" x="${hx}" y="${hy + 3}" text-anchor="middle">${i === 0 ? '12' : i === 2 ? '⚓ 2' : i}</text>`}
    </g>`;
    };
    return renderKey() + renderKey(true);
  }).join('');
  return `<svg class="shape-svg" viewBox="0 0 620 620" role="group" aria-label="Chromatic dodecagon, D at twelve o’clock and E scale anchor">
    <defs>
      <radialGradient id="glow"><stop stop-color="#6553a0" stop-opacity=".17"/><stop offset="1" stop-color="#6553a0" stop-opacity="0"/></radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <circle cx="310" cy="310" r="235" fill="url(#glow)"/>
    <polygon points="${polygon(184)}" fill="#151720" stroke="#42404f"/>
    <polygon points="${polygon(164)}" fill="none" stroke="#30303e" stroke-dasharray="3 7"/>
    <polygon points="${points(whitePositions)}" fill="none" stroke="#e4e0ea" stroke-opacity=".5" stroke-width="1.4"/>
      ${keys}
      <g pointer-events="none"><polygon points="${points(chordPositions)}" fill="#739dff" fill-opacity=".09" stroke="#78a8ff" stroke-width="2"/>
      ${chordPositions.map(([r, p]) => { const [x, y] = point(r, p); return `<circle cx="${x}" cy="${y}" r="7" fill="#81aaff" opacity=".35" filter="url(#blur)"/><circle cx="${x}" cy="${y}" r="3.5" fill="#a0bdff"/>`; }).join('')}</g>
    <rect x="231" y="267" width="158" height="86" rx="12" fill="#1e1f2c" stroke="#454252"/>
    <text x="310" y="290" text-anchor="middle" fill="#9291a4" font-size="9" font-weight="700" letter-spacing="1.5">PLAYED NOTES</text>
    <text id="shape-main" x="310" y="318" text-anchor="middle" fill="#a9c3ff" font-size="22" font-weight="700">Em</text>
    <text id="shape-detail" x="310" y="338" text-anchor="middle" fill="#a09faf" font-size="10">E  ·  G  ·  B</text>
  </svg>`;
}

function miniRhythmShape() {
  return `<svg class="mini-shape" viewBox="0 0 700 700" role="img" aria-label="${drumNames.join(' and ')} rhythm shapes">
    <circle cx="350" cy="350" r="290" fill="#171820" stroke="#414050" stroke-width="3"/>
    ${drumShapes()}
  </svg>`;
}

function notesSidebar() {
  return `<section class="card preview-card"><div class="card-title"><h2>Rhythm</h2><a href="rhythm.screenshot.html">Open view →</a></div>
    <div class="preview-content">${miniRhythmShape()}<div><strong>4 × 16:16</strong><p>96 BPM</p></div></div></section>
    <section class="card preview-card"><div class="card-title"><h2>Tune</h2><a href="tune.screenshot.html">Open view →</a></div>
    <div class="preview-content"><span class="mini-tune">${tunePhraseShape(0, 0)}</span><div><strong>Chess all day</strong><p>Notes and rhythm · Phrase 1</p></div></div></section>
    <section class="card chat"><div class="card-title"><h2>Chat</h2>${icon('spark')}</div>
    <button type="button" class="capabilities-button" id="chat-capabilities" aria-expanded="false" aria-controls="chat-capabilities-list">See what we can do</button>
    <p id="chat-capabilities-list" hidden>Ask about music, change settings, or control playback and notes through the app-control API.</p>
    <div role="log" aria-label="Chat conversation"></div>
    <p>What do you want to do?</p><div class="suggestions">
      <button type="button">Import a song from YouTube.</button>
      <button type="button">Set the instrument sound (guitar riffs from American Pie).</button>
      <button type="button">Make the rhythm more bouncy.</button>
    </div><form id="chat-form"><label class="sr-only" for="chat-input">Your message</label><input id="chat-input" placeholder="Ask TuneShape…" autocomplete="off"><button type="submit" aria-label="Send message">↑</button></form></section>`;
}

function musicControls() {
  return `<div class="board-header music-controls">
    <div class="selectors">
      <label class="control"><span class="selector-label">Scale</span><select><option>Chromatic</option><option>Major</option><option>Minor</option><option selected>Klezmer (5th)</option><option>Romanian</option><option>Moroccan</option></select></label>
      <label class="control"><span class="selector-label">Key</span><select>${['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B'].map(key => `<option ${key === 'E' ? 'selected' : ''}>${key}</option>`).join('')}</select></label>
    </div>
    <div class="notes-controls">
      <label class="control"><span class="selector-label">Chord</span><select id="chord-mode"><option>Single finger</option><option>Auto</option><option>3 finger</option><option>Off</option></select></label>
      <label class="control"><span class="selector-label">Chord progression</span><input class="progression" value="Em, Em, F, Em"></label>
    </div>
  </div>`;
}

const melodyMeasures = [
  [['D', 1, 4], ['E', 5, 4], ['F', 9, 8]],
  [['E', 1, 4], ['F', 5, 4], ['D', 9, 8]],
  [['E', 1, 4], ['F', 5, 4], ['C', 9, 2], ['C', 11, 2], ['D', 13, 4]],
  [['B', 1, 4], ['D', 5, 4], ['D', 9, 8]]
];
const endingMeasure = [['F', 1, 3], ['D', 4, 2], ['D', 6, 2], ['E', 8, 1], ['E', 9, 1], ['E', 10, 1], ['z', 11, 2], ['D', 13, 4]];
const measureChords = [['Em'], ['Em'], ['F'], ['Em']];
const exampleLyrics = [
  'I watch her playing chess all day',
  'She moves her pieces, calm and sure',
  'A little smile can light the way',
  'And every game leaves room for more'
];
const phraseMeasures = phrase => melodyMeasures.map((measure, index) =>
  phrase === 3 && index === 3 ? endingMeasure : measure
);
const chordNotes = { Em: ['E', 'G', 'B'], F: ['F', 'A', 'C'] };
const notePoint = (index, radius = 37) => {
  const angle = (index * 30 - 90) * Math.PI / 180;
  return [50 + radius * Math.cos(angle), 50 + radius * Math.sin(angle)];
};

function chordGlyph(chords) {
  const colors = ['#83b7ff', '#e5a5ff'];
  const vertices = Array.from({ length: 12 }, (_, i) => notePoint(i - .5, 43).join(',')).join(' ');
  return `<g class="chord-layer" transform="translate(305 305) scale(.9)">
    <polygon points="${vertices}" fill="#171925" stroke="#646078" stroke-width="1.5"/>
    ${chords.map((name, i) => `<polygon points="${chordNotes[name].map(note => notePoint(notes.findIndex(item => item[0] === note)).join(',')).join(' ')}" fill="${colors[i]}" fill-opacity=".08" stroke="${colors[i]}" stroke-width="2"/>`).join('')}
    <text x="50" y="55" text-anchor="middle" fill="#e1dcf5" font-size="12" font-weight="700">${chords.join(' / ')}</text>
  </g>`;
}

function playedNoteGlyph(event, index) {
  const [x, y] = phrasePoint(285, event.position);
  const noteIndex = notes.findIndex(([name]) => name === event.note);
  const vertices = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 - 90) * Math.PI / 180;
    return [12 * Math.cos(angle), 12 * Math.sin(angle)];
  });
  const edge = offset => {
    const angle = ((noteIndex + offset) * 30 - 90) * Math.PI / 180;
    return [12 * Math.cos(angle), 12 * Math.sin(angle)].map(value => value.toFixed(2)).join(' ');
  };
  return `<g class="played-note" data-note="${event.note}" data-position="${event.position}" data-duration="${event.duration}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)})">
    <title>Note ${event.note}, measure ${event.measure + 1}, subdivision ${event.subdivision}, duration ${event.duration}/16</title>
    <polygon points="${vertices.map(vertex => vertex.map(v => v.toFixed(2)).join(',')).join(' ')}" fill="#20212e" stroke="#ffe38c" stroke-width="2"/>
    <path d="M 0 0 L ${edge(-.5)} L ${edge(.5)} Z" fill="#ffe38c" fill-opacity=".85"/>
    <text x="0" y="4" text-anchor="middle" fill="#fff3a3" font-size="11" font-weight="700">${event.note}</text>
  </g>`;
}

function tunePhraseShape(phrase, measure) {
  const timeline = phraseMeasures(phrase).flatMap((bar, barIndex) =>
    bar.map(([note, subdivision, duration]) =>
      ({ note, subdivision, duration, measure: barIndex, position: phrasePosition(barIndex, subdivision) }))
  );
  const events = timeline.filter(event => event.note !== 'z');
  const segments = [];
  let segment = [];
  timeline.forEach(event => {
    if (event.note === 'z') {
      if (segment.length > 1) segments.push(segment);
      segment = [];
    } else {
      segment.push(event.position);
    }
  });
  if (segment.length > 1) segments.push(segment);
  return `<svg class="tune-phrase-visual" viewBox="0 0 700 700" role="img" aria-label="Phrase ${phrase + 1}, connected melody notes with the chord for measure ${measure + 1}">
    <circle cx="350" cy="350" r="300" fill="#171820" stroke="#414050"/>
    ${[0, 1, 2, 3].map(index => {
      const [x, y] = phrasePoint(325, index * 16);
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" fill="#aaa8bd" font-size="14">M${index + 1}</text>`;
    }).join('')}
    <g class="tune-drums">${drumShapes()}</g>
    ${segments.map(positions => `<polyline class="melody-line" data-positions="${positions.join(',')}" points="${phrasePoints(285, positions)}" fill="none" stroke="#ffe38c" stroke-opacity=".7" stroke-width="2"/>`).join('')}
    ${events.map(playedNoteGlyph).join('')}
    ${chordGlyph(measureChords[measure])}
  </svg>`;
}

function tuneBoard() {
  return `<div class="tune-board">
    <div class="tune-heading"><div><span class="micro">FOUR PHRASES · 4 × 16:16</span><h2>I watch her playing chess all day</h2><p>Illustrative timing and lyrics · design preview</p></div>
      <div class="show-options"><span>Show:</span><label><input id="show-drums" type="checkbox"> drums</label><label><input id="show-chords" type="checkbox" checked> chords</label></div></div>
    <div class="phrase-select" role="group" aria-label="Select phrase">${[0, 1, 2, 3].map(i => `<button type="button" class="phrase-button ${i === 0 ? 'active' : ''}" data-phrase="${i}" aria-pressed="${i === 0}">Phrase ${i + 1}${i === 3 ? ' · ending' : ''}</button>`).join('')}</div>
    <div class="phrase-shape">${tunePhraseShape(0, 0)}</div>
    <div class="chord-select" role="group" aria-label="Select current measure and chord">${measureChords.map((chords, i) => `<button type="button" class="chord-button ${i === 0 ? 'active' : ''}" data-measure="${i}" aria-pressed="${i === 0}">Measure ${i + 1} · ${chords.join(' / ')}</button>`).join('')}</div>
    <p class="tune-caption" id="phrase-description"></p>
    <div class="example-lyrics"><span class="micro">EXAMPLE LYRICS · TIMING NOT YET ALIGNED</span>${exampleLyrics.map(line => `<p>${line}</p>`).join('')}</div>
    <p class="tune-caption">Example subdivisions and durations are illustrative; loudness is not yet encoded. Playback is unavailable.</p>
  </div>`;
}

const previewVerse = [
  [['1.2', '1', 'I'], ['(+12)', '1', 'am'], ['(-2)', '1', 'here'], ['(-1)', '1', 'for']],
  [['(-2)', '4', 'you']],
  [['0', '1', 'you'], ['(+12)', '1', 'are'], ['(-2)', '1', 'here'], ['(-1)', '1', 'for']],
  [['(-2)', '4', 'me']],
  [['(0)', '1', 'so'], ['(-7)', '1', 'why'], ['(+12)', '1', 'do'], ['(-2)', '1', 'we']],
  [['(-1)', '1', 'con_'], ['(-2)', '1', 'tin_'], ['(-2)', '1', 'ue'], ['(-2)', '1', 'figh']],
  [['-(-1)', '1', 'ting'], ['(0)', '1', 'and'], ['(0)', '1', 'ca-'], ['(+2)', '1', 'nnot']],
  [['(-4)', '1', 'ag'], ['(+2)', '1', 'ree']]
];
function resolvePreviewVerse(verse) {
  let position = 12;
  return verse.map((measure, measureIndex) => measure.map(([pitch, duration, lyric], eventIndex) => {
    if (measureIndex !== 0 || eventIndex !== 0) {
      const jump = pitch === '-(-1)' ? '(-1)' : pitch;
      const match = jump.match(/^\(?([+-]?\d+)\)?$/);
      if (!match) throw new Error(`Invalid preview pitch: ${pitch}`);
      position += Number(match[1]);
    }
    const octave = Math.floor(position / 12);
    const hour = ((position % 12 + 12) % 12 + 1) % 12 + 1;
    return [pitch, duration, lyric, `${octave}.${hour}`];
  }));
}
const resolvedVerse = resolvePreviewVerse(previewVerse);
const sourceChorus = [
  [['1.2', '2', 'toot!'], ['z', '2', '–'], ['(+12) 2.2', '2', 'toot!'], ['z', '2', '–']],
  [['(-2) 1.12', '3', 'too'], ['z', '1', '–'], ['(+2,0) 2.2', '1', 'toodoot'], ['2.2', '3', '']]
];
const scoreEvents = events => `<div class="verse-events">${events.map(([pitch, duration, lyric, resolved]) => {
  const absolute = (resolved || pitch).match(/^(\([^)]*\)\s*)?(\d+)\.(-?\d+)$/);
  const note = absolute ? notes[((Number(absolute[3]) % 12) + 12) % 12] : null;
  const pitchMarkup = absolute
    ? `${absolute[1] ? `<span class="score-relative">${absolute[1]}</span>` : ''}<span class="absolute-pitch"><small>${absolute[2]}.</small><strong>${absolute[3]}</strong></span><span class="letter-name" hidden>${note[0]}</span><span class="solfege-name" hidden>${note[1]}</span>${resolved && pitch !== resolved ? `<span class="score-relative">${pitch}</span>` : ''}`
    : `<span class="score-relative">${pitch}</span>`;
  return `<div class="verse-event"><div class="verse-pitch">${pitchMarkup}<span class="note-duration">:${duration}</span></div><div class="score-lyrics">${lyric}</div></div>`;
}).join('')}</div>`;
const ecgMeasure = [
  ['2.2', '2', 'BEEP'], ['z', '2', ''], ['2.2', '2', 'BEEP'], ['z', '2', '']
];
const footOpening = [
  { beat: 1, sound: 'Rest', duration: 1, lyric: '–' },
  { beat: 2, sound: 'Foot', duration: 1, lyric: '' },
  { beat: 3, sound: 'Rest', duration: 1, lyric: '–' },
  { beat: 4, sound: 'Foot', duration: 1, lyric: '' }
];
const heartbeatOpening = [
  [
    { beat: 1, sound: 's', duration: 1, lyric: 'tha' },
    { beat: 2, sound: 'T', duration: 2, lyric: 'thum' },
    { beat: 4, sound: 'Rest', duration: 1, lyric: '–' }
  ],
  [{ beat: 1, sound: 'Rest', duration: 4, lyric: '–' }]
];
const andalusian = [
  [
    { beat: 1, sound: 'Foot', duration: 1, lyric: 'ti' },
    { beat: 2, sound: 'Stick', duration: 1, lyric: 'tah' },
    { beat: 3, sound: 'Rest', duration: 1, lyric: '–' },
    { beat: 4, sound: 'Stick', duration: 1, lyric: 'tah' }
  ],
  [
    { beat: 1, sound: 'Foot', duration: 1, lyric: 'ta' },
    { beat: 2, sound: 'Foot', duration: 1, lyric: 'ta' },
    { beat: 3, sound: 'Stick', duration: 1, lyric: 'tum' },
    { beat: 4, sound: 'Rest', duration: 1, lyric: '–' }
  ],
  [
    { beat: 1, sound: 'Foot', duration: 1, lyric: 'ta' },
    { beat: 2, sound: 'Stick', duration: 1, lyric: 'tah' },
    { beat: 3, sound: 'Rest', duration: 2, lyric: '– –' }
  ],
  [
    { beat: 1, sound: 'Stick', duration: 1, lyric: 'ti' },
    { beat: 2, sound: 'Stick', duration: 1, lyric: 'ti' },
    { beat: 3, sound: 'Foot', duration: 1, lyric: 'tah' },
    { beat: 4, sound: 'Rest', duration: 1, lyric: '–' }
  ]
];
const percussionRow = (label, events) => `<div class="percussion-row" aria-label="${label}">
  <div class="percussion-label">${label}</div><div class="percussion-events">${events.map(event =>
    `<div class="percussion-event" style="grid-column: ${event.beat} / span ${event.duration}"><span>Beat ${event.beat}</span><strong>${event.sound}:${event.duration}</strong><span>${event.lyric}</span></div>`
  ).join('')}</div></div>`;

function notationBoard() {
  return `<div class="notation-board">
    <header class="song-header">
      <div><span class="micro">TUNESHAPE SONG · TUNOTES</span><h2>Two To Do</h2><p>Words and tune by Moussa Yashir aka Pashute</p></div>
      <dl class="song-metadata"><div><dt>Signature</dt><dd>4/4</dd></div><div><dt>Note unit</dt><dd>1/16</dd></div><div><dt>Scale</dt><dd>Klezmer (5th) · E · G♯ / A♭</dd></div><div><dt>Chords</dt><dd>Em · Em · F · Em</dd></div></dl>
      <p class="basic-tune"><strong>Basic tune</strong> mi (octave up) mi, (down) re, (up) mi-mi; (octave down) mi mi (up) fa, (down and up) re-mi</p>
    </header>
    <fieldset class="notation-display"><legend>Display</legend>
      <label><input id="show-duration" type="checkbox" checked> Duration</label>
      <label><input id="show-octave-hour" type="checkbox" checked> octave.hour</label>
      <label><input id="show-letter" type="checkbox"> letter</label>
      <label><input id="show-solfege" type="checkbox"> solfege</label>
      <label><input id="show-explicit-repeat" type="checkbox" checked> explicit repeat</label>
    </fieldset>
    <div class="notation-options">
      <label>Measures per phrase <input id="phrase-measures" type="number" min="1" max="64" value="16"></label>
      <label>Measures per row <input id="measures-per-row" type="number" value="4" readonly></label>
      <fieldset><legend>Lyrics</legend><label><input type="checkbox"> Original</label><label><input type="checkbox"> Syllabic</label></fieldset>
      <label>Duration 1 / <input id="notation-duration" type="number" min="1" value="16"></label>
      <label>BPM <input id="notation-bpm" type="number" min="1" value="96"></label>
      <fieldset><legend>Pitch</legend><label><input type="radio" name="notation-mode" value="absolute" checked> Absolute</label><label><input type="radio" name="notation-mode" value="relative"> Relative</label></fieldset>
    </div>
    <div class="notation-help"><strong>Clock anchor: D · 12 o’clock</strong><span>Absolute: <code>octave.hour:duration</code> · Relative: <code>+/-semitones:duration</code> · Rest: <code>z:duration</code></span><span>Across measures: <code>(span: n)</code> · Position: <code>(beat: 2.5/8)</code> = 5/16 · Prefix/suffix instructions: <code>(cresc, pp, ff, pizz)</code></span></div>
    <p class="notation-label">ECG OPENING · EIGHT BEEPS ACROSS MEASURES 1–4 · THEN THE SINGER</p>
    <div id="notation-measures" class="notation-measures" aria-label="Two To Do score measures">
      ${Array.from({ length: 12 }, (_, index) => {
        const opening = index < 4;
        const events = opening ? ecgMeasure : resolvedVerse[index - 4];
        const content = `<div class="score-position">${opening ? 'Sound: ECG · notes on beats 1 and 3' : 'Voice: woman singer'}</div>${index === 0 ? '<span class="repeat-open">×8 {</span>' : ''}${scoreEvents(events)}${index === 3 ? '<span class="repeat-close">}</span>' : ''}`;
        const percussion = opening
          ? percussionRow('Foot drum', footOpening) + (index < 2 ? percussionRow('Heartbeat', heartbeatOpening[index]) : '')
          : percussionRow('Andalusian percussion', andalusian[(index - 4) % andalusian.length]);
        return `<section class="score-measure" aria-label="Measure ${index + 1}"><h3>Measure ${index + 1}</h3>${content}${percussion}</section>`;
      }).join('')}
    </div>
    <p class="percussion-score"><strong>Percussion</strong> Opening heartbeat: <code>s:1 T:2 z:1 | z:4</code> (tha thum). The Andalusian pattern continues through the supplied lyrics: <code>F s z s | F F s z | F s z2 | s s F z</code>.<br>F = foot drum (one beat), s = stick (one beat), z = silence (one beat), z2 = silence (two beats).</p>
    <details class="source-fragment"><summary>Earlier source chorus · repeat three times</summary>
      <p class="notation-disclaimer">Source fragment; its position relative to the verse above is unspecified.</p>
      <div class="notation-measures" aria-label="Earlier source chorus measures">
        ${Array.from({ length: 8 }, (_, index) => {
          if (index >= 6) return `<section class="score-measure" aria-label="Unspecified measure"><h3>Not supplied</h3></section>`;
          return `<section class="score-measure" aria-label="Chorus measure ${index + 1}"><h3>Chorus ${index + 1}</h3>
            ${index === 0 ? '<span class="repeat-open">×3 {</span>' : ''}
            <div class="${index >= 2 ? 'repeated-chorus' : ''}">${scoreEvents(sourceChorus[index % 2])}</div>
            ${index >= 2 ? `<span class="collapsed-chorus" hidden>Repeat chorus ${index % 2 + 1}</span>` : ''}
            ${index === 5 ? '<span class="repeat-close">}</span>' : ''}
            <div class="percussion-row"><div class="percussion-label">Andalusian percussion</div><div class="score-position">Pattern position not specified</div></div>
          </section>`;
        }).join('')}
      </div>
    </details>
    <p class="notation-disclaimer">Source notation, including the earlier punchline, remains in <a href="song.yaml">song.yaml</a>. Verse jumps are expanded using E at hour 2 as the octave boundary; the small annotations retain the supplied jumps. The hyphen before <code>(-1) ting</code> continues the lyric. Relative-only notes in the earlier source fragment are not converted.</p>
  </div>`;
}

function sideContent() {
  if (view === 'tunotes') return `<section class="card"><div class="card-title"><h2>Tunotes</h2><span class="badge">PREVIEW</span></div><p class="subtle">A space for your tune's notation. Editing is not available in this design preview.</p></section>`;
  if (view === 'rhythm') {
    return `<section class="card rhythm-card"><div class="card-title"><h2>Rhythm entry</h2><span class="badge">4 × 16:16</span></div>
      <p class="pattern-hint">Choose up to two drums. Enter hit positions 1–16, separated by spaces or commas. Leave blank for silence.</p>
      <form id="rhythm-form" novalidate>
        <div class="drum-choices">${['Blue · inner', 'Red · outer'].map((label, slot) => `<label>${label}<select name="drum-${slot}">${drumTypes.map(name => `<option ${name === drumNames[slot] ? 'selected' : ''}>${name}</option>`).join('')}</select></label>`).join('')}</div>
        <div class="measure-entries">${Array.from({ length: 4 }, (_, i) => `<fieldset><legend>Measure ${i + 1}</legend>
          <div class="measure-entry-shape" data-measure="${i}">${measureRhythmShape(i)}</div><div class="measure-inputs">
          <label><span class="rhythm-blue">Blue</span><input name="kick-${i}" aria-label="Measure ${i + 1}, blue drum hits" value="${drumPattern.kick[i].join(' ')}" placeholder="No hits"></label>
          <label><span class="rhythm-red">Red</span><input name="snare-${i}" aria-label="Measure ${i + 1}, red drum hits" value="${drumPattern.snare[i].join(' ')}" placeholder="No hits"></label>
          </div></fieldset>`).join('')}</div>
        <p id="rhythm-error" class="rhythm-error" role="alert"></p>
        <button class="apply-rhythm" type="submit">Update rhythm</button>
      </form><p class="pattern-hint">Preview settings last for this browser tab; no audio or MIDI.</p></section>`;
  }
  if (view === 'tune') return `<section class="card"><div class="card-title"><h2>In this tune</h2><span class="badge">E · KLEZMER (5TH)</span></div>
    <span class="micro">CHORD PROGRESSION</span><div class="tune-list">${['Em', 'Em', 'F', 'Em'].map((name, i) => `<div class="tune-item"><span>0${i + 1}</span><span>${name}</span></div>`).join('')}</div>
    <div class="divider"></div><div class="detail-row"><span>Time signature</span><strong>4 / 4</strong></div><div class="detail-row"><span>Tempo</span><strong>96 BPM</strong></div></section>`;
  return `<section class="card"><div class="card-title"><h2>Chord details</h2><span class="badge">MINOR</span></div>
    <div class="chord-name">Em <span>E minor</span></div><div class="note-pills"><span>E</span><span>G</span><span>B</span></div>
    <div class="divider"></div><div class="detail-row"><span>Root note</span><strong>E</strong></div><div class="detail-row"><span>Chord quality</span><strong>Minor triad</strong></div><div class="detail-row"><span>Scale context</span><strong>E · Klezmer (5th)</strong></div></section>`;
}

const current = views[view];
document.getElementById('app').innerHTML = `<div class="app-shell">
  <header class="topbar"><div class="brand"><span class="brand-mark">✳</span><span>TuneShape</span><small>v1.0.1</small></div>
    <div class="top-center"><div class="navigation-row"><nav class="view-switch" aria-label="Screen previews">${Object.entries(views).map(([key, item]) => `<a href="${item.file}" class="${view === key ? 'active' : ''}" ${view === key ? 'aria-current="page"' : ''}>${icon(item.icon)} ${item.label}</a>`).join('')}</nav>
      <a class="show-notation" href="Tunotes.screenshot.html" aria-label="Show Tunotes">Show Tunotes</a></div>
      <div class="transport-controls" role="group" aria-label="Transport controls">
        <button type="button" class="transport-text" data-preview-action="New">New</button><button type="button" class="transport-text" data-preview-action="Load">Load…</button>
        ${['rewind', 'back', 'play', 'pause', 'stop', 'record', 'forward', 'end'].map(action => `<button type="button" class="transport-button ${action}" data-action="${action}" aria-label="${action[0].toUpperCase() + action.slice(1)}" title="${action[0].toUpperCase() + action.slice(1)}">${icon(action)}</button>`).join('')}
        <span class="transport-time">00:00 <span>/</span> 00:16 · Measure: 27:2/4</span>
      </div></div>
    <div class="top-actions"><div class="header-metronome"><button type="button" class="icon-button metronome" id="metronome-button" aria-label="Metronome" aria-pressed="false">${icon('metronome')}</button><label class="sr-only" for="metronome-sound">Metronome sound</label><select id="metronome-sound"><option>Finger snap</option></select><label class="sr-only" for="metronome-volume">Metronome volume</label><input id="metronome-volume" type="range" min="0" max="100" value="75" disabled></div><button class="icon-button" id="settings-button" aria-label="Settings" aria-expanded="false" aria-controls="settings">${icon('menu')}</button>
      <section class="settings" id="settings" aria-label="Settings" hidden><div class="card-title"><h2>Settings</h2><button type="button" class="transport-text" id="settings-close">Close</button></div>
        <form id="settings-form">
        <fieldset><legend>Appearance and language</legend><label>Scheme <select aria-label="Color scheme"><option>Dark V</option></select></label><button type="button" class="language-button" disabled>Language</button></fieldset>
        <fieldset><legend>MIDI</legend><label>Input <select><option>None</option></select></label><label>Output <select><option>None</option></select></label><p>Allow MIDI access in Chrome site settings and connect a device.</p></fieldset>
        <fieldset><legend>Note display and labels</legend><label><input type="checkbox" checked> Letters</label><label><input type="checkbox" checked> Solfege</label><label><input type="checkbox"> Octave</label><label><input type="checkbox" checked> Show hours</label><label><input type="checkbox"> Interval</label><label>Anchor <select><option>D3 · 12 o'clock</option></select></label></fieldset>
        <fieldset><legend>Notation and playback</legend><label>Pitch <select><option>Absolute</option><option>Relative</option></select></label><label>Duration <select><option>1/16</option></select></label><label>Measures per phrase <input type="number" min="1" max="64" value="16"></label><label>Measures per row <input type="number" min="1" max="8" value="4"></label><label><input type="checkbox"> Original lyrics</label><label><input type="checkbox"> Syllabic lyrics</label><label>Signature <input value="4/4"></label><label>Tempo <input type="number" min="1" value="96"></label><label>Metronome sound <select><option>Finger snap</option></select></label><label>Volume <input type="range" min="0" max="100" value="75"></label></fieldset>
        <fieldset><legend>Chat and app control</legend><label>AI provider <select><option>Not configured</option></select></label><label>API key <input type="password" autocomplete="off" placeholder="Not configured"></label><label><input type="checkbox"> Allow app-control actions</label><p>Destructive actions require confirmation.</p></fieldset>
        <fieldset><legend>Diagnostics</legend><label><input type="checkbox"> Debugging / testing mode</label><label><input type="checkbox"> Detailed status</label></fieldset>
        <button type="submit" class="apply-rhythm">Apply</button><p id="settings-feedback" role="status"></p></form></section></div>
  </header>
  <main class="workspace"><div class="intro"><div><span class="eyebrow">YOUR CREATIVE SPACE / ${current.label.toUpperCase()}</span><h1>${current.title}</h1><p>Play the music you see. See the music you play.</p></div><div class="intro-label"><span class="live-dot"></span> A LITTLE SPACE TO CREATE</div></div>
    <div class="layout ${view === 'tunotes' ? 'notation-layout' : ''}"><section class="board" aria-label="${current.label} shape">
      ${view === 'notes' || view === 'tune' ? musicControls() : view === 'rhythm' ? `<div class="board-header"><div class="selectors"><div><span class="selector-label">Phrase</span><span class="selector-value">4 × 16:16 <span class="chevron">⌄</span></span></div>
      <div><span class="selector-label">Tempo</span><span class="selector-value">96 BPM <span class="chevron">⌄</span></span></div></div>
      <span class="board-hint"><span class="hint-icon">?</span> Four measures · 16 subdivisions each</span></div>` : ''}
      ${view === 'tunotes' ? notationBoard() : view === 'tune' ? tuneBoard() : `<div class="shape-wrap">${view === 'rhythm' ? rhythmShape() : shape()}</div>
      <div class="board-footer">${view === 'rhythm' ? `<span class="legend"><i class="blue"></i> ${drumNames[0]}</span><span class="legend"><i class="red"></i> ${drumNames[1]}</span>` : '<span class="legend"><i></i> White keys</span><span class="legend"><i class="blue"></i> Em chord</span><span class="legend"><i class="purple"></i> E scale anchor</span>'}</div>`}</section>
      ${view === 'tunotes' ? '' : `<aside class="sidebar">${view === 'notes' ? notesSidebar() : view === 'rhythm' ? sideContent() : `${sideContent()}<section class="card activity"><div class="card-title"><h2>${view === 'tune' ? 'Your session' : 'A little inspiration'}</h2><span class="subtle">✳</span></div>
      <div class="activity-line"><span class="activity-icon">${icon('spark')}</span><span><strong>${view === 'rhythm' ? 'Start with a pulse' : 'See how it all connects'}</strong>${view === 'rhythm' ? 'Every beat has a place.' : 'Music is a shape waiting to happen.'}</span></div>
      <div class="activity-line"><span class="activity-icon">${icon('clock')}</span><span><strong>Take your time</strong>Experiment, listen, and explore.</span></div></section>`}</aside>`}</div>
    <div class="status" role="status" aria-live="polite"><span class="status-dot"></span><b>STATUS</b><span id="status-message">No file loaded</span></div>
  </main></div>`;

const statusMessage = document.getElementById('status-message');
if (rhythmStorageError) statusMessage.textContent = rhythmStorageError;
const settings = document.getElementById('settings');
const settingsButton = document.getElementById('settings-button');
settingsButton.addEventListener('click', event => {
  settings.hidden = !settings.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!settings.hidden));
});
function closeSettings() {
  settings.hidden = true;
  settingsButton.setAttribute('aria-expanded', 'false');
  settingsButton.focus();
}
document.getElementById('settings-close').addEventListener('click', closeSettings);
settings.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeSettings();
});
document.getElementById('settings-form').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('settings-feedback').textContent = 'Settings are not saved in this design preview.';
});
document.getElementById('metronome-button').addEventListener('click', () => {
  statusMessage.textContent = 'Design preview only · Metronome sound is not available';
});
document.querySelectorAll('[data-preview-action]').forEach(button => {
  button.addEventListener('click', () => {
    statusMessage.textContent = `Design preview only · ${button.dataset.previewAction} is not available`;
  });
});
document.querySelectorAll('.transport-button').forEach(button => {
  button.addEventListener('click', () => {
    statusMessage.textContent = `Design preview only · ${button.dataset.action === 'record' ? 'Recording' : 'Playback'} is not available`;
  });
});
if (view === 'rhythm') {
  const form = document.getElementById('rhythm-form');
  const error = document.getElementById('rhythm-error');
  form.addEventListener('submit', event => {
    event.preventDefault();
    error.textContent = '';
    const formData = new FormData(form);
    const names = [formData.get('drum-0'), formData.get('drum-1')];
    if (!names.every(name => drumTypes.includes(name)) || (names[0] !== 'None' && names[0] === names[1])) {
      error.textContent = 'Choose two different drums, or select None for an unused slot.';
      return;
    }
    const pattern = { kick: [], snare: [] };
    for (const [slot, key] of ['kick', 'snare'].entries()) {
      for (let measure = 0; measure < 4; measure++) {
        const input = form.elements.namedItem(`${key}-${measure}`);
        const value = input.value.trim();
        if (value && (!/^\d+(?:[\s,]+\d+)*$/.test(value) || names[slot] === 'None')) {
          error.textContent = `Measure ${measure + 1}, ${slot === 0 ? 'blue' : 'red'}: enter hit numbers, or clear them when no drum is selected.`;
          input.focus();
          return;
        }
        const hits = value ? value.split(/[\s,]+/).map(Number) : [];
        if (hits.some(hit => hit < 1 || hit > 16) || new Set(hits).size !== hits.length) {
          error.textContent = `Measure ${measure + 1}, ${slot === 0 ? 'blue' : 'red'}: use unique positions from 1 to 16.`;
          input.focus();
          return;
        }
        pattern[key].push(hits.sort((a, b) => a - b));
      }
    }
    try {
      sessionStorage.setItem('tuneshape-rhythm-preview', JSON.stringify({ names, pattern }));
    } catch (storageError) {
      error.textContent = 'Could not save this preview in your browser tab. Check your browser storage settings.';
      return;
    }
    drumNames = names;
    drumPattern.kick = pattern.kick;
    drumPattern.snare = pattern.snare;
    document.querySelector('.shape-wrap').innerHTML = rhythmShape();
    document.querySelectorAll('.measure-entry-shape').forEach(element => {
      element.innerHTML = measureRhythmShape(Number(element.dataset.measure));
    });
    const legends = document.querySelectorAll('.board-footer .legend');
    legends[0].lastChild.textContent = ` ${drumNames[0]}`;
    legends[1].lastChild.textContent = ` ${drumNames[1]}`;
    statusMessage.textContent = 'Rhythm updated for this browser tab · Design preview only, no MIDI is sent';
  });
}
if (view === 'tune') {
  const showChords = document.getElementById('show-chords');
  const showDrums = document.getElementById('show-drums');
  let selectedPhrase = 0;
  let selectedMeasure = 0;
  const renderTune = () => {
    const container = document.querySelector('.phrase-shape');
    container.innerHTML = tunePhraseShape(selectedPhrase, selectedMeasure);
    container.querySelector('.chord-layer').style.display = showChords.checked ? '' : 'none';
    container.querySelector('.tune-drums').style.display = showDrums.checked ? '' : 'none';
    const syllable = { D: 're', E: 'mi', F: 'fa', C: 'do', B: 'ti', z: 'z' };
    document.getElementById('phrase-description').textContent = phraseMeasures(selectedPhrase).map((measure, i) =>
      `${i + 1}: ${measure.map(([note, start, duration]) => `${syllable[note]} (${start}, ${duration}/16)`).join(' · ')}`
    ).join('   |   ');
  };
  showChords.addEventListener('change', renderTune);
  showDrums.addEventListener('change', renderTune);
  document.querySelectorAll('.phrase-button').forEach(button => {
    button.addEventListener('click', () => {
      selectedPhrase = Number(button.dataset.phrase);
      document.querySelectorAll('.phrase-button').forEach(option => {
        option.classList.toggle('active', option === button);
        option.setAttribute('aria-pressed', String(option === button));
      });
      renderTune();
    });
  });
  document.querySelectorAll('.chord-button').forEach(button => {
    button.addEventListener('click', () => {
      selectedMeasure = Number(button.dataset.measure);
      document.querySelectorAll('.chord-button').forEach(option => {
        option.classList.toggle('active', option === button);
        option.setAttribute('aria-pressed', String(option === button));
      });
      renderTune();
    });
  });
  renderTune();
}
if (view === 'tunotes') {
  const phraseInput = document.getElementById('phrase-measures');
  const rowInput = document.getElementById('measures-per-row');
  const container = document.getElementById('notation-measures');
  const updateNotation = () => {
    const phraseCount = Number(phraseInput.value);
    const perRow = Number(rowInput.value);
    if (!phraseInput.checkValidity() || !rowInput.checkValidity() || !Number.isInteger(phraseCount) || !Number.isInteger(perRow)) {
      statusMessage.textContent = 'Enter 1–64 measures per phrase and 1–8 measures per row.';
      return;
    }
    const relative = document.querySelector('input[name="notation-mode"]:checked').value === 'relative';
    container.style.setProperty('--measures-per-row', perRow);
    statusMessage.textContent = rhythmStorageError || (relative ? 'Relative notation conversion is not available in this design preview.' : 'No file loaded');
  };
  phraseInput.addEventListener('change', updateNotation);
  rowInput.addEventListener('change', updateNotation);
  document.querySelectorAll('input[name="notation-mode"]').forEach(input => input.addEventListener('change', updateNotation));
  const displayOptions = () => {
    document.querySelectorAll('.note-duration').forEach(element => {
      element.hidden = !document.getElementById('show-duration').checked;
    });
    document.querySelectorAll('.absolute-pitch').forEach(element => {
      element.hidden = !document.getElementById('show-octave-hour').checked;
    });
    document.querySelectorAll('.letter-name').forEach(element => {
      element.hidden = !document.getElementById('show-letter').checked;
    });
    document.querySelectorAll('.solfege-name').forEach(element => {
      element.hidden = !document.getElementById('show-solfege').checked;
    });
    const expanded = document.getElementById('show-explicit-repeat').checked;
    document.querySelectorAll('.repeated-chorus').forEach(element => { element.hidden = !expanded; });
    document.querySelectorAll('.collapsed-chorus').forEach(element => { element.hidden = expanded; });
  };
  document.querySelectorAll('.notation-display input').forEach(input => input.addEventListener('change', displayOptions));
  displayOptions();
  updateNotation();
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
});
if (view === 'notes') {
  const capabilities = document.getElementById('chat-capabilities');
  capabilities.addEventListener('click', () => {
    const list = document.getElementById('chat-capabilities-list');
    list.hidden = !list.hidden;
    capabilities.setAttribute('aria-expanded', String(!list.hidden));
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
