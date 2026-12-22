# Visuals v1.0.1.1

This document is meant to give the exact visual requirements, in accordance with the TuneShape visual mockups in `docs/dev/plan/`. The screenshots are HTML implementations shared through `screen.css` and `screen.js`; they are design previews, not part of the music software.

[Notes](notes.screenshot.html) · [Rhythm](rhythm.screenshot.html) · [Tune](tune.screenshot.html) · [Tunotation](TunoTation.screenshot.html)

## 1. Shared application shell

### Header

1. Use a dark application shell with a subtle radial background, `TuneShape` brand mark, and version label `v1.0.1`.
2. The header contains four view links:
   - Rhythm: drum icon
   - Notes: keyboard icon
   - Tune: speaker icon
   - Tunotation: score icon
3. Highlight the current view and expose it as `aria-current="page"`.
4. Include a top-center `Show` link that opens the TunoTation screen.
5. Include preview transport controls: << Rewind, < Back (1 measure) |> Play / || Pause. [ ] Stop. () Record,  > Forward, >> End
6. Include [New] button that clears all. 
7. Include [Load...] button that chooses a TunoTation .tuno file to load .
8. Include [Show Tunotes] button that opens the TunoTation page. 
9. Show the elapsed/total time and current Measure:Note. 
   (In the mockup show it as `00:00 / 00:16 Measure: 27:2/4`).
10. Current note shows last measure and note played, and optionally its duration into time in note dimensions. 
eg. absolute: 27:1.4:8/16(3) means measure 27 is playing octave 1, hour 4 (that's G#) duration 8/16 and already played for the duration of 3 of them. 
11. All transport-clicks function as expected, playing the notes, if recorded or loaded. 
With no notes the transport buttons are disabled. 
   - Record:
      - Red LED inside button lights up.
      - Depends on view-state and records percussion, notes, or chords (as TunoTation in memory)
      - Saves notes and durations in the set mode: absolute (default) or relative.
      - If Chord is on, it records the chords.
      - In a future version it records Style sections and audio loops.
      - In a future version it loads midi to TunoTation.
      - On the Future TonoTation page there will be an Export as text, and Export as MIDI.
   - Other actions: Plays back as expected. Moves forward or backwards. 
11. The menu button opens the settings sidebar with instructions to allow Chrome MIDI 
12. This sidebar can be closed and exposes `aria-expanded` / `aria-controls`.

### Workspace

1. Above the main board, show an eyebrow for the current screen and the view-specific intro title:
   - Rhythm: `Feel the rhythm.`
   - Notes: `Your new instrument.`
   - Tune: `Bring it together.`
   - TunoTation: `Write the music.`
2. Display the shared motto `Play the music you see. See the music you play.` below the title.
3. The bottom status bar is a live-region status line. Its default text is `No file loaded`.
4. Non-TunoTation layouts use a main board plus a right sidebar. TunoTation uses a full-width notation board.
5. Responsive behavior:
   - At 900 px and below, sidebar cards move below the board.
   - At 760 px and below, the header becomes a two-row layout and the navigation fills the center row.
   - At 600 px and below, navigation labels/icons become compact, auxiliary hints hide, and the sidebar becomes a single column.

### Explicit preview limits

1. MIDI, playback, metronome sound, recording, and relative-notation conversion are implemented in version 1.1 but the mockup html files for a preview snapshots do not funciton.

2. The functionality definition of the app is defined elswhere. This file only deals with the look and feel and detailed layout. 

3. During testing, console messages replace the MIDI playing.

4. Remove the status messages from the mockup screens' status bars. And then delete this line. 

## 2. Central control area: 
  In all three shape views, `Rhythm`, `Notes` and `Tune`, there is a central rounded rectangle control area. 
  2.1  In the Rhythm view the area shows the style and bpm. 
  2.2 In the Notes view the center shows the note and the chord if available. 
  2.3 In the Tune view the center shows the current chord. 
  See the views' details for each. 

## 2. Notes screen

### 2.1 Visual keyboard

1. Render a clock-like chromatic dodecagon with #D   (Re) anchored at twelve o'clock.
2. The twelve chromatic positions, clockwise from twelve o'clock, are:
   `D/Re, D♯/Ri, E/Mi, F/Fa, F♯/Fi, G/Sol, G♯/Si, A/La, A♯/Li, B/Ti, C/Do, C♯/Di`.
3. Render two nested octave keys for each position:
   - Inner/lower octave
   - Outer/upper octave
4. Natural keys and sharps use the visual keyboard palette:
   - Natural keys use a medium dark fill.
   - Sharp keys use a darker fill.
   - The active played keys use a blue-tinted fill. (in the preview screenshots this is the Am active keys.
   - In future versions: We'll have Lighting Animation. 
5. In the Preview: Draw the complete white-key polygon and the Am triangle `A-C-E` over the keyboard.
6. The center panel identifies the chord and its notes. 
For the preview write: `Am`, `A · C · E`, and `PLAYED NOTES`.
7. Add a glowing radial background, subtle inner dodecagon,
8. If settings/Labels has Show hours/ Add hour labels around the outer ring,
9. Add an anchor marker on the key of the designated scale key. 
``In the preview set it on 12.``

### 2.4 Notes-view Controls (some shared with other views)

1. Scale control:  
   Notes and Tune views have a shared scale control on the top left corner, of the view. 
   (not above the view as done in an early version. That should be corrected and then remove this line) 

   1.1 Scale: `Chromatic` V   Key: `C` V
   1.2 Other scale options are: `Major`, `Minor`, `Klezmer`, `Romanian`, `Moroccan`,
   1.3 Keys are: C C#/Db D D#/Eb E F F#/Gb G
   1.4 In the preview show scale `Minor` and key `D`. 
   
2. Metronome:
   2.1 Top right of header has a Metronome control icon (default off) and dropdown for metronom sound default: `Finger snap`

   2.2 and a (disabled when metronom disabled) horizontal volume slider:
   default 75% when on. 
   2.3 Clicking the metronome button sets the status to 
       `Metronome {signature: n/m, bpm: nnn}`.
       and plays the metronome. 
   2.4 Metronome accent  and speed are set according to settings from the Rhythm view controls.

   
4. Chord automation controls:
   4.1 The following are shared on both the `Tune` and `Notes` views: 
     a. Chord-play mode and 
     b. Chord Progression On the top right of the view
   4.2 the Chord-play Mode reads: 
        Chord: `Single finger`
      4.2.1 Other options are `auto`, `3 finger`, `off`.  
      4.2.2 Use the default for the preview.
  
   4.3 `Chord progression` displays the planned or detected chord progression.
      4.3.1 The code progression reads (as seen in the previews): 
          Chord Progression: `G, C, D, Am`.
      4.3.2 By default it is empty. Editable, and may be autodetected (but not overwritten) unless played. 
   6.2  Chord progression attempts to show on same line after Chord
4.1.0 These two controls should be in their correct location and removed from the current main panel top right)
      

### The Notes view

8. Playing a note
   8.1 A note key is played by a click, or by instructions in the chat.
   8.2 

10. Activation updates the center note and status:
   - Note: {[+/- interval], octave.hour:letter[#] (solfege)}
   - Note notation parts are determined in the settings note display section. 
   - Status: should show if in `debugging` or `testing` mode.
11. The keyboard remains a preview: key selection is visual and sends no MIDI.

### Notes sidebar

1. `Rhythm` preview card:
   - Opens `rhythm.screenshot.html`.
   - Shows the saved/current mini rhythm shape.
   - Displays `4 × 16:16` and `96 BPM`.
2. `Tune` preview card:
   - Opens `tune.screenshot.html`.
   - Shows the first tune phrase.
   - Displays `Chess all day` and `Notes and rhythm · Phrase 1`.
3. `Chat` card:
   - Prompt: `What do you want to do?`
   - Suggestion: `Import a song from YouTube.`
   - Suggestion: `Set the instrument sound (guitar riffs from American Pie).`
   - Suggestion: `Make the rhythm more bouncy.`
   - Text input placeholder: `Ask TuneShape…`
   - Send button icon: `↑`
4. Clicking a suggestion copies it into the chat input and focuses the field.
5. Submitting the chat form updates status to `Chat is not available`; it does not send or generate chat.

## 3. Rhythm screen

### Rhythm phrase

1. Display a four-measure, 16-subdivision phrase: `4 × 16:16`, 64 positions.
2. The main circular rhythm visual has measure labels `M1` through `M4`.
3. The central text is `4 × 16:16` with `96 BPM · phrase`.
4. Each of the two selectable drum slots has its own track shape:
   - Blue slot is the inner radius, 175 units in the 700-unit SVG viewBox, color `#73a4ff`, 8-unit stroke.
   - Red slot is the outer radius, 245 units in the viewBox, color `#ff6c78`, 4-unit stroke.
5. Render one hit as a circle, two hits as a polyline, and three or more hits as a polygon.
6. A blue-slot polygon has a subtle blue fill regardless of the selected drum; the red-slot shape is outline-only.
7. Example data:
   - Kick/bass drum: measures hit at `1, 5, 9` in every measure.
   - Snare: `3, 4, 5` / `3, 4, 5` / `4` / `3, 5`.
8. Drum shapes have titles; the full rhythm visual's accessible description identifies drum names and hit positions by measure.
9. The board footer uses dynamic blue/red legends for the currently selected drum names.

### Drum entry panel

1. The side panel is titled `Rhythm entry` with badge `4 × 16:16`.
2. Show the hint `Choose up to two drums. Enter hit positions 1–16, separated by spaces or commas. Leave blank for silence.`
3. Blue/inner and Red/outer dropdown choices use the drum list:
   `None, Kick · bass drum, Snare, Hi-hat · open, Hi-hat · closed, Tom · low, Tom · high, Cymbal · crash, Cymbal · ride, Rimshot, Hand clap`.
4. Default slots are `Kick · bass drum` in blue and `Snare` in red.
5. Display four `Measure 1`–`Measure 4` fieldsets.
6. Each measure has a mini circular rhythm shape (100-unit SVG viewBox) and two hit-position inputs:
   - Blue
   - Red
7. Hit input placeholders say `No hits`.
8. Default and example input values use hit positions separated by spaces.

### Rhythm validation and persistence

1. Both drum slots must be different when both select an actual drum.
2. `None` may be used for an unused slot.
3. Hit text must contain only digits separated by spaces or commas.
4. Reject hit values outside `1–16`, duplicate positions, and hit entries for a slot set to `None`.
5. Sort valid hits before storing and rendering.
6. Show inline validation text in `rhythm-error` and do not apply the rhythm. Invalid hit inputs receive focus.
7. On success, save the names and four-measure pattern under `sessionStorage` key `tuneshape-rhythm-preview`.
8. Restore the saved rhythm across views in the current browser tab.
9. Validate restored data for two names, four measures, integer positions `1–16`, sorted unique positions, and None/no-hit consistency.
10. If storage is unavailable or saved data is invalid, show a status warning and fall back to the example rhythm.
11. Update rhythm is a visual-only preview; status text is `Rhythm updated for this browser tab · Design preview only, no MIDI is sent`.
12. No rhythm audio or MIDI is sent.

## 4. Tune screen

### Tune board

1. Heading: `I watch her playing chess all day`.
2. Subheading: `Illustrative timing and lyrics · design preview`.
3. Phrase selector contains:
   - `Phrase 1`
   - `Phrase 2`
   - `Phrase 3`
   - `Phrase 4 · ending`
4. Each phrase is a four-measure circular visual, with measure labels `M1`–`M4`.
5. The drums checkbox is unchecked by default.
6. The chords checkbox is checked by default.
7. Changing Show Drums or Show Chords rerenders the central visual immediately.
8. The phrase buttons and chord/measure buttons expose active/pressed state.

### Melody and notes

1. Chord progression is `G, C, D, Am`.
2. Phrase 1 uses:
   - M1: D at 1 for 4, E at 5 for 4, F at 9 for 8
   - M2: E at 1 for 4, F at 5 for 4, D at 9 for 8
   - M3: E at 1 for 4, F at 5 for 4, C at 9 for 2, C at 11 for 2, D at 13 for 4
   - M4: B at 1 for 4, D at 5 for 4, D at 9 for 8
3. Phrases 1–3 repeat the melody above.
4. Phrase 4 replaces M4 with the ending:
   `F (1, 3), D (4, 2), D (6, 2), E (8, 1), E (9, 1), E (10, 1), pause (11, 2), D (13, 4)`.
5. Represent each played note with a small dodecagon and a bright note wedge and label.
6. Include note name, measure, subdivision, and duration in the SVG title.
7. Draw an outer melody line through consecutive played-note positions.
8. Break the melody line at pauses. Do not draw across a pause.
9. Brightness and border thickness are reserved for future loudness indication; loudness is not encoded in this preview.
10. The rendered duration and subdivision placement are illustrative, not an aligned score or playback timing.

### Chords and lyric preview

1. Render the current chord as a small clock-like glyph in the center.
2. Chord glyph mappings:
   - G: `G, B, D`
   - C: `C, E, G`
   - D: `D, F♯, A`
   - Am: `A, C, E`
3. Measure/chord buttons select M1–M4 and `G`, `C`, `D`, or `Am`.
4. The glyph renderer supports superimposed chord triangles, but the current buttons select one chord per measure.
5. Percussion shapes are hidden by default through the Drums checkbox.
6. Example lyrics are:
   - `I watch her playing chess all day`
   - `She moves her pieces, calm and sure`
   - `A little smile can light the way`
   - `And every game leaves room for more`
7. Label timing and lyric alignment as not yet aligned.
8. Show the syllable/readout for every selected phrase: `re`, `mi`, `fa`, `do`, `ti`, or `z`, plus `(start, duration/16)`.

### Tune sidebar

1. `In this tune` card contains the chord progression with numbered items `01 G`, `02 C`, `03 D`, `04 Am`.
2. Show time signature `4 / 4` and tempo `96 BPM`.
3. `Your session` card contains:
   - `See how it all connects — Music is a shape waiting to happen.`
   - `Take your time — Experiment, listen, and explore.`
4. Final Tune caption states: `Example subdivisions and durations are illustrative; loudness is not yet encoded. Playback is unavailable.`

## 5. Tunotation screen

### Notation layout

1. Tunotation shows only notation controls and measure tables; it has no Rhythm view and no sidebar.
2. Default values:
   - Measures per phrase: `16`
   - Measures per row: `4`
   - Lyrics: Original unchecked, Syllabic unchecked
   - Duration: `1/16`
   - BPM: `96`
   - Pitch: Absolute
   - Anchor: `D3` at twelve o'clock

### Controls and validation

1. Measures per phrase accepts integers `1–64`.
2. Measures per row accepts integers `1–8`.
3. Invalid combinations update status to `Enter 1–64 measures per phrase and 1–8 measures per row.`
4. Duration denominator and BPM are number inputs with a minimum of 1; changing them does not update the example tables.
5. Rerender measure tables when phrase count, row count, or pitch mode changes.
6. The Lyrics checkboxes are visual controls only and do not alter table output in this preview.
7. Relative mode has no example-note conversion; empty/example-less cells show `—`.

### Tune syntax

1. Absolute pitch format: `octave.hour:duration`, for example `3.12:4/16`.
2. Relative pitch format: `+/-semitones:duration`.
3. Pause format: `z:duration`.
4. A duration crossing measures uses `(span: n)`, where `n` is the number of additional measures spanned.
5. An optional new-measure position uses `(beat: 2.5/8)`; this represents `5/16`.
6. Prefix/suffix instructions use parentheses and comma-separated values, for example `(cresc, pp, ff, pizz)`.
7. The syntax is illustrative help; notation editing and conversion are not implemented.

### Measure tables

1. Render a grid with `--measures-per-row` columns, horizontally scrollable when needed.
2. Each table is captioned `Measure 1` through `Measure N`.
3. Tables use two columns: `Start` and `Note : duration`.
4. Absolute mode renders the first 16 measures from the example tune data as start/duration rows.
5. Absolute pitch hours use:
   - D: `12`
   - E: `2`
   - F: `3`
   - C: `10`
   - B: `9`
6. Example row format is `start/16` in the first column and `3.hour:duration/16` in the second column.
7. A pause is displayed as `z:duration/16`.
8. Empty measures display `—`.
9. Relative mode marks the status `Relative notation conversion is not available in this design preview.` and does not invent converted pitch values.
10. The bottom disclaimer is `Illustrative notes only · Recording and notation conversion are not available in this preview.`

## 6. Shared visual system

1. Primary background: near-black `#0c0d13` to `#181a2b`.
2. Main panels use dark blue/charcoal gradients and thin `#2a2a38` borders.
3. Primary accent: lavender `#a28cff` / `#aa96ff`.
4. Blue rhythm, chord, and inner-key accents: `#73a4ff` / `#83b7ff`.
5. Red rhythm/snare accent: `#ff6c78`.
6. Tune/melody accent: pale yellow `#ffe38c`.
7. Status and muted copy use subdued gray-lavender text.
8. Buttons and links have visible hover/focus states; keyboard focus uses a lavender outline.
9. SVG text uses DM Sans / Space Grotesk; key labels are pointer-events none.
10. Cards use roughly 16 px radii, 8–12 px control radii, and restrained shadows.
