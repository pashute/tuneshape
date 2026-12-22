# Visuals v1.0.1.1

## 1. Shared
1. Visual mockups; no MIDI, playback, metronome audio, recording, or chat.
2. TuneShape v1.0.1 banner.
3. Navigation: Rhythm / drum; Notes / keyboard; Tune / speaker; Tunotation / score.
4. Motto: Play the music you see. See the music you play.
5. [Notes](notes.screenshot.html) · [Rhythm](rhythm.screenshot.html) · [Tune](tune.screenshot.html) · [Tunotation](TunoTation.screenshot.html).

## 2. Notes
1. Twelve chromatic keys clockwise; D / Re at twelve o'clock.
2. Inner keys: lower octave; outer keys: upper octave.
3. Anchor: scale anchor; example D at twelve o'clock.
4. Scale: minor; key: D; no chord dropdown in scale area.
5. Metronome: off; sound dropdown: Finger snap.
6. Chord mode: Single finger; progression: G, C, D, Em.
7. Right strip: small Rhythm shape; small Tune shape; Chat.
8. Chat prompt: What do you want to do?
9. Suggestions: Import a song from YouTube; set instrument sound to guitar riffs from American Pie; make the rhythm more bouncy.

## 3. Rhythm
1. Four 4/4 bars; sixteen beats; thin rim divisions.
2. Kick / bass drum: blue; beats 1, 5, 9; beat 13 skipped.
3. Snare: beats 2–4 in each bar; beat 1 of each bar skipped.
4. Drum families: 1. Snare; 2. Hi-hat open / closed; 3. Tom low / high; 4. Cymbals crash / ride; 5. Kick; 6. Extra rimshot / hand clap.
5. Tempo: 96 BPM; step toggles: visual preview only.

## 4. Tune
1. Progression: G, C, D, Am.
2. Four measures; individual beat notes; bright, larger selected note on small note shape.
3. Show controls: drums unchecked; chords checked.
4. Percussion absent by default; no drum audio.
5. Chord shapes inside each measure; two chords as superimposed crossing triangles.
6. Chord quality / style labels where space permits.

## 5. Tunotation
1. Notes and tune only; no rhythm view; colored spreadsheet-style measure tables.
2. Default: 16 measures per phrase; 4 measures per row; 1/16 duration; 96 BPM.
3. Lyrics options: original; syllabic; both unchecked.
4. Pitch modes: relative / absolute.
5. Octave anchor: lowest note at anchor hour; example D3 at 12 o'clock.
6. Absolute: space-delimited `octave.hournum:duration`.
7. Relative: space-delimited `+/-semitones:duration`.
8. Pause: `z:duration`.
9. Duration crossing measures: `(span: n)`; n = additional measures spanned.
10. Optional new-measure position: `(beat: 2.5/8)` = 5/16.
11. Prefix / suffix instructions: parentheses; comma-separated; `cresc`, `pp`, `ff`, `pizz`.
12. Example cells: absolute only; relative conversion not implemented.
