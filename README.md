# 🌤️ Today – A Minimal Weather Widget for Ubuntu

**Today** is a lightweight, visually appealing desktop weather app built using **Electron**, **React**, **TypeScript**, and **Tailwind CSS**. It uses the **OpenWeatherMap API** to fetch current weather and gives a clean, desktop-native experience.

---

## 🚀 Features

- 🔄 Real-time weather updates using OpenWeatherMap API
- 🎨 Light/Dark mode toggle with themed background images
- 🌍 Location-based weather lookup (by city)
- 🌐 Runs as a desktop app on Ubuntu/Linux (.deb, AppImage)

---

## 🛠️ Tech Stack

- **Electron** – Cross-platform desktop app framework
- **React + TypeScript** – UI layer and logic
- **Vite** – Fast build tool and dev server
- **Tailwind CSS** – Utility-first CSS framework
- **OpenWeatherMap API** – Weather data provider

---

## 🖥️ How to Run Locally

1. **Clone this repo**

```
git clone https://github.com/yourusername/today.git
cd today
````

2. **Install dependencies**

```bash
npm install
```

3. **Create a `.env` file**

```env
OPENWEATHER_API_KEY=your_openweather_api_key
```

4. **Run the app in dev mode**

```bash
npm run dev
```

---

## 📦 Build for Desktop (Ubuntu .deb / AppImage)

```bash
npm run build
npm run build:electron
```

The `.deb` or `.AppImage` will be created in the `dist/` directory.

---

## 📁 Project Structure

```
today/
├── public/                # Static assets (images/icons)
├── src/                   # React components
│   └── components/
│       └── WeatherWidget.tsx
├── electron/              # Electron main process (main.ts, preload.ts)
├── dist/                  # Build output (gitignored)
├── .env                   # API key (not committed)
├── package.json           # Scripts and dependencies
├── vite.config.ts         # Vite config
└── tsconfig.json          # TypeScript config
```

---

## 🔐 Security

Do **not** hardcode your API key. Use `.env` and `process.env` to keep it safe and use environment variables in production or when deploying.

---

## 📝 To Do / Ideas

* [ ] Add system tray support
* [ ] Show forecast (5-day or hourly)
* [ ] Auto-detect user location
* [ ] AI-based outfit recommendations using weather tags

---

## 📸 Screenshots

|                Light mode               |               Dark mode               |
| :-------------------------------------: | :-----------------------------------: |
| ![Light](./public/today2.png) | ![Dark](./public/today1.png) |

---

## 🙌 Contributing

Pull requests and issues are welcome!

---
