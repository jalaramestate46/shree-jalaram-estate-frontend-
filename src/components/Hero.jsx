import { Link } from "react-router-dom";
import { MdArrowForward, MdCheckCircle } from "react-icons/md";
import { FaPhone, FaShieldAlt, FaMapMarkerAlt, FaChartLine } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroSection({ homeStory }) {
  const heroKicker = homeStory?.kicker || "Premium Real Estate Solutions";
  const heroTitle = homeStory?.title || "Your Dream Property Awaits Here";
  const heroDescription =
    homeStory?.description ||
    "Discover curated properties in Surat's prime locations. Expert guidance, verified listings, and transparent deals for your perfect investment.";
  const primaryLabel = homeStory?.primaryLabel || "Explore Properties";
  const primaryPath = homeStory?.primaryPath || "/search";
  const secondaryLabel = homeStory?.secondaryLabel || "Talk to Advisor";
  const secondaryPath = homeStory?.secondaryPath || "/contactus";

  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const container = canvas.parentElement;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    
    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 7.5, 11);
    camera.lookAt(0, 0, 0);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0x84cc16, 1.2); // Primary lime green
    directionalLight1.position.set(5, 10, 5);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0x38bdf8, 0.95); // Sky blue
    directionalLight2.position.set(-5, 5, -5);
    scene.add(directionalLight2);

    const pointLight = new THREE.PointLight(0xffffff, 0.8, 20);
    pointLight.position.set(0, 3, 0);
    scene.add(pointLight);

    // 5. Procedural 3D Plots/Buildings City Grid
    const gridSize = 6;
    const spacing = 1.25;
    const buildings = [];

    // Group for all buildings to rotate together
    const cityGroup = new THREE.Group();
    scene.add(cityGroup);

    const boxGeom = new THREE.BoxGeometry(0.75, 1, 0.75);

    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        // Calculate centered grid position
        const posX = (x - (gridSize - 1) / 2) * spacing;
        const posZ = (z - (gridSize - 1) / 2) * spacing;
        
        // Height formula: shorter on the edges
        const distFromCenter = Math.sqrt(posX * posX + posZ * posZ);
        const maxHeight = Math.max(0.5, 3.8 - distFromCenter * 0.8);
        const height = 0.6 + Math.random() * maxHeight;

        // Glassmorphic building material
        const material = new THREE.MeshStandardMaterial({
          color: 0x0f172a, // Dark slate-900 core
          roughness: 0.15,
          metalness: 0.85,
          transparent: true,
          opacity: 0.65,
          flatShading: true
        });

        const mesh = new THREE.Mesh(boxGeom, material);
        mesh.scale.set(1, height, 1);
        mesh.position.set(posX, height / 2, posZ);

        // Glowing wireframe helper overlay
        const edges = new THREE.EdgesGeometry(boxGeom);
        const lineMaterial = new THREE.LineBasicMaterial({
          color: 0x84cc16, // Lime green glow
          transparent: true,
          opacity: 0.45
        });
        const line = new THREE.LineSegments(edges, lineMaterial);
        mesh.add(line);

        mesh.userData = {
          defaultColor: 0x0f172a,
          glowColor: 0x84cc16,
          lineMaterial: lineMaterial,
          meshMaterial: material,
          baseHeight: height,
          posX,
          posZ,
          index: buildings.length
        };

        cityGroup.add(mesh);
        buildings.push(mesh);
      }
    }

    // Centered base grid representing the plots land
    const gridHelper = new THREE.GridHelper(10, 10, 0x38bdf8, 0x334155);
    gridHelper.position.y = 0.01;
    cityGroup.add(gridHelper);

    // 6. Particle Field (drifting data points)
    const particleCount = 75;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = Math.random() * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      
      speeds.push({
        y: 0.005 + Math.random() * 0.01,
        x: (Math.random() - 0.5) * 0.003,
        z: (Math.random() - 0.5) * 0.003
      });
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Canvas-based glow dot texture for points
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext('2d');
    const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)'); // Sky blue glow
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 16, 16);
    
    const pTexture = new THREE.CanvasTexture(pCanvas);
    const pMaterial = new THREE.PointsMaterial({
      size: 0.3,
      map: pTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeom, pMaterial);
    scene.add(particles);

    // 7. Interaction and Animation
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let targetMouse = new THREE.Vector2();
    let isMouseOver = false;

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      isMouseOver = true;
    };

    const onMouseLeave = () => {
      isMouseOver = false;
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseleave', onMouseLeave);

    // Frame variables
    let clock = new THREE.Clock();

    const animate = () => {
      const requestID = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse coordinate interpolation
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      // Slow idle city rotation
      cityGroup.rotation.y = elapsedTime * 0.04;

      // Parallax camera effect on mousemove
      if (isMouseOver) {
        camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.05;
        camera.position.y += ((7.5 + mouse.y * 1.8) - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      } else {
        camera.position.x += (0 - camera.position.x) * 0.05;
        camera.position.y += (7.5 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      }

      // Update particle positions
      const pPositions = particleGeom.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3 + 1] += speeds[i].y;
        pPositions[i * 3] += speeds[i].x;
        pPositions[i * 3 + 2] += speeds[i].z;

        // Wrap around boundary
        if (pPositions[i * 3 + 1] > 6) {
          pPositions[i * 3 + 1] = 0;
          pPositions[i * 3] = (Math.random() - 0.5) * 12;
          pPositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
        }
      }
      particleGeom.attributes.position.needsUpdate = true;

      // Interaction Raycasting
      raycaster.setFromCamera(isMouseOver ? targetMouse : new THREE.Vector2(-999, -999), camera);
      const intersects = raycaster.intersectObjects(buildings);

      const hoveredIndex = intersects.length > 0 ? intersects[0].object.userData.index : null;

      // Animate building scales and lines based on hover state
      buildings.forEach((mesh, index) => {
        const data = mesh.userData;
        const targetHeight = index === hoveredIndex ? data.baseHeight * 1.35 : data.baseHeight;
        const targetScaleX = index === hoveredIndex ? 1.15 : 1.0;
        const targetScaleZ = index === hoveredIndex ? 1.15 : 1.0;

        // Smooth height scaling interpolation
        mesh.scale.y += (targetHeight - mesh.scale.y) * 0.12;
        mesh.scale.x += (targetScaleX - mesh.scale.x) * 0.12;
        mesh.scale.z += (targetScaleZ - mesh.scale.z) * 0.12;
        
        // Reposition height so base remains at 0
        mesh.position.y = mesh.scale.y / 2;

        // Animate color / opacity
        if (index === hoveredIndex) {
          data.lineMaterial.color.setHex(0x38bdf8); // Sky blue glow on hover
          data.lineMaterial.opacity = 1.0;
          data.meshMaterial.emissive.setHex(0x0369a1); // Deep blue emissive
          data.meshMaterial.opacity = 0.85;
        } else {
          data.lineMaterial.color.setHex(0x84cc16); // Normal lime green glow
          data.lineMaterial.opacity = 0.35 + Math.sin(elapsedTime * 2.2 + data.posX) * 0.12; // Pulsing glow
          data.meshMaterial.emissive.setHex(0x000000);
          data.meshMaterial.opacity = 0.6;
        }
      });

      renderer.render(scene, camera);
      return requestID;
    };

    const requestID = animate();

    // 8. Resize Handler
    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup function to prevent GPU/Memory leaks
    return () => {
      cancelAnimationFrame(requestID);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseleave', onMouseLeave);

      // Clean scene elements
      buildings.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.userData.meshMaterial.dispose();
        mesh.userData.lineMaterial.dispose();
        mesh.children.forEach(child => {
          if (child.geometry) child.geometry.dispose();
        });
      });

      boxGeom.dispose();
      particleGeom.dispose();
      pMaterial.dispose();
      pTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative -mt-24 overflow-hidden pt-24 sm:pt-28">
      {/* Enhanced gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      
      {/* Animated background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-sky-400/5 rounded-full blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Top badge with animation */}
        <div className="flex justify-center mb-8 animate-fadeInDown">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 backdrop-blur-sm">
            <HiSparkles className="h-4 w-4 text-primary animate-spin" style={{animationDuration: '3s'}} />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">
              {heroKicker}
            </span>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="space-y-8 animate-fadeInLeft">
            {/* Main headline with gradient */}
            <div className="space-y-4 md:space-y-3">
              <h1 className="text-5xl md:text-5xl lg:text-7xl font-black leading-tight md:leading-[1.05] text-white">
                {heroTitle.split(" ").slice(0, -2).join(" ") || heroTitle}
                <span className="block bg-gradient-to-r from-primary to-sky-400 bg-clip-text text-transparent">
                  {heroTitle.split(" ").slice(-2).join(" ") || ""}
                </span>
              </h1>
              
              <p className="text-lg md:text-lg text-slate-300 leading-relaxed md:leading-8 max-w-2xl">
                {heroDescription}
              </p>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-slate-200">
                <MdCheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Verified Properties</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <MdCheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Expert Advisors</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <MdCheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Best Returns</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 md:pt-4">
              <Link
                to={primaryPath}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/80 px-8 py-4 md:px-7 md:py-3.5 text-base md:text-sm font-bold text-slate-950 shadow-lg shadow-primary/40 transition duration-300 hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-1"
              >
                {primaryLabel}
                <MdArrowForward className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
              <Link
                to={secondaryPath}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary/40 bg-white/5 px-8 py-4 md:px-7 md:py-3.5 text-base md:text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:border-primary/60 hover:bg-white/10"
              >
                <FaPhone className="h-4 w-4" />
                {secondaryLabel}
              </Link>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 md:gap-4 pt-8 md:pt-6 border-t border-slate-700">
              <div>
                <p className="text-3xl md:text-3xl lg:text-4xl font-black text-primary">1200+</p>
                <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Active Listings</p>
              </div>
              <div>
                <p className="text-3xl md:text-3xl lg:text-4xl font-black text-sky-400">5000+</p>
                <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl md:text-3xl lg:text-4xl font-black text-primary">15+</p>
                <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Years of Trust</p>
              </div>
            </div>
          </div>

          {/* Right side - 3D Interactive Canvas */}
          <div className="relative h-full animate-fadeInRight">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-sky-400/20 rounded-3xl blur-2xl group-hover:blur-0 transition duration-500" />
              
              <div className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-800/40 h-[400px] md:h-[430px] lg:h-[500px] w-full backdrop-blur-md">
                <canvas ref={canvasRef} className="w-full h-full block" />
              </div>

              {/* Floating card - Top left */}
              <div className="absolute -top-6 -left-6 md:top-6 md:left-6 animate-float">
                <div className="rounded-2xl border border-slate-600/50 bg-slate-800/90 backdrop-blur p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Verified</p>
                      <p className="text-sm font-bold text-white">Legal Screened</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card - Bottom right */}
              <div className="absolute -bottom-6 -right-6 md:bottom-6 md:right-6 animate-float" style={{animationDelay: '0.3s'}}>
                <div className="rounded-2xl border border-slate-600/50 bg-slate-800/90 backdrop-blur p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FaChartLine className="h-5 w-5 text-sky-400" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Smart</p>
                      <p className="text-sm font-bold text-white">Data-Backed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card - Top right */}
              <div className="absolute -top-4 -right-4 md:top-12 md:right-0 animate-float" style={{animationDelay: '0.6s'}}>
                <div className="rounded-2xl border border-slate-600/50 bg-slate-800/90 backdrop-blur p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Prime</p>
                      <p className="text-sm font-bold text-white">Locations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease-out;
        }
        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out 0.1s both;
        }
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out 0.2s both;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
