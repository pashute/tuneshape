# TuneShape visual requirements

This is the visual and layout specification for the application. Functionality is
described only where needed to explain a control or its state; detailed music and
API behavior belongs in the relevant functional specifications. The HTML
[mockups](#mockup-previews) illustrate the design and are secondary to these
requirements. Preserve their existing look, colors and shapes when moving controls.

## Shared visual system and layout

- Use the existing dark radial shell (`#0c0d13` to `#181a2b`), charcoal/blue
  gradient panels, thin `#2a2a38` borders, restrained shadows, approximately
  16px card radii and 8–12px control radii.
- Lavender (`#a28cff` / `#aa96ff`) is the primary accent, blue
  (`#73a4ff` / `#83b7ff`) the rhythm and chord accent, red (`#ff6c78`)
  the second rhythm accent, and pale yellow (`#ffe38c`) the melody accent.
  Muted copy is gray-lavender. Use DM Sans and Space Grotesk, visible hover
  states and a lavender keyboard-focus outline.
- The header contains the TuneShape mark and version, navigation for Rhythm,
  Notes, Tune and Tunotation, a Show Tunotes link, transport, metronome and
  settings. Identify the selected view with `aria-current="page"`.
- Below the header, show the current view's eyebrow and title, followed by
  `Play the music you see. See the music you play.` Rhythm, Notes and Tune use
  a main board and a right sidebar; Tunotation uses a full-width board. The
  bottom status line is a live region and normally says `No file loaded`.
- At 900px and below, move sidebar cards below the board. At 1200px and below,
  use a two-row header with navigation on the second row. At 600px and below,
  give header actions their own row, compact navigation, hide auxiliary hints
  and use a single-column sidebar.
  Controls remain labeled, keyboard accessible and usable without horizontal
  page overflow.

### Header and transport

Place the view navigation and Show Tunotes centrally. Group Rewind, Back one
measure, Play/Pause, Stop, Record, Forward one measure and End in order, together
with New, Load, elapsed/total time and current measure/note. New clears the
current work; Load selects a `.tuno` file. Disable transport actions that cannot
operate without recorded or loaded music; Record remains available to start a
new recording. Recording has a red indicator and follows the selected view,
pitch mode and chord mode. Transport and the current position reflect playback.
An optional current-note readout may include octave, hour, duration and elapsed
duration, for example `27:1.4:8/16(3)`.

Place the metronome at the top right of the header: an on/off button, sound
selector and volume slider. It defaults off, with Finger snap and 75% volume;
disable the volume slider while off. Its accent and tempo follow the Rhythm
settings. The menu button opens and closes Settings, with `aria-expanded` and
`aria-controls` reflecting the state.

### Common board controls

In the Notes and Tune boards, place Scale and Key at the upper left and Chord
mode and editable Chord progression at the upper right, on one line where space
permits and wrapped on smaller screens. Scale offers Chromatic, Major, Minor,
Klezmer, Romanian and Moroccan; Key offers all twelve chromatic keys, including
enharmonic names. Chord mode offers Single finger, Auto, 3 finger and Off.
The progression starts empty; detection may suggest a progression without
silently replacing an edited one.

Rhythm, Notes and Tune have a central rounded rectangle: it shows style and BPM
in Rhythm, the current note and available chord in Notes, and the current chord
in Tune. Keep the existing circular shapes and their colors.

## Rhythm view

Title: `Feel the rhythm.` The main board shows a circular phrase with measure
labels, style and BPM in the center, and blue inner and red outer percussion
shapes. One hit is a point, two a line and three or more a polygon; blue has a
subtle fill and red is outline-only. A footer identifies the selected drums.
The accessible description identifies the drums and their positions.

The board provides phrase/measure length, time signature, subdivision, tempo
and style controls. The sidebar provides Rhythm entry: two distinct selectable
drums (or None), a small shape and hit-position inputs for each measure, inline
validation and an Update rhythm action. Invalid input is identified and does
not replace the current rhythm. The selected signature and tempo also drive the
metronome. Rhythm can be played, recorded and shown in Tune.

## Notes view

Title: `Your new instrument.` Show a clock-like chromatic dodecagon with D/Re
at twelve o'clock and clockwise positions D/Re, D♯/Ri, E/Mi, F/Fa, F♯/Fi,
G/Sol, G♯/Si, A/La, A♯/Li, B/Ti, C/Do and C♯/Di. Each position has inner
lower- and outer upper-octave keys. Naturals are medium-dark, sharps darker,
and active notes blue-tinted. Draw the white-key polygon and the current chord
shape. Show hour labels when enabled in Settings and mark the scale anchor.
The center shows the played note and chord; selectable note-label parts follow
Settings. Keys are operable by pointer and keyboard, and can be invoked through
chat. The sidebar has linked Rhythm and Tune previews followed by chat.

## Tune view

Title: `Bring it together.` Show the song title, phrase selector, circular
four-measure phrase, current chord in the center, measure/chord selection and
lyrics. Show Drums and Show Chords toggle the corresponding overlays. Played
notes have small dodecagons, highlighted wedges and labels, connected in order;
break the melody line at rests. Show note, measure, subdivision and duration in
accessible descriptions. The sidebar summarizes progression, signature and
tempo. Phrase, measure and overlay selections expose their active states.

## Tunotation / Tunotes view

Title: `Write the music.` Use a full-width notation board with song metadata,
notation controls and measure tables, without a shape-view sidebar. Include
measures per phrase and per row, original and syllabic lyric visibility,
duration denominator, BPM, absolute/relative pitch and anchor. Default to four
measures per row. Show each measure's start positions and notes/durations, with
lyrics aligned to their events. A grid or table aligns columns without showing
tab characters; horizontal scrolling within the notation area is acceptable.
Clearly label editable fields, validation errors and the current selection.

Display the notation syntax alongside the controls: absolute
`octave.hour:duration`, relative `+/-semitones:duration`, rest `z:duration`,
optional `(span: n)` for additional measures, `(beat: 2.5/8)` for a position,
and parenthesized prefix/suffix instructions such as `(cresc, pp, ff, pizz)`.
The app must be able to display and edit the song, choose pitch and lyric
display modes, and load and save its notation. Playback and recording share
the header transport.

## Settings

The header menu opens a dismissible settings sidebar or panel, retaining the
same visual system. Group and label the controls so they can be located quickly:

- **MIDI:** input/output selection, connection and permission state, and
  instructions for enabling MIDI in Chrome. Show actionable errors.
- **Note display and labels:** choose the visible note-notation parts, letter,
  solfege, octave, hour and interval labels, and Show hours; choose the
  twelve-o'clock anchor.
- **Notation and playback:** absolute or relative pitch, default duration,
  phrase length, measures per row, lyrics, signature, tempo, metronome sound
  and volume. Reflect shared settings in the corresponding view controls.
- **Chat and app control:** AI provider/connection and permissions for
  application actions; never display saved credentials as plain text.
- **Diagnostics:** debugging/testing mode and whether detailed status is shown.

Use explicit labels, current values, clear validation, save/apply and close
actions, and visible success or error feedback. Closing must be keyboard
accessible and return focus to the menu button.

## AI natural-language control chat

The chat strip includes a top `See what we can do` button, conversation history,
suggestions, a labeled input and Send. The button exposes the available actions
and examples. Suggestions copy into the input for review. The chat sends the
user's request to the configured AI service; the AI uses the app-control API's
documented tools to inspect or operate the app rather than manipulating the UI
directly. Show responses, action results, pending state and actionable
connection or permission errors. Respect configured permissions and ask for
confirmation before destructive actions. Keep API credentials out of the
conversation and client-side displays. Chat controls remain accessible when
the sidebar moves below the board.

## Mockup previews

Open [Rhythm](rhythm.screenshot.html), [Notes](notes.screenshot.html),
[Tune](tune.screenshot.html) or [Tunotation](TunoTation.screenshot.html).
They share `screen.css` and `screen.js` and are visual previews, not the
application. Preview interactions demonstrate control locations and states;
they do not provide playback, MIDI, AI, notation conversion or persistence
beyond the browser-tab rhythm example.

### Mockup HTML defaults and example data

- Header: `v1.0.1`, `00:00 / 00:16`, `Measure: 27:2/4`; status:
  `No file loaded`. The preview metronome is off, Finger snap, 75%.
- Notes and Tune: Minor, D, Single finger; example progression `G, C, D, Am`.
  The Notes shape highlights Am (`A · C · E`), with D at hour 12.
- Rhythm: four measures of 16 subdivisions, 96 BPM; blue Kick hits 1, 5, 9
  in each measure; red Snare hits 3, 4, 5 / 3, 4, 5 / 4 / 3, 5.
  The two slots support None, Kick, Snare, open/closed hi-hat, low/high tom,
  crash/ride cymbal, rimshot and hand clap. Valid changes can be retained in
  `sessionStorage` for the current browser tab.
- Tune: four phrases, with drums hidden and chords shown initially. The
  illustrative melody and lyrics use the existing chess example; duration and
  lyric placement are illustrative rather than playback timing.
- Tunotation: 16 measures per phrase, four per row, Original and Syllabic
  lyrics unchecked, duration `1/16`, 96 BPM, Absolute pitch and D3 anchor at
  twelve o'clock. The [Two To Do sample](song.yaml) supplies an additional
  four-measures-per-line song example; its source score preserves the supplied
  notation without inventing unspecified timing.
- The Settings preview shows the groups and controls above. The chat preview
  shows its capability button and an honest unavailable state on submission.
