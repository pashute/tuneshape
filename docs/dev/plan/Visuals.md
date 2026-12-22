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
  Major, Minor, Klezmer, Romanian and Moroccan. Key offers all twelve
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
- **Controls:** Measures per phrase and per row, original and syllabic lyric
  visibility, duration denominator, BPM, absolute/relative pitch and anchor.
  Four measures per row is the default.
- **Measures:** Each measure shows positions and notes/durations, with lyrics
  aligned to their events. A grid or table aligns columns without tab
  characters; horizontal scrolling stays within the notation area. Editable
  fields, validation errors and current selection are clearly labeled.
- **Notation syntax:** Syntax appears alongside the controls: absolute
  `octave.hour:duration`, relative `+/-semitones:duration`, rest `z:duration`,
  optional `(span: n)` for additional measures, `(beat: 2.5/8)` for a position,
  and parenthesized prefix/suffix instructions such as
  `(cresc, pp, ff, pizz)`.
- **Song display:** Two To Do is the preview. Its header contains title,
  credit, time signature, note unit, measures per line, basic tune and chord
  progression. Lyrics and measure/position markers appear in parentheses,
  above or below the corresponding measure. Repeat boundaries use `{` at the
  first measure and `}` at the final note or measure. No `Start` column is
  present. The note's hour number is prominent; relative jumps are smaller
  than surrounding note text. Supplied notation remains intact without
  invented timing.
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
- **Notes and Tune:** Minor, D, Single finger; example progression `G, C, D,
  Am`. Notes shape highlights Am (`A · C · E`), with D at hour 12.
- **Rhythm:** Four measures of 16 subdivisions, 96 BPM; blue Kick hits 1, 5,
  9 in each measure; red Snare hits 3, 4, 5 / 3, 4, 5 / 4 / 3, 5. The two
  slots support None, Kick, Snare, open/closed hi-hat, low/high tom,
  crash/ride cymbal, rimshot and hand clap. Valid changes can be retained in
  `sessionStorage` for the current browser tab.
- **Tune:** Four phrases, with drums hidden and chords shown initially. The
  illustrative melody and lyrics use the existing chess example; duration and
  lyric placement are illustrative rather than playback timing.
- **Tunotes:** Two To Do metadata and source notation from
  [`song.yaml`](song.yaml). Controls default to 16 measures per phrase, four
  per row, Original and Syllabic lyrics unchecked, duration `1/16`, 96 BPM,
  Absolute pitch and D3 anchor at twelve o'clock. The source score remains
  unchanged, without invented timing.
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
