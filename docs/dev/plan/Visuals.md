# Visuals v1.0.1.1

## 1. Shared
1. Visual mockups; no MIDI, playback, metronome audio, recording, or chat.
2. TuneShape v1.0.1 banner.
3. Navigation: Rhythm / drum; Notes / keyboard; Tune / speaker; Tunotation / score.
4. Motto: Play the music you see. See the music you play.
5. [Notes](notes.screenshot.html) · [Rhythm](rhythm.screenshot.html) · [Tune](tune.screenshot.html) · [Tunotation](TunoTation.screenshot.html).
6. Top-center transport: play / pause / record / stop; elapsed / total time; preview only.
7. Show link beside navigation: opens Tunotation.

## 2. Notes
1. Twelve chromatic keys clockwise; D / Re at twelve o'clock.
2. Inner keys: lower octave; outer keys: upper octave.
3. Anchor: scale anchor; example D at twelve o'clock.
4. Scale: minor; key: D; no chord dropdown in scale area.
5. Metronome: off; sound dropdown: Finger snap.
6. Chord mode: Single finger; progression: G, C, D, Em.
7. Right strip: small Rhythm shape; small Tune-in-rhythm shape with chord and notes; Chat.
8. Chat prompt: What do you want to do?
9. Suggestions: Import a song from YouTube; set instrument sound to guitar riffs from American Pie; make the rhythm more bouncy.

## 3. Rhythm
1. Phrase: four measures of sixteen sixteenth-note subdivisions; 64 positions.
2. Kick / bass drum: thick inner blue shape; subdivisions 1, 5, 9 in each measure.
3. Snare: red outer shape; subdivisions 3, 4, 5 / 3, 4, 5 / 4 / 3, 5.
4. Drum families: 1. Snare; 2. Hi-hat open / closed; 3. Tom low / high; 4. Cymbals crash / ride; 5. Kick; 6. Extra rimshot / hand clap.
5. Tempo: 96 BPM; lines between played drum positions.
6. Rhythm screen side entry: four single-measure shapes; up to two selected drum types; positions 1–16; blank for silence.
7. Update rhythm: visual preview only; shared across previews in the current browser tab; no audio or MIDI.

## 4. Tune
1. Progression: G, C, D, Am.
2. Four-measure rhythm shape; small Notes shape at each played note position; bright note label.
3. Show controls: drums unchecked; chords checked.
4. Percussion shapes hidden by default; no drum audio.
5. Small current-chord Notes shape in center; choose measure and chord; multiple chords as superimposed triangles.
6. Outer line connecting played notes; no line across pauses; brightness and border thickness: future loudness indication.
7. Melody: re mi faaa / mi fa reee / mi fa dodo re / ti re reee; repeat three times.
8. Final phrase: first three measures repeated; ending faa re re mimimi z reeee.
9. Subdivision placement and durations: illustrative; original example lyrics; no playback.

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
