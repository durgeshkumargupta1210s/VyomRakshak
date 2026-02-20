# VyomRakshak Frontend

React-based frontend application for the VyomRakshak Orbital Defense System.

## 🚀 Quick Start

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── public/                    # Static assets
├── src/
│   ├── components/           # Reusable components
│   │   ├── Layout.jsx       # Main layout with sidebar & nav
│   │   ├── EarthScene.jsx   # 3D Earth visualization
│   │   ├── StatCard.jsx     # Statistics card component
│   │   ├── AlertItem.jsx    # Alert item component
│   │   └── SatelliteModal.jsx # Satellite details modal
│   ├── pages/               # Page components
│   │   ├── Login.jsx        # Login page
│   │   ├── Dashboard.jsx    # Main dashboard
│   │   ├── Satellites.jsx   # Satellite fleet page
│   │   └── Alerts.jsx       # Alerts management page
│   ├── data/                # Mock data
│   │   ├── dummySatellites.js # Satellite data
│   │   └── dummyAlerts.js     # Alert data
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## 🎨 Tech Stack

- **React 18.2** - UI library
- **Vite 5.0** - Build tool
- **React Router 6.20** - Routing
- **@react-three/fiber** - 3D visualization
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Chart.js** - Data visualization
- **Lucide React** - Icons

## 🎯 Features

### Pages

1. **Login** - Futuristic authentication interface
2. **Dashboard** - Real-time monitoring with 3D Earth view
3. **Satellites** - Fleet management with search & filters
4. **Alerts** - System notifications and threat management

### Key Components

- **3D Earth Scene** - Interactive orbital visualization
- **Stat Cards** - Animated statistics display
- **Alert Items** - Color-coded alert notifications
- **Satellite Modal** - Detailed satellite information

## 🛠️ Development

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation item in `src/components/Layout.jsx`

### Adding New Components

1. Create component in `src/components/`
2. Import and use in pages

### Styling

- Use Tailwind utility classes
- Custom classes defined in `src/index.css`
- Theme colors in `tailwind.config.js`

## 🎨 Theme Colors

```css
space-dark: #0a0e27      /* Primary background */
space-darker: #050814    /* Darker background */
space-blue: #00d9ff      /* Primary accent */
space-cyan: #00ffff      /* Secondary accent */
space-green: #00ff88     /* Success */
space-red: #ff0055       /* Critical */
```

## 📝 Environment Variables

Create `.env` file in frontend directory (if needed):

```env
VITE_API_URL=http://localhost:5000
```

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test locally
4. Submit pull request

## 📄 License

MIT
