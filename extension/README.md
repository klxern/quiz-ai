# Quiz AI visible-question helper — experimental Chrome extension

This **does not** connect to Kahoot using a PIN, automatically join rooms, send answers, inspect hidden quiz data or call a cloud AI service. It only analyzes text already rendered on the current participant page. Current solver can verify simple arithmetic; other questions require a separately configured AI backend.

## Install for desktop testing

1. Download repository files.
2. Open chrome://extensions and enable **Developer mode**.
3. Click **Load unpacked** and choose the `extension` directory.
4. Open kahoot.it and use the bottom-right **Analyze visible question** button.

**Limitations**: Kahoot changes its page layout frequently. Text extraction may fail, especially when answer options appear only as symbols, or content is in canvas/iframe. No test against a live Kahoot room has been completed. This extension does not work in iPhone Safari or Chrome for iOS.

Testing must be done in your own practice sessions or where assistance is permitted.