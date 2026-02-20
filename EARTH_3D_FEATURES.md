# 🌍 Earth 3D Visualization - VyomRakshak

## Introduction

The VyomRakshak Earth 3D visualization is an advanced interactive 3D Earth component built with React and Three.js, **inspired by and implementing features from [earth-3d-react](https://github.com/alireza013013/earth-3d-react)**. This component creates a stunning, realistic orbital defense visualization with custom shaders, Fibonacci sphere distribution, triangular mesh networks, and dynamic satellite tracking.

![Earth 3D](https://img.shields.io/badge/Three.js-0.160-black?style=for-the-badge&logo=three.js)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)

---

## ✨ Features (Based on earth-3d-react)

### 🎨 Advanced Atmosphere Shader with Uniforms
- **Custom GLSL Shaders**: Vertex and fragment shaders with configurable uniforms
- **Uniform Controls**: 
  - `c` (intensity factor): 0.8 
  - `p` (power): 5.5 
  - `viewVector`: Dynamic camera position
- **Cyan-Teal Atmosphere**: RGB(0.10, 0.25, 0.27) for realistic atmospheric glow
- **Additive Blending**: Three.js additive blending for natural light diffusion
- **DoubleSide Rendering**: Visible from both inside and outside

### 🌐 Fibonacci Sphere Distribution
- **Mathematical Perfection**: Uses golden ratio (Φ = 1.618...) for even point distribution
- **Spiral Pattern**: Generates points using `angleIncrement = π * 2 * Φ`
- **Spherical Coordinates**: Converts (inclination, azimuth) to (x, y, z)
- **No Clustering**: Eliminates pole clustering issue of random distribution
- **Optimized Coverage**: Each point has approximately equal surface area

### 🔺 True Triangular Mesh Networks
- **Two-Layer System**:
  - **Inner Layer** (Radius 2.08): 100 cyan nodes with factor 0.5
  - **Outer Layer** (Radius 3.2): 60 white nodes with factor 0.62
- **Triangle Formation**: Connects sets of 3 nearby points to form actual triangles
- **Proximity Algorithm**: Uses distance threshold (`radius * factorDistance`)
- **Wireframe Rendering**: Three.js wireframe mode for mesh visualization
- **Independent Rotation**: Inner rotates clockwise, outer counter-clockwise

### 🎯 Point-Based Particle System
- **BufferGeometry**: Efficient GPU-accelerated point rendering
- **PointsMaterial**: Specialized material for particle systems
- **Size Control**: Inner nodes 0.04, outer nodes 0.035
- **Color Coding**: 
  - Inner layer: #1db0b8 (cyan)
  - Outer layer: #ffffff (white)
- **Transparency**: Outer layer 80% opacity for depth effect

### 🌐 Interactive 3D Globe
- **Full 360° Rotation**: Users can drag to rotate Earth in any direction
- **Zoom Controls**: Scroll to zoom in/out with smooth damping
- **Auto-Rotation**: Gentle automatic rotation for dynamic presentation
- **Orbit Controls**: Powered by @react-three/drei for smooth camera movement

### 🎭 Advanced Visual Effects
- **Realistic Earth Texture**: Procedurally generated continents and oceans
- **Cloud Layer**: Wispy, semi-transparent cloud coverage
- **Multiple Atmosphere Layers**: 
  - Inner shader-based glow (2.3x Earth radius)
  - Outer cyan halo ring (2.35x Earth radius)
- **5000+ Stars Background**: Deep space starfield with depth and fade
- **Nebula Effects**: Subtle colored nebula clouds in background

### 🎯 Satellite Tracking System
- **5 Active Satellites**: Real-time orbital satellite visualization
- **Detailed 3D Models**: 
  - Main satellite body (metallic finish)
  - Communication dish antenna
  - Solar panel arrays with realistic blue shading
  - Status indicator lights
- **Risk-Based Visual Feedback**:
  - Green: Operational (risk < 30%)
  - Yellow: Warning (risk 30-70%)
  - Red: Critical (risk > 70%)
- **Interactive Tooltips**: Hover over satellites to view:
  - Satellite name and ID
  - Real-time risk score with progress bar
  - Current operational status
  - Animated pulse effects

### 💡 Enhanced Lighting System
- **Multi-Light Setup**:
  - Ambient light (15% intensity)
  - Directional sunlight (2.0 intensity)
  - 3x Cyan rim lights for atmosphere
  - Fill light from below
- **Shadow Mapping**: 2048x2048 shadow maps for realistic shadows
- **Color-Coded Lighting**: Cyan/blue theme matching orbital defense aesthetic

### 🎬 Smooth Animations
- **Frame-Based Updates**: Uses useFrame hook for 60fps animations
- **Orbital Motion**: Satellites follow realistic elliptical paths
- **Earth Rotation**: 5-second rotation period
- **Cloud Movement**: Independent cloud layer rotation (faster than surface)
- **Damped Controls**: Smooth deceleration for camera movements

---

## 🚀 Built With

### Core Technologies
- **React 18.2** - Component architecture
- **Three.js 0.160** - 3D rendering engine
- **@react-three/fiber 8.15** - React renderer for Three.js
- **@react-three/drei 9.92** - Useful Three.js helpers

### Shader Technology
- **GLSL Shaders** - Custom vertex and fragment shaders
- **ShaderMaterial** - Three.js material system
- **Additive Blending** - Advanced transparency effects

### Styling & Animation
- **Tailwind CSS** - Utility-first styling
- **Framer Motion 10.16** - React animation library

---

## 📋 Prerequisites

Make sure you have the following installed:

- **Node.js** (version 18 or later)
- **npm** or **yarn**
- Modern web browser with WebGL support

---

## 🛠️ Installation and Setup

### 1. Clone the repository
```bash
git clone https://github.com/durgeshkumargupta1210s/VyomRakshak.git
cd VyomRakshak
```

### 2. Navigate to frontend
```bash
cd frontend
```

### 3. Install dependencies
```bash
npm install
```

### 4. Start development server
```bash
npm run dev
```

### 5. Open in browser
Navigate to `http://localhost:3001`

---

## 🎮 User Interactions

### Mouse Controls
- **Left Click + Drag** → Rotate Earth
- **Scroll Wheel** → Zoom in/out
- **Click Satellite** → View detailed information
- **Hover Satellite** → Quick status tooltip

### Keyboard Shortcuts
- **?** → Show keyboard shortcuts help
- **Ctrl+H** → Navigate to Dashboard
- **Ctrl+S** → Navigate to Satellites page
- **ESC** → Close dialogs/modals

---

## 📊 Technical Implementation

### Network Mesh Algorithm
```javascript
// Generates 50 nodes on spherical surface
const radius = 2.25;
for (let i = 0; i < nodes; i++) {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.sin(phi) * Math.sin(theta);
  const z = radius * Math.cos(phi);
}

// Connects nodes within distance threshold
if (distance < 1.5) {
  connections.push([node1, node2]);
}
```

### Custom Atmosphere Shader
```glsl
// Vertex Shader
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}

// Fragment Shader
varying vec3 vNormal;
void main() {
  float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.0);
  gl_FragColor = vec4(0.3, 0.8, 1.0, 1.0) * intensity;
}
```

---

## 🎨 Color Palette

| Element | Color | Hex Code |
|---------|-------|----------|
| Atmosphere Glow | Cyan | `#00d9ff` |
| Network Nodes | Light Cyan | `#4dd9ff` |
| Ocean | Deep Blue | `#1a4d7a` |
| Continents | Dark Green | `#2d5a3f` |
| Background | Black | `#000000` |
| Stars | White | `#ffffff` |

---

## 🔧 Configuration

### Adjust Network Mesh Density
```javascript
const nodes = 50; // Change number of nodes
const radius = 2.25; // Adjust distance from Earth
```

### Modify Atmosphere Intensity
```javascript
// In atmosphereFragmentShader
float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.0);
// Adjust 0.65 value (0.0-1.0) for glow strength
```

### Change Auto-Rotation Speed
```javascript
<OrbitControls
  autoRotateSpeed={0.3} // Adjust speed (default: 0.3)
/>
```

---

## 📦 Component Structure

```
EarthScene.jsx
├── NetworkMesh          // Connected nodes overlay
├── OuterGlowNodes       // Outer orbital ring
├── Earth                // Main Earth sphere
│   ├── Earth Surface    // Textured sphere
│   ├── Cloud Layer      // Transparent clouds
│   ├── Atmosphere       // Shader-based glow
│   └── Outer Halo       // Additional glow ring
├── Satellite (x5)       // Orbital satellites
├── StarsBackground      // Starfield
└── OrbitControls        // Camera controls
```

---

## 🌟 Performance Optimization

- **Instanced Rendering**: Nodes use efficient geometry reuse
- **LOD System**: Sphere geometry adapts to distance
- **Texture Caching**: useMemo for texture generation
- **Frame-Based Updates**: Optimal animation loop
- **Shadow Map Resolution**: Balanced quality vs performance

---

## 🚀 Future Enhancements

- [ ] Real-time satellite data integration
- [ ] Multiple Earth texture options (political, topographic)
- [ ] Day/night cycle with city lights
- [ ] Orbital path prediction lines
- [ ] Debris field visualization
- [ ] Historical satellite position playback
- [ ] VR/AR support

---

## 📄 License

This project is part of the VyomRakshak AI-Based Orbital Defense System.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

---

## 📞 Support

For questions or support, please open an issue on the GitHub repository.

---

**Built with ❤️ for space exploration and orbital defense**

🌍 **Earth 3D React** - Making space defense visually stunning
