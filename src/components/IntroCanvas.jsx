import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const IntroCanvas = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const modelRef = useRef(null);
  const isMouseOverRef = useRef(false);

  useEffect(() => {
    // Scene
    const scene = new THREE.Scene();

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true, // transparent background
      antialias: true,
    });
    renderer.setSize(400, 400); // fixed size canvas
    renderer.setPixelRatio(window.devicePixelRatio);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1, 3);

    // Controls (optional)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    // Mouse move event handler
    const handleMouseMove = (event) => {
      const rect = canvasRef.current.getBoundingClientRect();
      targetMouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    // Mouse enter event handler
    const handleMouseEnter = () => {
      isMouseOverRef.current = true;
    };

    // Mouse leave event handler
    const handleMouseLeave = () => {
      isMouseOverRef.current = false;
      // Reset to center when mouse leaves
      targetMouseRef.current.x = 0;
      targetMouseRef.current.y = 0;
    };

    // Add event listeners to the canvas
    const canvas = canvasRef.current;
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseenter', handleMouseEnter);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Load GLB model
    const loader = new GLTFLoader();
    loader.load("/models/bike.glb", (gltf) => {
      const model = gltf.scene;
      model.scale.set(1, 1, 1);
      model.position.set(0, -1, 0);
      scene.add(model);
      modelRef.current = model;

      // Animate
      const animate = () => {
        requestAnimationFrame(animate);
        
        // Smooth interpolation for mouse movement
        const easing = 0.05; // Adjust this value for smoother/faster movement
        mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * easing;
        mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * easing;
        
        // Apply smooth mouse-based rotation to the model
        if (modelRef.current) {
          // Smooth rotation based on mouse X position with easing
          const targetRotationY = mouseRef.current.x * 0.5;
          modelRef.current.rotation.y += (targetRotationY - modelRef.current.rotation.y) * 0.1;
          
          // Smooth tilt based on mouse Y position with easing
          const targetRotationX = mouseRef.current.y * 0.2;
          modelRef.current.rotation.x += (targetRotationX - modelRef.current.rotation.x) * 0.1;
        }
        
        controls.update();
        renderer.render(scene, camera);
      };
      animate();
    });

    // Cleanup on unmount
    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseenter', handleMouseEnter);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} />;
};

export default IntroCanvas;
