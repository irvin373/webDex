# Web-Dex (BATT·SYS)

Web-Dex (styled internally as **BATT·SYS v1.0**) is a retro, Pokedex/Gameboy-inspired web application that displays your device's live battery status.

## Features

- **Live Battery Monitoring**: Uses the Web Battery Status API to track charge level, charging status, and estimated time remaining.
- **Retro Aesthetic**: Features a pixel-art-style hardware console interface complete with a D-pad, action buttons, screen bezels, and a dynamic LED indicator.
- **Dynamic Pokémon Sprites**: Displays different Pikachu family GIFs (Pichu, Pikachu, Raichu) depending on your current battery percentage and whether your device is charging.
- **Custom Pixel Fonts**: Uses "Press Start 2P" and "VT323" Google Fonts for an authentic 8-bit/16-bit feel.
- **Pixel Power Bar**: A 20-block LED-style power bar that dynamically updates its color (green, yellow/warning, red/danger) based on battery health.

## Technologies Used

- **HTML5**: For the console and screen structure.
- **Vanilla CSS**: Handles the retro styling, hardware gradients, and responsive layout.
- **Vanilla JavaScript**: Interacts with `navigator.getBattery()` and dynamically updates the DOM.

## Setup & Usage

1. Clone or download the repository.
2. Open `index.html` in a supported modern web browser.
   > **Note:** The Battery Status API is primarily supported in Chromium-based browsers (Chrome, Edge, Opera). Browsers like Firefox and Safari may not support this feature, in which case a fallback "API NOT SUPPORTED" message will appear.
3. Watch the Web-Dex monitor your device's power levels in real-time!

## Browser Support

| Browser | Support |
| :--- | :--- |
| Google Chrome | ✅ Supported |
| Microsoft Edge | ✅ Supported |
| Opera | ✅ Supported |
| Firefox | ❌ Not Supported |
| Safari | ❌ Not Supported |

## ScreenShots

> Full Battery
<img src="./imgs/0.png" alt="Full Battery" width="300" />

> High Battery
<img src="./imgs/1.png" alt="High Battery" width="300" />

> Medium Battery
<img src="./imgs/2.png" alt="Medium Battery" width="300" />

> Low Battery
<img src="./imgs/3.png" alt="Low Battery" width="300" />

> Charging Battery
<img src="./imgs/4.png" alt="Charging Battery" width="300" />
