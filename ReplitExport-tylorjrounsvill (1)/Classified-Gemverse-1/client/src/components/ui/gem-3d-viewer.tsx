/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface Gem3DViewerProps {
  gemstoneType: string;
  color?: string;
  rotation?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showInfo?: boolean;
  caratWeight?: number;
  gradeColor?: string;
  clarity?: string;
}

function Gem3DViewer({
  gemstoneType = 'diamond',
  color = '#3689ff',
  rotation = true,
  size = 'md',
  className,
  showInfo = false,
  caratWeight = 1.0,
  gradeColor = 'D',
  clarity = 'VS1'
}: Gem3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const gemRef = useRef<THREE.Mesh | null>(null);
  
  // Size mapping
  const sizeMap = {
    sm: { height: 150, width: '100%' },
    md: { height: 250, width: '100%' },
    lg: { height: 350, width: '100%' }
  };

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Create scene with a lighter background for better contrast
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x242424); // Slightly lighter background
    
    // Create camera with improved parameters
    const camera = new THREE.PerspectiveCamera(
      60, // Narrower FOV for better detail
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    cameraRef.current = camera;
    // Position camera at an optimal angle to showcase the round cut features
    camera.position.set(0, 3, 5);
    camera.lookAt(0, 0, 0);
    
    // Create enhanced renderer with improved settings
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    rendererRef.current = renderer;
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio); // Sharper rendering
    // Setup renderer for physically accurate rendering
    // Use type assertion to handle property changes between Three.js versions
    const rendererAny = renderer as any;
    
    // Modern lighting model for physically accurate rendering
    if ('useLegacyLights' in renderer) {
      renderer.useLegacyLights = false;
    } else if ('physicallyCorrectLights' in rendererAny) {
      rendererAny.physicallyCorrectLights = true;
    }
    
    // Handle color space configuration
    if ('outputColorSpace' in renderer) {
      if ('SRGBColorSpace' in THREE) {
        renderer.outputColorSpace = (THREE as any).SRGBColorSpace;
      } else {
        renderer.outputColorSpace = 'srgb';
      }
    } else if ('outputEncoding' in rendererAny) {
      if ('sRGBEncoding' in THREE) {
        rendererAny.outputEncoding = (THREE as any).sRGBEncoding;
      } else {
        rendererAny.outputEncoding = 3001; // sRGBEncoding constant value
      }
    }
    
    // Set tone mapping for much brighter HDR-like rendering
    if ('ACESFilmicToneMapping' in THREE) {
      renderer.toneMapping = (THREE as any).ACESFilmicToneMapping;
    } else {
      renderer.toneMapping = 5; // ACESFilmicToneMapping constant value
    }
    renderer.toneMappingExposure = 1.8; // Much brighter exposure (increased from 1.2 to 1.8)
    renderer.shadowMap.enabled = true; // Enable shadows
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Soft shadows
    containerRef.current.appendChild(renderer.domElement);
    
    // Create controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controlsRef.current = controls;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    
    // Create much brighter lighting setup for better visibility
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); // Increased from 0.3 to 0.8
    scene.add(ambientLight);
    
    // Main key light - much stronger and better positioned
    const keyLight = new THREE.SpotLight(0xffffff, 3.0); // Doubled intensity from 1.5 to 3.0
    keyLight.position.set(3, 5, 5); // Closer to the gem
    keyLight.angle = Math.PI / 4; // Wider angle
    keyLight.penumbra = 0.5;
    keyLight.decay = 0.5; // Less decay for brighter light
    keyLight.distance = 20;
    scene.add(keyLight);
    
    // Fill light with increased intensity
    const fillLight = new THREE.PointLight(0xffffff, 1.5); // Increased from 0.7 to 1.5
    fillLight.position.set(-3, 2, 5); // Better positioned
    scene.add(fillLight);
    
    // Strong front light for better visibility
    const frontLight = new THREE.DirectionalLight(0xffffff, 1.8);
    frontLight.position.set(0, 0, 10);
    scene.add(frontLight);
    
    // Rim light to highlight edges with increased intensity
    const rimLight = new THREE.PointLight(0xadd8e6, 1.5); // Increased from 0.8 to 1.5
    rimLight.position.set(0, -7, -5);
    scene.add(rimLight);
    
    // Bottom light with increased intensity
    const bottomLight = new THREE.PointLight(0xffffff, 1.0); // Increased from 0.4 to 1.0
    bottomLight.position.set(0, -5, 2);
    scene.add(bottomLight);
    
    // Create gemstone geometry based on type
    let geometry;
    let material;
    
    switch (gemstoneType.toLowerCase()) {
      case 'diamond':
        geometry = new THREE.OctahedronGeometry(2, 2);
        material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(color),
          metalness: 0.1,
          roughness: 0.05,
          transmission: 0.95,
          transparent: true,
          ior: 2.4,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
          thickness: 0.5
        });
        break;
        
      case 'sapphire':
        // Create an oval cut sapphire
        const ovalRadiusX = 1.2;   // Wider X radius for oval shape
        const ovalRadiusZ = 0.8;   // Narrower Z radius for oval shape
        const ovalHeight = 1.6;    // Height of the sapphire
        const ovalSegments = 32;   // Segments for smooth oval
        
        // Start with a sphere and modify it to create oval cut
        geometry = new THREE.SphereGeometry(1, ovalSegments, ovalSegments/2);
        
        // Modify vertices to create oval cut shape
        const positions = geometry.getAttribute('position');
        const tempVertex = new THREE.Vector3();
        
        for (let i = 0; i < positions.count; i++) {
          tempVertex.fromBufferAttribute(positions, i);
          
          // Scale to create oval shape
          tempVertex.x *= ovalRadiusX;
          tempVertex.z *= ovalRadiusZ;
          tempVertex.y *= ovalHeight * 0.6; // Flatten the gem
          
          // Create oval cut facets - flatten top and create pavilion
          if (tempVertex.y > 0.3) {
            // Crown area - create table and crown facets
            const distFromCenter = Math.sqrt(tempVertex.x * tempVertex.x + tempVertex.z * tempVertex.z);
            if (distFromCenter < 0.4) {
              tempVertex.y = 0.4; // Flat table
            } else {
              // Crown facets
              const angle = Math.atan2(tempVertex.z, tempVertex.x);
              const facetCount = 8;
              const facetAngle = Math.floor(angle / (Math.PI * 2 / facetCount)) * (Math.PI * 2 / facetCount);
              const facetOffset = Math.sin(facetAngle * facetCount) * 0.05;
              tempVertex.y += facetOffset;
            }
          } else {
            // Pavilion area - create pointed bottom
            const distFromCenter = Math.sqrt(tempVertex.x * tempVertex.x + tempVertex.z * tempVertex.z);
            tempVertex.y = Math.max(tempVertex.y, -0.8 + distFromCenter * 0.3);
          }
          
          positions.setXYZ(i, tempVertex.x, tempVertex.y, tempVertex.z);
        }
        
        geometry.computeVertexNormals();
        
        // Create realistic sapphire material with inclusions
        const sapphireColor = color === '#3689ff' ? '#1e40af' : color;
        
        material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(sapphireColor),
          metalness: 0.05,
          roughness: 0.15,
          transmission: 0.7,
          transparent: true,
          opacity: 0.9,
          ior: 1.77, // Sapphire refractive index
          thickness: 0.8,
          clearcoat: 0.8,
          clearcoatRoughness: 0.05,
          attenuationColor: new THREE.Color('#3b82f6'),
          attenuationDistance: 2.0,
        });
        
        // Add inclusions as small darker spots/lines
        const inclusionTexture = new THREE.DataTexture(
          new Uint8Array(512 * 512 * 4),
          512,
          512,
          THREE.RGBAFormat
        );
        
        // Create inclusion pattern
        const inclusionData = inclusionTexture.image.data;
        for (let i = 0; i < inclusionData.length; i += 4) {
          const x = (i / 4) % 512;
          const y = Math.floor((i / 4) / 512);
          
          // Base transparency
          inclusionData[i] = 255;     // R
          inclusionData[i + 1] = 255; // G
          inclusionData[i + 2] = 255; // B
          inclusionData[i + 3] = 0;   // A (transparent)
          
          // Add small random inclusions
          if (Math.random() < 0.003) {
            inclusionData[i] = 20;      // Dark red
            inclusionData[i + 1] = 30;  // Dark green
            inclusionData[i + 2] = 60;  // Dark blue
            inclusionData[i + 3] = 180; // Semi-transparent
          }
          
          // Add silk-like inclusions (fine lines)
          if (Math.sin(x * 0.1) * Math.cos(y * 0.05) > 0.97) {
            inclusionData[i] = 40;
            inclusionData[i + 1] = 50;
            inclusionData[i + 2] = 80;
            inclusionData[i + 3] = 120;
          }
          
          // Add occasional larger inclusion
          const distFromCenter = Math.sqrt((x - 256) * (x - 256) + (y - 256) * (y - 256));
          if (distFromCenter < 20 && Math.random() < 0.01) {
            inclusionData[i] = 10;
            inclusionData[i + 1] = 20;
            inclusionData[i + 2] = 40;
            inclusionData[i + 3] = 200;
          }
        }
        
        inclusionTexture.needsUpdate = true;
        material.alphaMap = inclusionTexture;
        break;
        
      case 'ruby':
        geometry = new THREE.DodecahedronGeometry(2, 0);
        material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(color),
          metalness: 0.2,
          roughness: 0.15,
          transmission: 0.8,
          transparent: true,
          ior: 1.77, // Refractive index for corundum (ruby)
          thickness: 0.8,
          clearcoat: 0.4,
          clearcoatRoughness: 0.3
        });
        break;
        
      case 'emerald':
        geometry = new THREE.DodecahedronGeometry(2, 0);
        // Emeralds typically have more inclusions and less clarity
        material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(color),
          metalness: 0.1,
          roughness: 0.3,
          transmission: 0.7,
          transparent: true,
          ior: 1.57, // Refractive index for emeralds
          thickness: 1.0,
          clearcoat: 0.3,
          clearcoatRoughness: 0.4
        });
        break;
        
      case 'amethyst':
        geometry = new THREE.IcosahedronGeometry(2, 0);
        material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(color),
          metalness: 0.1,
          roughness: 0.2,
          transmission: 0.8,
          transparent: true,
          ior: 1.54, // Refractive index for quartz (amethyst)
          thickness: 0.7
        });
        break;
        
      default:
        geometry = new THREE.OctahedronGeometry(2, 2);
        material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(color),
          metalness: 0.1,
          roughness: 0.1,
          transmission: 0.9,
          transparent: true,
          ior: 2.4,
          thickness: 0.5
        });
    }
    
    // Create mesh
    const gem = new THREE.Mesh(geometry, material);
    
    // Apply initial rotation for oval cut sapphire to better showcase the cut
    if (gemstoneType.toLowerCase() === 'sapphire') {
      // Rotate to show the oval cut features
      gem.rotation.x = Math.PI * 0.15;
      gem.rotation.y = Math.PI * 0.1;
    }
    
    gemRef.current = gem;
    scene.add(gem);
    
    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      if (rotation && gemRef.current) {
        gemRef.current.rotation.x += 0.005;
        gemRef.current.rotation.y += 0.01;
      }
      
      if (controlsRef.current) {
        controlsRef.current.update();
      }
      
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    
    animate();
    
    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      
      cameraRef.current.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      
      if (containerRef.current && rendererRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, [gemstoneType, color, rotation]);
  
  return (
    <Card className={cn("overflow-hidden", className)}>
      <div 
        ref={containerRef} 
        style={{ 
          height: sizeMap[size].height, 
          width: sizeMap[size].width,
          position: 'relative' 
        }}
      >
        {showInfo && (
          <div className="absolute top-3 right-3 z-10">
            <Badge variant="outline" className="bg-background/80 backdrop-blur-sm text-primary">
              {caratWeight} Carat
            </Badge>
          </div>
        )}
      </div>
      
      {showInfo && (
        <CardContent className="p-3">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-heading text-foreground">{gemstoneType}</h3>
              <p className="text-sm text-muted-foreground">
                {gradeColor} Color • {clarity} Clarity
              </p>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default Gem3DViewer;
