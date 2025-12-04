# 🔮 Aether Hub (MTG Booster Simulator)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-v19.0.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/typescript-v5.0-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/vite-v6.0-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/tailwindcss-v4.0-38B2AC?logo=tailwindcss)

> **A Next-Gen Magic: The Gathering Booster Opening Experience.**
> Simulate the thrill of cracking packs with realistic odds, 3D animations, and a persistent collection system.

---

## ✨ Features

### 🃏 Realistic Simulation
- **Play Booster Logic**: Accurate simulation of MKM+ Play Boosters (14 cards).
- **Rarity Distribution**: 7 Commons, 3 Uncommons, 1 Rare/Mythic (7:1 ratio), 1 Wildcard, 1 Land, 1 Foil.
- **Double-Faced Cards**: Native support for DFCs (Avatar, MKM) with correct verso display.

### 🎨 Immersive UI
- **3D Card Flips**: Smooth, physics-based flip animations using Framer Motion.
- **Visual Effects**: Foil overlays, Mythic Rare glows, and dynamic lighting.
- **Dark Fantasy Theme**: A polished, responsive interface inspired by MTG Arena.

### 💾 Progression & Economy
- **Persistent Collection**: Your cards are saved automatically to LocalStorage.
- **Virtual Economy**: Start with 1000 Gold, earn Daily Rewards (+100 Gold/day).
- **Collection Tracking**: Track your collection value in real-time USD (via Scryfall).

---

## 🛠️ Tech Stack

| Category | Technology | Description |
|----------|------------|-------------|
| **Core** | ![React](https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=black) | UI Library (v19) |
| **Build** | ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | Build Tool & Dev Server |
| **Language** | ![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) | Type Safety |
| **Styling** | ![Tailwind](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white) | Utility-first CSS (v4) |
| **State** | ![Zustand](https://img.shields.io/badge/-Zustand-orange?style=flat-square) | State Management |
| **Motion** | ![Framer Motion](https://img.shields.io/badge/-Framer_Motion-black?style=flat-square&logo=framer&logoColor=white) | Animations |
| **Data** | ![Scryfall](https://img.shields.io/badge/-Scryfall_API-2C2C2C?style=flat-square) | Card Data API |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+)
- **npm** (v9+)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Milsilver/aether-hub.git
   cd mtg-booster-sim
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

---

## 🧪 Running Tests

This project uses **Vitest** for unit testing. We maintain high test coverage for core logic.

```bash
# Run all tests
npm run test

# Run tests with coverage
npm run test:coverage
```

**Current Coverage:**
- ✅ **Booster Generator**: Composition, Ratios, Foils
- ✅ **Scryfall Service**: Throttling, Caching, Retries
- ✅ **User Store**: Economy, Persistence

---

## 📂 Project Structure

```bash
src/
├── components/         # React components
│   ├── pack-opening/   # Pack opening specific components (CardFlip, SetSelector)
│   └── ui/             # Reusable UI components
├── services/           # API services (Scryfall)
├── store/              # Zustand state stores
├── types/              # TypeScript interfaces
├── utils/              # Helper functions (Booster logic)
└── pages/              # Main page views
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

> **Disclaimer**: This project is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.
