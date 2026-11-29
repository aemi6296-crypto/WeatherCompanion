<div align="center">

<img src="assets/morning-1.png" width="180" alt="Weather Companion character">

# Weather Companion

**A desktop weather app with an animated companion that reacts to real-time weather conditions.**

[![Electron](https://img.shields.io/badge/Electron-191970?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![OpenWeatherMap](https://img.shields.io/badge/API-OpenWeatherMap-EB6E4B?style=flat-square)](https://openweathermap.org/api)
[![Figma](https://img.shields.io/badge/Design-Figma-F24E1E?style=flat-square&logo=figma&logoColor=white)](https://www.figma.com/)
[![License](https://img.shields.io/badge/license-see%20LICENSE-blue?style=flat-square)](LICENSE)

[Overview](#overview) • [Preview](#preview) • [Features](#features) • [Getting Started](#getting-started) • [Project Structure](#project-structure) • [License](#license)

</div>

---

## Overview

**Weather Companion** is a lightweight desktop application built with **Electron.js** that displays live weather data from the **OpenWeatherMap API**.

Instead of presenting weather as plain numbers, the app features an illustrated character whose appearance and pose change according to current conditions — morning, cloudy, rainy, or night. Subtle idle animations such as blinking make the interface feel alive, while the current temperature is shown alongside the character.

The project explores how an external data source can drive an expressive, animated user interface rather than a conventional data display.

## Preview

<div align="center">

<table>
  <tr>
    <td align="center"><img src="assets/morning-1.png" width="180" alt="Morning"><br><b>Morning</b></td>
    <td align="center"><img src="assets/cloudy-1.png" width="180" alt="Cloudy"><br><b>Cloudy</b></td>
    <td align="center"><img src="assets/rainy-1.png" width="180" alt="Rainy"><br><b>Rainy</b></td>
    <td align="center"><img src="assets/night-1.png" width="180" alt="Night"><br><b>Night</b></td>
  </tr>
</table>

</div>

## Features

| Feature | Description |
|:--|:--|
| **Live weather data** | Fetches current conditions in real time from the OpenWeatherMap API |
| **Weather-reactive character** | Character state switches between morning, cloudy, rainy and night themes |
| **Idle animation** | Frame-based blinking animation for a more natural, lively feel |
| **Temperature display** | Current temperature rendered directly in the interface |
| **Native desktop app** | Runs as a standalone desktop application via Electron |
| **Secure configuration** | API key kept in a local, git-ignored config file |

## Tech Stack

| Layer | Technology |
|:--|:--|
| Desktop runtime | Electron.js |
| Application logic | JavaScript (`main.js`, `renderer.js`) |
| Interface | HTML5, CSS3 |
| Data source | OpenWeatherMap API |
| Asset design | Figma |

## How It Works

```
OpenWeatherMap API ──► renderer.js ──► maps condition to character state ──► updates UI
                                           (morning / cloudy / rainy / night)
```

1. `main.js` launches the Electron main process and creates the application window.
2. `renderer.js` requests the current weather from the OpenWeatherMap API.
3. The returned condition is mapped to a matching character state.
4. The UI updates the character artwork and temperature, while the blink animation cycles between frames.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (includes npm)
- A free API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/aemi6296-crypto/WeatherCompanion.git
cd WeatherCompanion
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure your API key**

Create a `config.js` file in the project root:

```javascript
const API_KEY = "your_api_key_here";
module.exports = { API_KEY };
```

> [!NOTE]
> `config.js` is listed in `.gitignore` so your API key is never committed to the repository.

**4. Launch the app**

```bash
npm start
```

## Project Structure

```
WeatherCompanion/
├── assets/              # Character artwork and animation frames
├── index.html           # Main application interface
├── style.css            # Application styling
├── main.js              # Electron main process — creates the window
├── renderer.js          # Weather fetching and UI/character updates
├── config.js            # Local API key (git-ignored, user-created)
├── package.json         # Project metadata and dependencies
├── package-lock.json    # Locked dependency versions
└── LICENSE
```

## Development Notes

- Built iteratively in **VS Code** as an exploratory, hands-on Electron project.
- All character artwork and animation frames were designed in **Figma**.
- The full build process is documented in a video on [Instagram](https://www.instagram.com/aemi._.213) (see highlights).

## Roadmap

- [ ] Additional weather states (snow, thunderstorm, fog)
- [ ] Location search and saved cities
- [ ] Multi-day forecast view
- [ ] Packaged installers for Windows, macOS and Linux

## License

This project is distributed under the terms described in the [LICENSE](LICENSE) file.

---

<div align="center">

Developed by **[aemi6296-crypto](https://github.com/aemi6296-crypto)**

If you found this project interesting, consider giving it a ⭐

</div>
