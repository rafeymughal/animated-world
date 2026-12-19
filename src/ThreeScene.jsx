
import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./ThreeScene.css";

function ThreeScene({
  onSceneReady,
  scrollProgressRef,
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#080812");
    scene.fog = new THREE.Fog("#080812", 12, 25);

    // 2. CAMERA
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.5, 8);

    // 3. RENDERER
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 4. MAIN GROUP
    const group = new THREE.Group();
    scene.add(group);

    // 5. PURPLE SPHERE
    const sphereGeometry = new THREE.SphereGeometry(1.25, 96, 96);

    const sphereMaterial = new THREE.MeshPhysicalMaterial({
      color: "#7116c7",
      metalness: 0.45,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });

    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(-1.15, 0, 0.5);
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    group.add(sphere);

    // 6. PINK TORUS
    const torusGeometry = new THREE.TorusGeometry(
      0.85,
      0.28,
      48,
      120
    );

    const torusMaterial = new THREE.MeshPhysicalMaterial({
      color: "#b51a70",
      metalness: 0.8,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });

    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(0.55, 0, 0);
    torus.castShadow = true;
    group.add(torus);

    // 7. CYAN CONE
    const coneGeometry = new THREE.ConeGeometry(0.65, 1.45, 96);

    const coneMaterial = new THREE.MeshPhysicalMaterial({
      color: "#10c9ed",
      metalness: 0.12,
      roughness: 0.12,
      transparent: true,
      opacity: 0.88,
      transmission: 0.15,
      thickness: 0.8,
      ior: 1.35,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
    });

    const cone = new THREE.Mesh(coneGeometry, coneMaterial);
    cone.position.set(1.8, 0, -0.5);
    cone.castShadow = true;
    group.add(cone);

    // 8. FLOOR
    const floorGeometry = new THREE.PlaneGeometry(200, 200);

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: "#10101b",
      roughness: 0.75,
      metalness: 0.15,
    });

    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.55;
    floor.receiveShadow = true;
    scene.add(floor);

    // 9. LIGHTING
    const ambientLight = new THREE.AmbientLight("#ffffff", 0.65);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight("#ffffff", 3);
    mainLight.position.set(-3, 5, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(2048, 2048);
    mainLight.shadow.camera.left = -6;
    mainLight.shadow.camera.right = 6;
    mainLight.shadow.camera.top = 6;
    mainLight.shadow.camera.bottom = -6;
    mainLight.shadow.bias = -0.001;
    scene.add(mainLight);

    const purpleLight = new THREE.PointLight("#b800ff", 55, 12);
    purpleLight.position.set(-2, 2, 3);
    scene.add(purpleLight);

    const pinkLight = new THREE.PointLight("#ff168d", 45, 12);
    pinkLight.position.set(1, 2, 3);
    scene.add(pinkLight);

    const cyanLight = new THREE.PointLight("#00cfff", 45, 12);
    cyanLight.position.set(3, 1, 3);
    scene.add(cyanLight);

    // 10. BACKGROUND PARTICLES
    const particleCount = 450;
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 18;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 2] = -3 - Math.random() * 12;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: "#a855f7",
      size: 0.025,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(
      particleGeometry,
      particleMaterial
    );
    scene.add(particles);

    let entranceActive = typeof onSceneReady === "function";

    const finishEntrance = () => {
      entranceActive = false;
    };

    // Send Three.js objects to Hero3D for GSAP animation
    onSceneReady?.({
      sphere,
      torus,
      cone,
      finishEntrance,
    });

    // 12. MOUSE INTERACTION
    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();

      mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerLeave = () => {
      mouseX = 0;
      mouseY = 0;
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    // 13. THREE.JS ANIMATION
    const clock = new THREE.Clock();

    const sphereBaseY = sphere.position.y;
    const torusBaseY = torus.position.y;
    const coneBaseY = cone.position.y;

    let animationId;

    function animate() {
      animationId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Camera parallax
      camera.position.y +=
        (0.5 + mouseY * 0.3 - camera.position.y) * 0.025;

      // Group mouse interaction
      group.rotation.y +=
        (mouseX * 0.12 - group.rotation.y) * 0.025;

      group.rotation.x +=
        (mouseY * 0.08 - group.rotation.x) * 0.025;

      // Only run floating animations after GSAP entrance
      if (!entranceActive) {
        sphere.position.y =
          sphereBaseY + Math.sin(elapsedTime * 1.2) * 0.15;

        torus.position.y =
          torusBaseY + Math.sin(elapsedTime * 1.5 + 1) * 0.2;
        torus.rotation.x += 0.002;
        torus.rotation.z += 0.004;

        cone.position.y =
          coneBaseY + Math.sin(elapsedTime * 1.1 + 2) * 0.18;
        cone.rotation.x = Math.sin(elapsedTime * 0.8) * 0.12;
        cone.rotation.z += 0.002;
      }

      particles.rotation.y = elapsedTime * 0.015;

      // ==================================
      // SMOOTH 3D SCROLL MOVEMENT
      // ==================================

      const progress = scrollProgressRef?.current ?? 0;

      // Smooth camera zoom
      const targetCameraZ = 8 - progress * 2.2;

      camera.position.z +=
        (targetCameraZ - camera.position.z) * 0.04;

      // Camera horizontal movement
      const targetCameraX = mouseX * 0.45 + progress * 0.8;

      camera.position.x +=
        (targetCameraX - camera.position.x) * 0.04;

      camera.lookAt(0, 0, 0);

      // 3D group movement
      group.position.y = progress * 0.5;

      // Sphere rotation
      sphere.rotation.x = progress * 0.5;
      sphere.rotation.y += 0.003 + progress * 0.002;

      // Torus rotation
      torus.rotation.y = progress * Math.PI * 2;
      torus.rotation.x = progress * Math.PI;

      // Cone rotation
      cone.rotation.y = progress * Math.PI * 2;

      renderer.render(scene, camera);
    }

    animate();

    // 14. RESPONSIVE RESIZE
    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // 15. CLEANUP
    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);

      sphereGeometry.dispose();
      sphereMaterial.dispose();

      torusGeometry.dispose();
      torusMaterial.dispose();

      coneGeometry.dispose();
      coneMaterial.dispose();

      floorGeometry.dispose();
      floorMaterial.dispose();

      particleGeometry.dispose();
      particleMaterial.dispose();

      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onSceneReady, scrollProgressRef]);

  return <section className="three-container" ref={mountRef} />;
}

export default ThreeScene;
