<!-- ═══════════════ HEADER ═══════════════ -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:1e3c72,50:6a5acd,100:ff9a9e&height=220&section=header&text=Weather%20Companion&fontSize=58&fontColor=ffffff&fontAlignY=38&desc=your%20forecast%2C%20with%20a%20personality&descAlignY=58&descSize=18&animation=fadeIn" width="100%"/>
</p>

<p align="center">
  <a href="https://github.com/aemi6296-crypto/WeatherCompanion">
    <img src="https://readme-typing-svg.demolab.com?font=Poppins&weight=600&size=22&duration=3000&pause=800&color=7B68EE&center=true&vCenter=true&width=560&lines=She+wakes+up+with+the+sun;She+gets+moody+when+clouds+roll+in;She+feels+the+rain+with+you;She+stays+up+with+the+stars;...and+yes%2C+she+blinks" alt="She reacts to the weather - and yes, she blinks" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Electron-191970?style=for-the-badge&logo=electron&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white"/>
  <img src="https://img.shields.io/badge/OpenWeatherMap-EB6E4B?style=for-the-badge&logo=openweathermap&logoColor=white"/>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/aemi6296-crypto/WeatherCompanion?style=social"/>
  &nbsp;
  <img src="https://img.shields.io/github/last-commit/aemi6296-crypto/WeatherCompanion?color=6a5acd&style=flat-square"/>
  &nbsp;
  <img src="https://img.shields.io/github/license/aemi6296-crypto/WeatherCompanion?color=ff9a9e&style=flat-square"/>
</p>

<br>

<!-- ═══════════════ HERO ═══════════════ -->
<table align="center">
<tr>
<td width="55%">

### 🌤️ Most weather apps give you numbers.
### This one gives you *someone*.

**Weather Companion** is a desktop app built with **Electron.js** that pulls live conditions from the **OpenWeatherMap API** — and hands them to a hand-designed character who *lives* them.

Sunny morning? She's bright and awake.
Rain outside? She's under it too.
Late night? She's winding down with you.

She **blinks**, she **reacts**, and she shows you the **temperature** — turning a boring glance at the forecast into a tiny moment of joy.

</td>
<td width="45%" align="center">
<img src="assets/morning-1.png" width="230"/>
</td>
</tr>
</table>

<br>

<!-- ═══════════════ MOODS ═══════════════ -->
<h2 align="center">🎭 Meet Her Moods</h2>
<p align="center"><sub>Every frame designed from scratch in Figma — the weather decides which one you get.</sub></p>

<table align="center">
<tr>
<td align="center" width="25%">
<img src="assets/morning-1.png" width="170"/><br>
<img src="https://img.shields.io/badge/☀️_Morning-FFD86B?style=for-the-badge"/>
</td>
<td align="center" width="25%">
<img src="assets/cloudy-1.png" width="170"/><br>
<img src="https://img.shields.io/badge/☁️_Cloudy-A0AEC0?style=for-the-badge"/>
</td>
<td align="center" width="25%">
<img src="assets/rainy-1.png" width="170"/><br>
<img src="https://img.shields.io/badge/🌧️_Rainy-4A90E2?style=for-the-badge"/>
</td>
<td align="center" width="25%">
<img src="assets/night-1.png" width="170"/><br>
<img src="https://img.shields.io/badge/🌙_Night-2C2A6B?style=for-the-badge"/>
</td>
</tr>
</table>

<br>

<!-- ═══════════════ FEATURES ═══════════════ -->
<h2 align="center">✨ What Makes It Special</h2>

<table align="center">
<tr>
<td align="center" width="33%">
<h3>📡</h3>
<b>Live Weather</b>
<br><sub>Real-time conditions straight from the OpenWeatherMap API</sub>
</td>
<td align="center" width="33%">
<h3>🎨</h3>
<b>Reactive Character</b>
<br><sub>Her look and pose shift with the sky outside your window</sub>
</td>
<td align="center" width="33%">
<h3>👁️</h3>
<b>Blink Animation</b>
<br><sub>Frame-based idle animation so she never feels like a static image</sub>
</td>
</tr>
<tr>
<td align="center">
<h3>🌡️</h3>
<b>Temperature</b>
<br><sub>Current temperature displayed right beside her</sub>
</td>
<td align="center">
<h3>🖥️</h3>
<b>Native Desktop</b>
<br><sub>Runs as a real standalone app via Electron</sub>
</td>
<td align="center">
<h3>🔐</h3>
<b>Safe Config</b>
<br><sub>Your API key stays local and git-ignored</sub>
</td>
</tr>
</table>

<br>

<!-- ═══════════════ HOW IT WORKS ═══════════════ -->
<h2 align="center">⚙️ Under the Hood</h2>

```mermaid
flowchart LR
    A[🌍 OpenWeatherMap API] -->|live data| B[⚡ renderer.js]
    B --> C{What's the sky doing?}
    C -->|clear morning| D[☀️ Morning]
    C -->|clouds| E[☁️ Cloudy]
    C -->|rain| F[🌧️ Rainy]
    C -->|after dark| G[🌙 Night]
    D & E & F & G --> H[👀 Blink loop + 🌡️ Temp on screen]
```

<br>

<!-- ═══════════════ QUICK START ═══════════════ -->
<h2 align="center">🚀 Quick Start</h2>

> **You'll need:** [Node.js](https://nodejs.org/) and a free API key from [OpenWeatherMap](https://openweathermap.org/api)

```bash
# 1 — grab the code
git clone https://github.com/aemi6296-crypto/WeatherCompanion.git
cd WeatherCompanion

# 2 — install dependencies
npm install
```

Create a **`config.js`** in the project root with your key:

```javascript
const API_KEY = "your_api_key_here";
module.exports = { API_KEY };
```

```bash
# 3 — bring her to life
npm start
```

> [!TIP]
> `config.js` is already in `.gitignore`, so your API key never ends up on GitHub.

<br>

<!-- ═══════════════ STRUCTURE ═══════════════ -->
<details>
<summary><b>📁 Project Structure</b> <sub>(click to expand)</sub></summary>
<br>

```
WeatherCompanion/
├── assets/            → character art & animation frames (Figma)
├── index.html         → the app's interface
├── style.css          → styling
├── main.js            → Electron main process, creates the window
├── renderer.js        → fetches weather, picks her mood, updates UI
├── config.js          → your API key (you create this, git-ignored)
├── package.json       → project config & dependencies
└── LICENSE
```

</details>

<details>
<summary><b>🛠️ Tech Stack</b> <sub>(click to expand)</sub></summary>
<br>

| Layer | Tech |
|:--|:--|
| Desktop shell | Electron.js |
| Logic | JavaScript — `main.js` + `renderer.js` |
| UI | HTML5 · CSS3 |
| Data | OpenWeatherMap API |
| Art & animation | Figma |

</details>

<details>
<summary><b>🗺️ Roadmap</b> <sub>(click to expand)</sub></summary>
<br>

- [ ] ❄️ Snow & ⛈️ thunderstorm moods
- [ ] 🔍 Search any city
- [ ] 📅 Multi-day forecast
- [ ] 📦 One-click installers for Windows / macOS / Linux

</details>

<br>

<!-- ═══════════════ BEHIND THE SCENES ═══════════════ -->
<h2 align="center">🎬 Behind the Scenes</h2>

<p align="center">
Built as a <b>vibe-coding</b> project in VS Code — no rigid plan, just experimenting, iterating,<br>
and designing every frame of her in Figma until she felt alive.
</p>

<p align="center">
  <a href="https://www.instagram.com/aemi._.213">
    <img src="https://img.shields.io/badge/Watch_the_build_on_Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white"/>
  </a>
</p>

<br>

<!-- ═══════════════ FOOTER ═══════════════ -->
<p align="center">
  <b>If she brightened your day, give her a ⭐ — she'll blink twice as happily.</b>
</p>

<p align="center">
  <sub>Crafted by <a href="https://github.com/aemi6296-crypto"><b>aemi</b></a> · Licensed under the terms in <a href="LICENSE">LICENSE</a></sub>
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:ff9a9e,50:6a5acd,100:1e3c72&height=120&section=footer" width="100%"/>
</p>
