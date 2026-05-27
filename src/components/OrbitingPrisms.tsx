import { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface InstanceData {
  r: number;
  speed: number;
  rotationSpeedX: number;
  rotationSpeedY: number;
  yAmp: number;
  yOffset: number;
  angle: number;
  geometryType: number; // 0 = box, 1 = octahedron, 2 = tetrahedron
}

export default function OrbitingPrisms() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.15);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x111111, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00ee5a, 2, 20);
    pointLight1.position.set(3, 3, 3);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x00ccff, 1.5, 20);
    pointLight2.position.set(-3, -2, 4);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xffffff, 1, 30);
    pointLight3.position.set(0, 0, 0);
    scene.add(pointLight3);

    // Geometries
    const boxGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);
    const octaGeo = new THREE.OctahedronGeometry(0.32, 0);
    const tetraGeo = new THREE.TetrahedronGeometry(0.4, 1);

    // Material
    const material = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.7,
      roughness: 0.25,
      envMapIntensity: 1.5,
    });

    // Create instanced meshes for each geometry type
    const countPerType = 33;
    const boxMesh = new THREE.InstancedMesh(boxGeo, material, countPerType);
    const octaMesh = new THREE.InstancedMesh(octaGeo, material, countPerType);
    const tetraMesh = new THREE.InstancedMesh(tetraGeo, material, countPerType + 1); // 100 total

    scene.add(boxMesh, octaMesh, tetraMesh);

    // Instance data
    const instancesData: InstanceData[] = [];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < 100; i++) {
      const geoType = i % 3;
      const d: InstanceData = {
        r: THREE.MathUtils.randFloat(1.8, 5.0),
        speed: THREE.MathUtils.randFloat(0.003, 0.015),
        rotationSpeedX: THREE.MathUtils.randFloat(-0.015, 0.015),
        rotationSpeedY: THREE.MathUtils.randFloat(-0.015, 0.015),
        yAmp: THREE.MathUtils.randFloat(0.3, 1.2),
        yOffset: THREE.MathUtils.randFloat(-0.5, 0.5),
        angle: (i / 100) * Math.PI * 2,
        geometryType: geoType,
      };
      instancesData.push(d);

      // Set initial position
      dummy.position.set(
        Math.cos(d.angle) * d.r,
        Math.sin(d.angle * 2) * d.yAmp + d.yOffset,
        Math.sin(d.angle) * d.r
      );
      dummy.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        0
      );
      dummy.updateMatrix();

      if (geoType === 0) boxMesh.setMatrixAt(i, dummy.matrix);
      else if (geoType === 1) octaMesh.setMatrixAt(i, dummy.matrix);
      else tetraMesh.setMatrixAt(i % (countPerType + 1), dummy.matrix);
    }

    boxMesh.instanceMatrix.needsUpdate = true;
    octaMesh.instanceMatrix.needsUpdate = true;
    tetraMesh.instanceMatrix.needsUpdate = true;

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let time = 0;
    const animate = () => {
      time += 0.005;
      frameRef.current = requestAnimationFrame(animate);

      // Camera parallax from mouse
      const targetX = mouseRef.current.x * 0.8;
      const targetY = -mouseRef.current.y * 0.5;
      camera.position.x += (targetX - camera.position.x) * 0.03;
      camera.position.y += (targetY - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      // Update instances
      let boxIdx = 0;
      let octaIdx = 0;
      let tetraIdx = 0;

      for (let i = 0; i < 100; i++) {
        const d = instancesData[i];
        d.angle += d.speed;

        const x = Math.cos(d.angle) * d.r;
        const z = Math.sin(d.angle) * d.r;
        const y = Math.sin(d.angle * 2 + time) * d.yAmp + d.yOffset;

        dummy.position.set(x, y, z);

        // Get current matrix to accumulate rotation
        const currentMatrix = new THREE.Matrix4();
        if (d.geometryType === 0) boxMesh.getMatrixAt(boxIdx, currentMatrix);
        else if (d.geometryType === 1) octaMesh.getMatrixAt(octaIdx, currentMatrix);
        else tetraMesh.getMatrixAt(tetraIdx, currentMatrix);

        const currentPos = new THREE.Vector3();
        const currentRot = new THREE.Quaternion();
        const currentScale = new THREE.Vector3();
        currentMatrix.decompose(currentPos, currentRot, currentScale);

        const euler = new THREE.Euler().setFromQuaternion(currentRot);
        euler.x += d.rotationSpeedX;
        euler.y += d.rotationSpeedY;
        dummy.rotation.copy(euler);
        dummy.updateMatrix();

        if (d.geometryType === 0) {
          boxMesh.setMatrixAt(boxIdx++, dummy.matrix);
        } else if (d.geometryType === 1) {
          octaMesh.setMatrixAt(octaIdx++, dummy.matrix);
        } else {
          tetraMesh.setMatrixAt(tetraIdx++, dummy.matrix);
        }
      }

      boxMesh.instanceMatrix.needsUpdate = true;
      octaMesh.instanceMatrix.needsUpdate = true;
      tetraMesh.instanceMatrix.needsUpdate = true;

      // Rotate point lights
      pointLight1.position.x = Math.sin(time * 0.5) * 4;
      pointLight1.position.z = Math.cos(time * 0.5) * 4;
      pointLight2.position.x = Math.sin(time * 0.3 + 2) * 3;
      pointLight2.position.y = Math.cos(time * 0.4) * 2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      boxGeo.dispose();
      octaGeo.dispose();
      tetraGeo.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
