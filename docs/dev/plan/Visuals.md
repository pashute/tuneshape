# TuneShape visual requirements

This document specifies visual layout and presentation. Functionality appears
only where it explains a control or its state; detailed music and API behavior
belongs in the relevant functional specifications. The HTML
[mockups](#mockup-previews) illustrate the design and are secondary to these
requirements. Their existing look, colors and shapes remain intact when
controls move.

## Shared layout

- **Header:** TuneShape mark and version appear with Rhythm/Notes/Tune/Tunotes
  navigation, Show Tunotes, transport, metronome and Settings. The selected
  view is identified by `aria-current="page"`.
- **View introduction:** Eyebrow and title sit above `Play the music you see.
  See the music you play.` Rhythm, Notes and Tune have a main board with a
  right sidebar; Tunotes has a full-width board. The bottom status line is a
  live region and normally reads `No file loaded`.
- **Responsive layout:** At 900px and below, sidebar cards sit below the board.
  At 1200px and below, the header has two rows, with navigation on row two. At
  600px and below, header actions have their own row, navigation is compact,
  auxiliary hints are hidden and the sidebar is single-column. Controls remain
  labeled, keyboard accessible and usable without horizontal page overflow.

### Header and transport

- **Controls:** View navigation and Show Tunotes are centered. Transport order
  is Rewind, Back one measure, Play/Pause, Stop, Record, Forward one measure
  and End, alongside New, Load, elapsed/total time and current measure/note.
  New clears current work; Load selects a `.tuno` file.
- **Availability:** Actions that need recorded or loaded music are disabled;
  Record remains available for a new recording. Recording has a red indicator
  and follows the selected view, pitch mode and chord mode. Transport and
  current position reflect playback.
- **Position display:** An optional current-note readout may include octave,
  hour, duration and elapsed duration, for example `27:1.4:8/16(3)`.
- **Metronome:** An on/off button, sound selector and volume slider sit at the
  header's top right. Defaults are off, Finger snap and 75%; volume is disabled
  while off. Accent and tempo follow Rhythm settings.
- **Settings toggle:** `aria-expanded` and `aria-controls` reflect whether the
  menu button's Settings panel is open.

### Common board controls

- **Scale and chords:** Scale and Key sit at upper left in Notes and Tune;
  Chord mode and editable Chord progression sit at upper right. They share one
  line where space allows and wrap on smaller screens. Scale options: Chromatic,
  Major, Minor, Klezmer (5th), Romanian and Moroccan. Key offers all twelve
  chromatic keys, including enharmonic names. Chord mode offers Single finger,
  Auto, 3 finger and Off. Progression starts empty; detection may suggest one
  but never silently replaces edited content.
- **Central display:** Rhythm shows style and BPM; Notes shows the current note
  and available chord; Tune shows the current chord. The rounded rectangle,
  circular shapes and colors remain consistent with the existing design.

## Rhythm view

- **Board:** Title `Feel the rhythm.` The circular phrase has measure labels,
  style and BPM in the center, and blue inner/red outer percussion shapes.
  One hit is a point, two a line and three or more a polygon; blue has subtle
  fill and red is outline-only. The footer identifies selected drums.
- **Accessibility:** The board description identifies the drums and their
  positions.
- **Controls:** Phrase/measure length, time signature, subdivision, tempo and
  style on the board. Rhythm entry in the sidebar has two distinct selectable
  drums (or None), a small shape and hit-position inputs for each measure,
  inline validation and Update rhythm.
- **Validation and use:** Invalid input is identified without replacing the
  current rhythm. The selected signature and tempo also drive the metronome.
  Rhythm can be played, recorded and shown in Tune.

## Notes view

- **Keyboard:** Title `Your new instrument.` A clock-like chromatic dodecagon
  with D/Re at twelve o'clock and clockwise positions D/Re, D♯/Ri, E/Mi,
  F/Fa, F♯/Fi, G/Sol, G♯/Si, A/La, A♯/Li, B/Ti, C/Do and C♯/Di. Each
  position has inner lower- and outer upper-octave keys.
- **Shape and labels:** Naturals are medium-dark, sharps darker and active
  notes blue-tinted. The white-key polygon and current chord shape are visible.
  Hour labels appear when enabled in Settings, and the scale anchor is marked.
  The center shows the played note and chord; selectable note-label parts
  follow Settings.
- **Input and sidebar:** Keys work by pointer and keyboard and can be invoked
  through chat. The sidebar has linked Rhythm and Tune previews followed by
  chat.

## Tune view

- **Board:** Title `Bring it together.` Song title, phrase selector, circular
  four-measure phrase, current chord in the center, measure/chord selection
  and lyrics are visible.
- **Overlays and notes:** Show Drums and Show Chords toggle their overlays.
  Played notes have small dodecagons, highlighted wedges and labels connected
  in order; the melody line breaks at rests.
- **Accessibility and sidebar:** Accessible descriptions identify note,
  measure, subdivision and duration. The sidebar summarizes progression,
  signature and tempo. Phrase, measure and overlay selections expose active
  states.

## Tunotes view

- **Board:** Title `Write the music.` The full-width notation board contains
  song metadata, notation controls and measure tables, without a shape-view
  sidebar.
- **Controls:** Measures per phrase, original and syllabic lyric visibility,
  duration denominator, BPM, absolute/relative pitch and anchor. The display
  options at the top default to Duration, octave.hour and explicit repeat
  checked; letter and solfege unchecked.
- **Measures:** Each row has exactly four measures; the final row has empty
  placeholders when necessary. Each measure shows its own notes/durations
  with its lyrics underneath, aligned to their events. A grid or table aligns
  columns without tab
  characters; horizontal scrolling stays within the notation area. Editable
  fields, validation errors and current selection are clearly labeled.
- **Repeats:** With explicit repeat checked, every repeated measure shows its
  notes and lyrics again. With it unchecked, repeated measures may refer to
  the original passage. The repeat count and braces mark the first and last
  measures of the passage. For example, the source
  `x2{ 2.2:2 1.12:2, 1.10:4 } x2 {(+3)2.5:2 (-2)2.3:2 (0)2.3:1 (-1)2.3:3}`
  represents `three blind mice` twice, then `see how they run` twice. The
  four-measure score line writes out each pass:

  | Measure 1 | Measure 2 | Measure 3 | Measure 4 |
  | --- | --- | --- | --- |
  | `1 and · 2 and` | `1 and · 2 and` | `1 and · 2 and` | `1 and · 2 and` |
  | `three blind mice` | `three blind mice` | `see how they run` | `see how they run` |
  | `x2{ 2.2:2 1.12:2, 1.10:4` | `2.2:2 1.12:2, 1.10:4 }` | `x2{ (+3)2.5:2 (-2)2.3:2 (0)2.3:1 (-1)2.3:3` | `(+3)2.5:2 (-2)2.3:2 (0)2.3:1 (-1)2.3:3 }` |
- **Octave numbering:** An octave sequence starts at the scale's key. The
  Two To Do verse starts at `1.2`, which is not the lowest D on the current
  keyboard. Its E anchor is hour 2: adding 12 to `1.2` gives `2.2`, and
  subtracting 2 from `2.2` gives `1.12`. Notes outside the keyboard may use
  octave zero, such as `0.12`.
- **Notation syntax:** Syntax appears alongside the controls: absolute
  `octave.hour:duration`, relative `+/-semitones:duration`, rest `z:duration`,
  optional `(span: n)` for additional measures, `(beat: 2.5/8)` for a position,
  and parenthesized prefix/suffix instructions such as
  `(cresc, pp, ff, pizz)`.
- **Song display:** Two To Do is the preview. Its header contains title,
  credit, time signature, note unit, scale, key, basic tune and chord
  progression. Measure/position markers are parenthesized where needed.
  Lyrics appear under their own measure's notes. Repeat boundaries use `{` at the
  first measure and `}` at the final note or measure. No `Start` column is
  present. The note's hour number is prominent; relative jumps are smaller
  than surrounding note text. Supplied notation remains intact without
  invented timing.
- **Two To Do preview:** Klezmer (5th), key E, G♯/A♭, current chord Em and
  progression Em, Em, F, Em. The first four measures contain eight ECG
  `2.2:2 z:2` pairs, two per measure, with notes on beats 1 and 3 and BEEP
  as the lyric. The supplied sung verse follows.
- **Percussion:** Each measure has a percussion row showing the sound, beat,
  duration, pauses and percussion syllables. In the opening, the heartbeat
  is `s:1 T:2 z:1 | z:4` with `tha thum`, and a foot drum sounds on beats 2
  and 4 of each of the first four measures. The Andalusian pattern continues
  through the supplied lyrics:
  `F s z s | F F s z | F s z2 | s s F z`, with syllables
  `ti tah - tah | ta ta tum - | ta tah - - | ti ti tah -`.
  `F` is foot drum for one beat, `s` drumstick for one beat, `z` one beat
  of silence and `z2` two beats of silence.
- **Two To Do verse:** Relative jumps expand to octave.hour notes. Durations
  omitted in the supplied text are one beat; the hyphen before `(-1) ting`
  continues the lyric. After the four-measure ECG opening, the eight sung
  measures are:

  | Measure | Notes with duration and lyric |
  | --- | --- |
  | 1 | `1.2:1 I` · `2.2:1 am` · `1.12:1 here` · `1.11:1 for` |
  | 2 | `1.9:4 you` |
  | 3 | `1.9:1 you` · `2.9:1 are` · `2.7:1 here` · `2.6:1 for` |
  | 4 | `2.4:4 me` |
  | 5 | `2.4:1 so` · `1.9:1 why` · `2.9:1 do` · `2.7:1 we` |
  | 6 | `2.6:1 con_` · `2.4:1 tin_` · `2.2:1 ue` · `1.12:1 figh` |
  | 7 | `1.11:1 ting` · `1.11:1 and` · `1.11:1 ca-` · `1.1:1 nnot` |
  | 8 | `1.9:1 ag` · `1.11:1 ree` |
- **Song operations:** The app displays and edits songs, chooses pitch and
  lyric display modes, and loads and saves notation. Playback and recording
  share the header transport.

## Settings

- **Panel:** The header menu opens a dismissible Settings sidebar or panel
  using the same visual system. Controls are grouped and labeled for quick
  discovery.
- **MIDI:** Input/output selection, connection and permission state, and
  Chrome MIDI-enabling instructions are present. Errors are actionable.
- **Note display and labels:** Visible note-notation parts include letter,
  solfege, octave, hour and interval labels, plus Show hours. The
  twelve-o'clock anchor is selectable.
- **Notation and playback:** Controls cover absolute/relative pitch, default
  duration, phrase length, measures per row, lyrics, signature, tempo,
  metronome sound and volume. Shared settings are reflected in the corresponding
  view controls.
- **Chat and app control:** AI provider/connection and permissions for app
  actions. Never display saved credentials as plain text.
- **Diagnostics:** Debugging/testing mode and whether detailed status is shown.
- **Appearance and language:** The Scheme selector reads `Dark V`; a Language
  button is visible but has no behavior yet. Selectable themes are planned for
  version 1.1.
- **Feedback and access:** Labels and current values are explicit; validation
  is clear; save/apply and close actions are present; success/error feedback
  is visible. Closing is keyboard accessible and returns focus to the menu
  button.

## AI natural-language control chat

- **Controls:** The chat strip contains a See what we can do button,
  conversation history, suggestions, labeled input and Send. Available actions
  and examples appear from the button; suggestions copy into the input for
  review.
- **Operation:** Requests go to the configured AI service. The AI uses the
  documented app-control API tools to inspect or operate the app, not direct UI
  manipulation.
- **Feedback and safety:** Responses, action results, pending state and
  actionable connection/permission errors are visible. Configured permissions
  are respected; destructive actions require confirmation. API credentials
  stay out of conversation and client-side displays. Chat controls remain
  accessible when the sidebar moves below the board.

## Mockup previews

Available previews: [Rhythm](rhythm.screenshot.html),
[Notes](notes.screenshot.html), [Tune](tune.screenshot.html) and
[Tunotes](Tunotes.screenshot.html). They share
`screen.css` and `screen.js` and are visual previews, not the application.
Preview interactions demonstrate control locations and states; they do not
provide playback, MIDI, AI, notation conversion or persistence beyond the
browser-tab rhythm example.

### Mockup HTML defaults and example data

- **Header:** `v1.0.1`, `00:00 / 00:16`, `Measure: 27:2/4`; status:
  `No file loaded`. Preview metronome is off, Finger snap, 75%.
- **Notes and Tune:** Klezmer (5th), E, Single finger; example progression
  `Em, Em, F, Em`. Notes shape highlights Em (`E · G · B`), with D at hour 12
  and G♯/A♭ as the named accidental.
- **Rhythm:** Four measures of 16 subdivisions, 96 BPM; blue Kick hits 5 and
  13 in each measure, on every second beat; red Snare starts silent. The two
  slots support None, Kick, Snare, open/closed hi-hat, low/high tom,
  crash/ride cymbal, rimshot and hand clap. Valid changes can be retained in
  `sessionStorage` for the current browser tab.
- **Tune:** Four phrases, with drums hidden and chords shown initially. The
  illustrative melody and lyrics use the existing chess example; duration and
  lyric placement are illustrative rather than playback timing.
- **Tunotes:** Two To Do metadata and source notation from
  [`song.yaml`](song.yaml). Controls default to 16 measures per phrase, four
  per row, Original and Syllabic lyrics unchecked, duration `1/16`, 96 BPM,
  Absolute pitch and D anchor at twelve o'clock. The original source fragments
  remain in the song file without invented timing. The preview shows the added
  verse and the original repeated chorus; verse jumps expand to octave.hour.
  Letter and solfege labels are available for resolved notes; relative-only
  notes in the earlier source fragment are not converted.
- **Settings and chat:** The Settings preview shows the groups and controls
  above. The chat preview shows its capability button and an honest unavailable
  state on submission.

## Version 1.1: themes

- **Theme choice:** Selectable visual themes begin with Dark V and use a free
  package. The Settings preview shows the Scheme control before theme
  switching is implemented.

## Dark visual details

- **Shell and panels:** Existing dark radial shell from `#0c0d13` to
  `#181a2b`, charcoal/blue gradient panels, thin `#2a2a38` borders, restrained
  shadows, approximately 16px card radii and 8–12px control radii.
- **Accents:** Lavender (`#a28cff` / `#aa96ff`) is primary; blue
  (`#73a4ff` / `#83b7ff`) accents rhythm and chords; red (`#ff6c78`) is the
  second rhythm accent; pale yellow (`#ffe38c`) accents melody. Muted copy is
  gray-lavender.
- **Type and states:** DM Sans and Space Grotesk provide typography; hover
  states are visible and keyboard focus has a lavender outline.
