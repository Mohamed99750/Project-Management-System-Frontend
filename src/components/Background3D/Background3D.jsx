/* eslint-disable no-unused-vars */
import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const Background3D = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 40;

        const renderer = new THREE.WebGLRenderer();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);

        if (mountRef.current) {
            mountRef.current.appendChild(renderer.domElement);
        }

        const lines = new THREE.Group();
        scene.add(lines);

        const spreadDistance = 80;
        for (let i = 0; i < 50; i++) {
            const material = new THREE.LineBasicMaterial({ color: 0x06b6d4, opacity: 0.6, transparent: true });
            const geometry = new THREE.BufferGeometry();
            const points = [];
            for (let j = 0; j < 6; j++) {
                points.push(new THREE.Vector3(
                    (Math.random() - 0.5) * spreadDistance,
                    (Math.random() - 0.5) * spreadDistance,
                    (Math.random() - 0.5) * spreadDistance
                ));
            }
            geometry.setFromPoints(points);
            const line = new THREE.Line(geometry, material);
            lines.add(line);
        }

        const animate = () => {
            requestAnimationFrame(animate);
            lines.rotation.y += 0.0002;
            lines.rotation.x += 0.0001;
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            renderer.setSize(window.innerWidth, window.innerHeight);
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);

    
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }

    
            scene.clear();
            renderer.dispose();
        };
    }, []);

    return <div ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}></div>;
};

export default Background3D;
