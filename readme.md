# TuneShape

Shape your music.

To be continued. Stay tuned!

*Screenshots: rhythm examples, tunes note example, chord example, measure example, animated play example.*

## Version 1.0.1.1

TuneShape is a dark-themed, browser-based tune instrument. Its two 12-point rings have piano keys arranged clockwise from 1 to 12 o'clock: A4–G♯5 on the outer ring and A3–G♯4 on the inner ring. Select a key to send a 400 ms MIDI note and show a radiant animation. The status reports errors if MIDI is unavailable.

Enable **Mock testing mode** in the playback panel to show the tune in the text box instead. Mock mode sends no MIDI and does not trigger the performance animation; live MIDI is the default.

Key metadata is in `src/keys.yaml`, using JSON syntax (a YAML 1.2 subset) so it can also be loaded directly by the browser without dependencies. Each entry specifies the ring, clock hour, key color, MIDI note number, fixed-do solfège, and letter with octave.

### Run

Serve this folder locally, for example with `python3 -m http.server 8000`, and open <http://localhost:8000>. Run `npm test` with Node.js to execute the automated tests; no packages need to be installed.

MIDI requires a browser that supports Web MIDI, a secure context (HTTPS or localhost), permission when requested, and an available MIDI output. The app uses the first connected output. Windows 10's built-in synthesizer may be available depending on the browser and system configuration; Web MIDI does not guarantee that it is exposed. If no output is available, the monitor reports this instead of claiming sound played.

### Planned for later versions

- Rhythm, combined rhythm and tune, and hexagonal song views.
- Record, play/pause, stop, song naming, load, save, and settings controls.
- Shape changes for missing notes and beats per measure.
- Internal lines for five percussion types.
- BPM display and tapper.
- Rhythm, tune, chord, measure, and animated playback examples/screenshots.
