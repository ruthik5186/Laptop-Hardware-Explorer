# Clickable wireframe

Run `python3 -m http.server 8000` from the repository root. Open `http://localhost:8000/design/prototype/`. The same prototype serves desktop and mobile. It reads the approved catalog and lesson definitions from the repository. The 3D control exercises the unavailable-study state.

The three lessons share playback, branch selection, mode switching and cumulative transcripts. The sources screen links to research summaries or the Lenovo model sheet. This is a design prototype using native browser controls and static files.

## Keyboard review

Run `python3 design/prototype/check_keyboard.py` with Python Playwright and Chromium installed. Chromium runs at 1366 × 800 and 360 × 800 with reduced motion. The walkthrough uses Tab, Enter and Space. It checks the skip link, empty search recovery, component selection, Diagram/List fallback, mode switching during a lesson, source return, branching in each lesson, pause, Back, answer reveal and Reset. It also checks horizontal overflow and browser script errors.

The review found that a source return link could restore focus to the heading after the user switched modes on the sources page. The previous control was identified by a URL that included the old mode. The prototype now resolves the control using the current mode. Both viewport tests cover that regression.
