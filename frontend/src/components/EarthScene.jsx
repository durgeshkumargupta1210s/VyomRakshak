import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Stars as DreiStars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

// Advanced Atmosphere Shader with uniforms (from earth-3d-react) - Enhanced for prominence
const getAtmosphereShader = () => {
  return {
    uniforms: {
      c: { value: 0.5 },
      p: { value: 3.8 },
      viewVector: { value: new THREE.Vector3(0, 0, 11) }
    },
    vertexShader: `
      uniform float c;
      uniform float p;
      uniform vec3 viewVector;
      varying float intensity;
      
      void main() {
        vec3 vNormal = normalize(normalMatrix * normal);
        vec3 vViewPosition = normalize(viewVector - (modelViewMatrix * vec4(position, 1.0)).xyz);
        intensity = pow(c - dot(vNormal, vViewPosition), p);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying float intensity;
      void main() {
        vec3 atmosphereColor = vec3(0.0, 0.9, 1.0);
        gl_FragColor = vec4(atmosphereColor, intensity * 0.5);
      }
    `
  };
};

// Fibonacci Sphere - Perfect mathematical distribution of points on sphere
const generateFibonacciSphere = (numPoints, radius) => {
  const points = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  const angleIncrement = Math.PI * 2 * goldenRatio;

  for (let i = 0; i < numPoints; i++) {
    const t = i / numPoints;
    const inclination = Math.acos(1 - 2 * t);
    const azimuth = angleIncrement * i;

    const x = radius * Math.sin(inclination) * Math.cos(azimuth);
    const y = radius * Math.sin(inclination) * Math.sin(azimuth);
    const z = radius * Math.cos(inclination);

    points.push({ x, y, z });
  }

  return points;
};

// Check if two points are nearby
const isNearby = (p1, p2, radius, factorDistance) => {
  const distance = Math.sqrt(
    Math.pow(p1.x - p2.x, 2) +
    Math.pow(p1.y - p2.y, 2) +
    Math.pow(p1.z - p2.z, 2)
  );
  return distance < radius * factorDistance;
};

// Inner Mesh Layer - Cyan network close to Earth surface
function InnerMeshLayer() {
  const groupRef = useRef();
  
  const { points, triangles } = useMemo(() => {
    const pointCount = 120;
    const radius = 2.15;
    const points = generateFibonacciSphere(pointCount, radius);
    const triangleVertices = [];

    // Create triangular connections between nearby points
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        for (let k = j + 1; k < points.length; k++) {
          if (
            isNearby(points[i], points[j], radius, 0.5) &&
            isNearby(points[j], points[k], radius, 0.5) &&
            isNearby(points[k], points[i], radius, 0.5)
          ) {
            triangleVertices.push(
              points[i].x, points[i].y, points[i].z,
              points[j].x, points[j].y, points[j].z,
              points[k].x, points[k].y, points[k].z
            );
          }
        }
      }
    }

    return { points, triangles: triangleVertices };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.02;
    }
  });

  // Convert points to positions array for BufferGeometry
  const positions = useMemo(() => {
    const arr = new Float32Array(points.length * 3);
    points.forEach((point, i) => {
      arr[i * 3] = point.x;
      arr[i * 3 + 1] = point.y;
      arr[i * 3 + 2] = point.z;
    });
    return arr;
  }, [points]);

  const trianglePositions = useMemo(() => {
    return new Float32Array(triangles);
  }, [triangles]);

  return (
    <group ref={groupRef}>
      {/* Cyan-white particles/nodes on Earth surface */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00FFFF"
          size={0.03}
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </points>

      {/* Triangular wireframe mesh - bright cyan */}
      {trianglePositions.length > 0 && (
        <mesh>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={trianglePositions.length / 3}
              array={trianglePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <meshBasicMaterial
            color="#00FFFF"
            side={THREE.DoubleSide}
            wireframe
            opacity={0.15}
            transparent
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

// Outer Mesh Layer - White network farther from Earth
function OuterMeshLayer() {
  const groupRef = useRef();
  
  const { points, triangles } = useMemo(() => {
    const pointCount = 80;
    const radius = 3.5;
    const points = generateFibonacciSphere(pointCount, radius);
    const triangleVertices = [];

    // Create triangular connections between nearby points
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        for (let k = j + 1; k < points.length; k++) {
          if (
            isNearby(points[i], points[j], radius, 0.62) &&
            isNearby(points[j], points[k], radius, 0.62) &&
            isNearby(points[k], points[i], radius, 0.62)
          ) {
            triangleVertices.push(
              points[i].x, points[i].y, points[i].z,
              points[j].x, points[j].y, points[j].z,
              points[k].x, points[k].y, points[k].z
            );
          }
        }
      }
    }

    return { points, triangles: triangleVertices };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.015;
    }
  });

  // Convert points to positions array
  const positions = useMemo(() => {
    const arr = new Float32Array(points.length * 3);
    points.forEach((point, i) => {
      arr[i * 3] = point.x;
      arr[i * 3 + 1] = point.y;
      arr[i * 3 + 2] = point.z;
    });
    return arr;
  }, [points]);

  const trianglePositions = useMemo(() => {
    return new Float32Array(triangles);
  }, [triangles]);

  return (
    <group ref={groupRef}>
      {/* White particles/nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.06}
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </points>

      {/* Triangular wireframe mesh */}
      {trianglePositions.length > 0 && (
        <mesh>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={trianglePositions.length / 3}
              array={trianglePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <meshBasicMaterial
            color="#ffffff"
            side={THREE.DoubleSide}
            wireframe
            opacity={0.12}
            transparent
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

// Texture generation functions for all celestial bodies
const createSunTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Base yellow-orange gradient
  const gradient = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width / 2);
  gradient.addColorStop(0, '#FFF5E1');
  gradient.addColorStop(0.3, '#FFD700');
  gradient.addColorStop(0.6, '#FFA500');
  gradient.addColorStop(1, '#FF8C00');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add sunspots
  ctx.fillStyle = '#CC6600';
  ctx.globalAlpha = 0.4;
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 5 + Math.random() * 20;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Add bright spots/flares
  ctx.fillStyle = '#FFFACD';
  ctx.globalAlpha = 0.6;
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 3 + Math.random() * 15;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  return new THREE.CanvasTexture(canvas);
};

const createMercuryTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Gray rocky base
  ctx.fillStyle = '#9C9C9C';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add craters - lots of them
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 2 + Math.random() * 30;
    
    // Crater rim
    ctx.fillStyle = '#707070';
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Crater center (darker)
    ctx.fillStyle = '#505050';
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Add surface variations
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 100; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 5 + Math.random() * 25;
    ctx.fillStyle = Math.random() > 0.5 ? '#B0B0B0' : '#808080';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  return new THREE.CanvasTexture(canvas);
};

const createVenusTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Yellowish atmosphere base
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#FFF8DC');
  gradient.addColorStop(0.5, '#FFE4B5');
  gradient.addColorStop(1, '#FFDAB9');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add swirling clouds
  ctx.globalAlpha = 0.4;
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 20 + Math.random() * 60;
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Add darker cloud bands
  ctx.globalAlpha = 0.2;
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.fillStyle = '#DAA520';
    ctx.fillRect(0, y + Math.random() * 10, canvas.width, 15 + Math.random() * 10);
  }
  
  return new THREE.CanvasTexture(canvas);
};

const createMarsTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Red-orange base
  const gradient = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width / 2);
  gradient.addColorStop(0, '#E27B58');
  gradient.addColorStop(0.5, '#CD5C5C');
  gradient.addColorStop(1, '#A0522D');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add darker regions (maria)
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 20 + Math.random() * 80;
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Add polar ice caps
  ctx.globalAlpha = 0.8;
  ctx.fillStyle = '#F0F8FF';
  // North pole
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * 80;
    const radius = 5 + Math.random() * 15;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  // South pole
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * canvas.width;
    const y = canvas.height - Math.random() * 80;
    const radius = 5 + Math.random() * 15;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  return new THREE.CanvasTexture(canvas);
};

const createJupiterTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  
  // Base color
  ctx.fillStyle = '#D4A574';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add horizontal bands
  const bands = [
    { y: 0, height: 150, color: '#E8D4A0' },
    { y: 150, height: 100, color: '#C88B3A' },
    { y: 250, height: 120, color: '#B8860B' },
    { y: 370, height: 140, color: '#D4A574' },
    { y: 510, height: 100, color: '#A0522D' },
    { y: 610, height: 120, color: '#C88B3A' },
    { y: 730, height: 150, color: '#E8D4A0' },
    { y: 880, height: 144, color: '#D4A574' }
  ];
  
  bands.forEach(band => {
    const gradient = ctx.createLinearGradient(0, band.y, 0, band.y + band.height);
    gradient.addColorStop(0, band.color);
    gradient.addColorStop(0.5, shadeColor(band.color, -10));
    gradient.addColorStop(1, band.color);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, band.y, canvas.width, band.height);
  });
  
  // Add Great Red Spot
  ctx.fillStyle = '#CD5C5C';
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  ctx.ellipse(canvas.width * 0.6, canvas.height * 0.4, 80, 50, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Add swirls and storms
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 5 + Math.random() * 30;
    ctx.fillStyle = Math.random() > 0.5 ? '#F0E68C' : '#8B4513';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  return new THREE.CanvasTexture(canvas);
};

const createSaturnTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  
  // Base pale yellow
  ctx.fillStyle = '#F5DEB3';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add subtle horizontal bands
  for (let y = 0; y < canvas.height; y += 60) {
    const height = 30 + Math.random() * 20;
    const gradient = ctx.createLinearGradient(0, y, 0, y + height);
    gradient.addColorStop(0, '#FFE4B5');
    gradient.addColorStop(0.5, '#E8D4A0');
    gradient.addColorStop(1, '#F5DEB3');
    ctx.fillStyle = gradient;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(0, y, canvas.width, height);
  }
  
  // Add subtle storms
  ctx.globalAlpha = 0.2;
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 10 + Math.random() * 40;
    ctx.fillStyle = '#DEB887';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  return new THREE.CanvasTexture(canvas);
};

const createUranusTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Pale blue-green base
  const gradient = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width / 2);
  gradient.addColorStop(0, '#7DD8C0');
  gradient.addColorStop(0.5, '#4FD0E7');
  gradient.addColorStop(1, '#3AA8C1');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add subtle atmospheric features
  ctx.globalAlpha = 0.2;
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 20 + Math.random() * 60;
    ctx.fillStyle = '#5FE7E7';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  return new THREE.CanvasTexture(canvas);
};

const createNeptuneTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Deep blue base
  const gradient = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width / 2);
  gradient.addColorStop(0, '#5F9FD7');
  gradient.addColorStop(0.5, '#4169E1');
  gradient.addColorStop(1, '#27408B');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add storm patterns
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 15 + Math.random() * 50;
    ctx.fillStyle = '#6495ED';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Add Great Dark Spot
  ctx.fillStyle = '#191970';
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.ellipse(canvas.width * 0.4, canvas.height * 0.5, 60, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  
  return new THREE.CanvasTexture(canvas);
};

// Helper function to shade colors
function shadeColor(color, percent) {
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255))
    .toString(16).slice(1);
}

// Sun Component with realistic corona and glow effects - Enhanced like reference
function Sun() {
  const sunRef = useRef();
  
  const sunTexture = useMemo(() => createSunTexture(), []);
  
  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.001;
    }
  });
  
  return (
    <group>
      {/* Core Sun sphere with procedural texture */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[8, 128, 128]} />
        <meshBasicMaterial
          map={sunTexture}
          emissive="#FFA500"
          emissiveIntensity={5}
        />
      </mesh>
      
      {/* Inner bright glow */}
      <mesh>
        <sphereGeometry args={[9, 64, 64]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Middle corona layer */}
      <mesh>
        <sphereGeometry args={[10.5, 64, 64]} />
        <meshBasicMaterial
          color="#FFAA00"
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Outer corona glow */}
      <mesh>
        <sphereGeometry args={[12, 64, 64]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Far outer corona */}
      <mesh>
        <sphereGeometry args={[14, 64, 64]} />
        <meshBasicMaterial
          color="#FDB813"
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      
      {/* Sun light sources - much brighter */}
      <pointLight
        position={[0, 0, 0]}
        intensity={15}
        color="#FFA500"
        distance={250}
        decay={1.5}
      />
      
      <pointLight
        position={[0, 0, 0]}
        intensity={8}
        color="#FFD700"
        distance={150}
        decay={1.8}
      />
    </group>
  );
}

// Orbital Path Ring Component - Bright white/cyan like reference
function OrbitalPath({ radius, color = "#00FFFF", opacity = 0.6, name = "" }) {
  const points = [];
  const segments = 128;
  
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius
      )
    );
  }
  
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
  
  return (
    <line geometry={lineGeometry}>
      <lineBasicMaterial color={color} transparent opacity={opacity} linewidth={3} />
    </line>
  );
}

// Generic Planet Component - Enhanced 3D appearance with realistic textures
function Planet({ name, size, color, orbitRadius, orbitSpeed, hasRings = false, ringColor = "#ffffff", emissiveIntensity = 0, showLabel = true, roughness = 0.7, metalness = 0.1, planetType = null }) {
  const planetRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Generate texture based on planet type
  const planetTexture = useMemo(() => {
    if (!planetType) return null;
    switch (planetType) {
      case 'mercury': return createMercuryTexture();
      case 'venus': return createVenusTexture();
      case 'mars': return createMarsTexture();
      case 'jupiter': return createJupiterTexture();
      case 'saturn': return createSaturnTexture();
      case 'uranus': return createUranusTexture();
      case 'neptune': return createNeptuneTexture();
      default: return null;
    }
  }, [planetType]);
  
  useFrame((state) => {
    if (planetRef.current) {
      const time = state.clock.getElapsedTime();
      const angle = time * orbitSpeed;
      planetRef.current.position.x = Math.cos(angle) * orbitRadius;
      planetRef.current.position.z = Math.sin(angle) * orbitRadius;
      planetRef.current.rotation.y += 0.005;
    }
  });
  
  return (
    <group ref={planetRef}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[size, 128, 128]} />
        <meshStandardMaterial
          map={planetTexture}
          color={planetTexture ? "#ffffff" : color}
          emissive={planetTexture ? "#000000" : color}
          emissiveIntensity={planetTexture ? 0 : emissiveIntensity}
          roughness={roughness}
          metalness={metalness}
          bumpMap={planetTexture}
          bumpScale={0.02}
        />
      </mesh>
      
      {/* Saturn-like rings */}
      {hasRings && (
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <ringGeometry args={[size * 1.5, size * 2.2, 64]} />
          <meshBasicMaterial
            color={ringColor}
            side={THREE.DoubleSide}
            transparent
            opacity={0.6}
          />
        </mesh>
      )}
      
      {/* Planet label - always visible in solar view */}
      {showLabel && (
        <Html distanceFactor={15} position={[0, size + 0.8, 0]} center>
          <div className="bg-gray-900/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-cyan-400/60 shadow-2xl">
            <div className="text-cyan-200 text-[10px] font-bold whitespace-nowrap tracking-wide drop-shadow-lg">{name}</div>
          </div>
        </Html>
      )}
      
      {/* Enhanced glow on hover */}
      {hovered && (
        <mesh>
          <sphereGeometry args={[size * 1.3, 32, 32]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.2}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}
    </group>
  );
}

// Realistic Earth Component with texture and advanced atmosphere shader
function Earth({ earthGroupRef }) {
  const earthRef = useRef();
  const cloudsRef = useRef();
  const atmosphereRef = useRef();
  
  // Create realistic Earth texture with blue oceans and green/brown continents
  const earthTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 4096;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d');
    
    // Bright blue ocean base - clean and vibrant
    const oceanGradient = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width / 2);
    oceanGradient.addColorStop(0, '#0088dd');
    oceanGradient.addColorStop(0.5, '#0066cc');
    oceanGradient.addColorStop(1, '#0055bb');
    ctx.fillStyle = oceanGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Larger, more realistic continents with bright green
    ctx.globalAlpha = 1;
    ctx.shadowColor = 'rgba(60, 120, 60, 0.4)';
    ctx.shadowBlur = 15;
    
    // North America (left-center)
    const drawContinent = (centerX, centerY, scale, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      // Irregular continent shape
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        const wobble = 0.6 + Math.random() * 0.8;
        const radius = scale * wobble;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius * 0.7;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    };
    
    // Americas
    drawContinent(1000, 600, 350, '#66cc55'); // North America
    drawContinent(1200, 1200, 280, '#77dd66'); // South America
    
    // Africa/Europe
    drawContinent(2200, 700, 300, '#88cc66');
    drawContinent(2100, 500, 150, '#99dd77');
    
    // Asia
    drawContinent(2800, 600, 450, '#77cc66');
    drawContinent(3200, 800, 250, '#88dd77');
    
    // Australia
    drawContinent(3400, 1300, 180, '#99cc77');
    
    // Add more detailed landmasses with bright green/yellow
    const continentDetails = [
      // North America details
      { x: 900, y: 550, radius: 120, color: '#88ee77' },
      { x: 1100, y: 700, radius: 100, color: '#99dd88' },
      { x: 950, y: 800, radius: 80, color: '#aabb88' },
      
      // South America details
      { x: 1150, y: 1100, radius: 90, color: '#77dd77' },
      { x: 1250, y: 1300, radius: 110, color: '#88cc77' },
      
      // Africa/Europe details
      { x: 2150, y: 650, radius: 130, color: '#ddcc88' },
      { x: 2300, y: 800, radius: 140, color: '#ccbb77' },
      { x: 2100, y: 450, radius: 80, color: '#99dd99' },
      
      // Asia details
      { x: 2700, y: 550, radius: 160, color: '#aadd88' },
      { x: 3000, y: 700, radius: 180, color: '#88cc77' },
      { x: 3300, y: 850, radius: 120, color: '#99dd99' },
      
      // Australia
      { x: 3400, y: 1300, radius: 90, color: '#ddcc88' }
    ];
    
    continentDetails.forEach(detail => {
      ctx.fillStyle = detail.color;
      ctx.beginPath();
      ctx.arc(detail.x, detail.y, detail.radius, 0, Math.PI * 2);
      ctx.fill();
      
      // Add terrain variations
      for (let i = 0; i < 5; i++) {
        const offsetAngle = (i / 5) * Math.PI * 2;
        const offsetX = detail.x + Math.cos(offsetAngle) * detail.radius * 0.5;
        const offsetY = detail.y + Math.sin(offsetAngle) * detail.radius * 0.5;
        const offsetRadius = detail.radius * (0.3 + Math.random() * 0.3);
        ctx.fillStyle = i % 2 === 0 ? '#bbee99' : '#eedd99';
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(offsetX, offsetY, offsetRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    
    // Add bright white polar ice caps
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
    ctx.shadowBlur = 25;
    
    // North Pole
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * 150; // Top
      const radius = 5 + Math.random() * 25;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // South Pole
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * canvas.width;
      const y = canvas.height - Math.random() * 150; // Bottom
      const radius = 5 + Math.random() * 25;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    return new THREE.CanvasTexture(canvas);
  }, []);
  
  // Create realistic white cloud texture
  const cloudTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 4096;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d');
    
    // Transparent background
    ctx.fillStyle = 'rgba(0, 0, 0, 0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add realistic wispy white clouds with more detail
    ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
    ctx.shadowBlur = 15;
    
    // Dense cloud coverage
    for (let i = 0; i < 300; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 20 + Math.random() * 100;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.globalAlpha = 0.4 + Math.random() * 0.5;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      
      // Add sub-clouds for texture
      for (let j = 0; j < 3; j++) {
        const offsetX = x + (Math.random() - 0.5) * radius * 1.5;
        const offsetY = y + (Math.random() - 0.5) * radius * 1.5;
        const subRadius = radius * (0.3 + Math.random() * 0.5);
        ctx.globalAlpha = 0.3 + Math.random() * 0.4;
        ctx.beginPath();
        ctx.arc(offsetX, offsetY, subRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    return new THREE.CanvasTexture(canvas);
  }, []);
  
  useFrame((state, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.04; // Smooth rotation
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.055; // Slightly faster clouds
    }
  });

  // Create advanced atmosphere shader material
  const atmosphereMaterial = useMemo(() => {
    const shader = getAtmosphereShader();
    return new THREE.ShaderMaterial({
      uniforms: shader.uniforms,
      vertexShader: shader.vertexShader,
      fragmentShader: shader.fragmentShader,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true
    });
  }, []);

  return (
    <group ref={earthGroupRef}>
      {/* Earth sphere with realistic blue/green texture */}
      <mesh ref={earthRef} receiveShadow castShadow>
        <sphereGeometry args={[2, 512, 512]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.8}
          metalness={0.05}
          emissive="#000000"
          emissiveIntensity={0}
          bumpMap={earthTexture}
          bumpScale={0.05}
        />
      </mesh>
      
      {/* Cloud layer - more realistic white clouds */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.03, 256, 256]} />
        <meshStandardMaterial
          map={cloudTexture}
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </mesh>
      
      {/* Advanced Atmosphere with custom shader and uniforms */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[2.4, 128, 128]} />
        <primitive object={atmosphereMaterial} attach="material" />
      </mesh>
      
      {/* Simple cyan atmospheric glow band */}
      <mesh>
        <sphereGeometry args={[2.5, 128, 128]} />
        <meshBasicMaterial
          color="#00ddff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// EarthSystem - Earth with satellites
function EarthSystem({ visualSatellites, onSatelliteClick, getColor }) {
  const earthSystemRef = useRef();
  const [earthHovered, setEarthHovered] = useState(false);
  
  return (
    <group ref={earthSystemRef}>
      <group
        onPointerOver={() => setEarthHovered(true)}
        onPointerOut={() => setEarthHovered(false)}
      >
        <Earth earthGroupRef={earthSystemRef} />
        
        {/* Satellite orbital paths - white rings like reference */}
        {[3, 3.5, 4, 4.5, 5].map((radius, index) => (
          <mesh key={index} rotation={[Math.PI / 2 + (index * 0.1), 0, index * 0.2]}>
            <torusGeometry args={[radius, 0.008, 16, 100]} />
            <meshBasicMaterial 
              color="#ffffff" 
              transparent 
              opacity={0.4 - (index * 0.05)}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
      
      {/* Satellites orbit around Earth */}
      {visualSatellites.map((sat, index) => {
        const angle = (index / visualSatellites.length) * Math.PI * 2;
        const radius = 3 + (index * 0.3);
        const position = [
          Math.cos(angle) * radius,
          Math.sin(angle * 0.5) * 0.8,
          Math.sin(angle) * radius
        ];
        
        return (
          <Satellite
            key={sat.id}
            position={position}
            color={getColor(sat.status)}
            label={sat.name}
            riskScore={sat.riskScore}
            status={sat.status}
            onClick={() => onSatelliteClick(sat)}
          />
        );
      })}
    </group>
  );
}

// Realistic Satellite Component
function Satellite({ position, color, label, riskScore, status, onClick }) {
  const satelliteRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (satelliteRef.current) {
      const time = state.clock.getElapsedTime();
      const radius = Math.sqrt(position[0] ** 2 + position[1] ** 2 + position[2] ** 2);
      
      // Smooth orbital motion with slight variation
      satelliteRef.current.position.x = Math.cos(time * 0.3 + position[0]) * radius;
      satelliteRef.current.position.z = Math.sin(time * 0.3 + position[0]) * radius;
      satelliteRef.current.position.y = Math.sin(time * 0.2 + position[1]) * (radius * 0.25);
      
      // Smooth rotation to face Earth
      const earthPosition = new THREE.Vector3(0, 0, 0);
      satelliteRef.current.lookAt(earthPosition);
      
      // Add gentle tumble for realism
      satelliteRef.current.rotation.z += 0.002;
    }
  });

  return (
    <group ref={satelliteRef} position={position}>
      {/* Main satellite body - sleek realistic shape */}
      <mesh
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.15, 0.15, 0.22]} />
        <meshStandardMaterial
          color="#d5d5d5"
          metalness={0.95}
          roughness={0.15}
          emissive={status === 'critical' ? color : '#000000'}
          emissiveIntensity={status === 'critical' ? 0.6 : 0}
        />
      </mesh>
      
      {/* Communication dish - more prominent */}
      <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 4, 0, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.06, 0.025, 24]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Antenna array - sleeker */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, 0.18, 12]} />
        <meshStandardMaterial color="#e8e8e8" metalness={0.85} roughness={0.15} />
      </mesh>
      
      {/* Antenna tip */}
      <mesh position={[0, 0.38, 0]}>
        <sphereGeometry args={[0.015, 16, 16]} />
        <meshStandardMaterial color="#ff4444" metalness={0.7} roughness={0.3} emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Solar panels - sleeker design, larger like reference */}
      <group>
        {/* Left panel base */}
        <mesh position={[-0.48, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.02, 0.35]} />
          <meshStandardMaterial
            color="#1a2858"
            metalness={0.98}
            roughness={0.02}
            emissive="#0a1328"
            emissiveIntensity={0.15}
          />
        </mesh>
        {/* Left panel cells - grid pattern */}
        <mesh position={[-0.48, 0.015, 0]}>
          <boxGeometry args={[0.58, 0.01, 0.33]} />
          <meshStandardMaterial
            color="#2a4a9f"
            metalness={0.95}
            roughness={0.05}
            emissive="#1a2a5f"
            emissiveIntensity={0.2}
          />
        </mesh>
        
        {/* Right panel base */}
        <mesh position={[0.48, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.02, 0.35]} />
          <meshStandardMaterial
            color="#1a2858"
            metalness={0.98}
            roughness={0.02}
            emissive="#0a1328"
            emissiveIntensity={0.15}
          />
        </mesh>
        {/* Right panel cells */}
        <mesh position={[0.38, 0.012, 0]}>
          <boxGeometry args={[0.43, 0.008, 0.26]} />
          <meshStandardMaterial
            color="#2a4a9f"
            metalness={0.95}
            roughness={0.05}
            emissive="#1a2a5f"
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>
      
      {/* Status indicator light - more prominent */}
      <mesh position={[0, 0, 0.14]}>
        <sphereGeometry args={[0.025, 20, 20]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={status === 'critical' ? 2.5 : 1.2}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>
      
      {/* Status indicator glow */}
      <mesh position={[0, 0, 0.14]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={status === 'critical' ? 0.4 : 0.2}
        />
      </mesh>
      
      {/* Orbital trail effect */}
      {status === 'critical' && (
        <Sparkles
          count={15}
          scale={0.5}
          size={2}
          speed={0.4}
          color={color}
        />
      )}
      
      {/* Enhanced hover tooltip */}
      {hovered && (
        <Html distanceFactor={8}>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-br from-space-dark via-space-dark to-space-darker backdrop-blur-xl border-2 border-white/30 rounded-xl p-4 shadow-2xl min-w-[220px]"
            style={{ 
              boxShadow: `0 0 30px ${color}40, 0 10px 40px rgba(0,0,0,0.5)` 
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div 
                className="w-2 h-2 rounded-full animate-pulse" 
                style={{ backgroundColor: color }}
              />
              <div className="text-white font-bold text-sm">{label}</div>
            </div>
            <div className="text-xs text-gray-300 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Risk Score:</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ 
                        width: `${riskScore}%`,
                        backgroundColor: riskScore >= 70 ? '#ff0055' : riskScore >= 50 ? '#ffaa00' : '#00ff88'
                      }}
                    />
                  </div>
                  <span className={`font-bold ${
                    riskScore >= 70 ? 'text-red-400' : 
                    riskScore >= 50 ? 'text-yellow-400' : 
                    'text-green-400'
                  }`}>
                    {riskScore}%
                  </span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className={`font-bold text-xs px-2 py-0.5 rounded-full ${
                  status === 'critical' ? 'bg-red-500/20 text-red-400' : 
                  status === 'warning' ? 'bg-yellow-500/20 text-yellow-400' : 
                  'bg-green-500/20 text-green-400'
                }`}>
                  {status.toUpperCase()}
                </span>
              </div>
            </div>
          </motion.div>
        </Html>
      )}
    </group>
  );
}

// Enhanced Stars Background - subtle for blue space
function StarsBackground() {
  return (
    <>
      <DreiStars 
        radius={100} 
        depth={50} 
        count={2000} 
        factor={2} 
        saturation={0} 
        fade 
        speed={0.2} 
      />
    </>
  );
}

// Helper function to get color based on status
const getColor = (status) => {
  switch (status) {
    case 'critical':
      return '#ff0055';
    case 'warning':
      return '#ffaa00';
    default:
      return '#00ff88';
  }
};

// Main 3D Scene Component with enhanced lighting and effects
const EarthScene = ({ satellites, onSatelliteClick }) => {
  // Filter out satellites without required data
  const visualSatellites = satellites.filter(sat => 
    sat && sat.id && sat.name && sat.status
  );
  
  return (
    <div className="w-full h-[500px] rounded-xl overflow-hidden relative" style={{ background: 'radial-gradient(ellipse at center, #1a2332 0%, #0a0e1a 50%, #000000 100%)' }}>
      <Canvas
        camera={{ position: [0, 1, 8], fov: 60 }}
        style={{ background: 'transparent' }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        {/* Enhanced lighting for bright space scene like reference */}
        <ambientLight intensity={0.8} color="#b8d4e8" />
        
        {/* Main key light from the sun - bright */}
        <directionalLight 
          position={[5, 3, 5]} 
          intensity={5} 
          color="#FFE5B4"
          castShadow
          shadow-mapSize-width={4096}
          shadow-mapSize-height={4096}
          shadow-camera-near={0.5}
          shadow-camera-far={50}
          shadow-bias={-0.0001}
        />
        
        {/* Additional fill lights for bright planets */}
        <pointLight position={[0, 30, 0]} intensity={2.5} color="#d4e8ff" />
        <pointLight position={[0, -15, 0]} intensity={1.5} color="#4a7fa8" />
        <pointLight position={[50, 10, 50]} intensity={2} color="#ffffff" />
        
        {/* Subtle rim lights for depth */}
        <pointLight position={[0, 0, -10]} intensity={0.3} color="#00d9ff" />
        <pointLight position={[-8, 0, 0]} intensity={0.2} color="#00d9ff" />
        <pointLight position={[8, 0, 0]} intensity={0.2} color="#00d9ff" />
        
        <StarsBackground />
        
        {/* Earth system with satellites */}
        <EarthSystem
          visualSatellites={visualSatellites}
          onSatelliteClick={onSatelliteClick}
          getColor={getColor}
        />
        
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minDistance={4}
          maxDistance={15}
          autoRotate={true}
          autoRotateSpeed={0.3}
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
      
      {/* Enhanced scene info overlay with better design */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-4 left-4 right-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-3 bg-space-dark/80 backdrop-blur-xl border border-white/10 px-4 py-2.5 rounded-xl shadow-lg">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-1.5 h-1.5 rounded-full bg-space-blue animate-pulse" />
            <span className="text-gray-300">🖱️ Drag to rotate</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2 text-xs">
            <div className="w-1.5 h-1.5 rounded-full bg-space-cyan animate-pulse" />
            <span className="text-gray-300">🔍 Scroll to zoom</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2 text-xs">
            <div className="w-1.5 h-1.5 rounded-full bg-space-green animate-pulse" />
            <span className="text-gray-300">👆 Click satellites</span>
          </div>
        </div>
        
        <div className="bg-space-dark/80 backdrop-blur-xl border border-white/10 px-4 py-2.5 rounded-xl shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-space-blue to-space-cyan animate-spin" 
                   style={{ animationDuration: '3s' }} />
              <span className="text-gray-300 font-medium">Live Tracking</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-2 text-xs">
              <span className="text-cyan-400 font-semibold">
                🌍 Earth Focus
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EarthScene;
