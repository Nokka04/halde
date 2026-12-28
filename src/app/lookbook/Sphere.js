"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import styles from "./lookbook.module.css";

const NOMBRE = 60;
const RAYON = 5;
const LARGEUR = 1;
const HAUTEUR = 0.6;

// Masque carré aux coins arrondis, appliqué à chaque photo
function creerMasque() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(0, 0, 256, 256, 10);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

export default function Sphere() {
  const ref = useRef(null);

  useEffect(() => {
    const zone = ref.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
    camera.position.z = 10;

    const rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    zone.append(rendu.domElement);

    const controles = new OrbitControls(camera, rendu.domElement);
    Object.assign(controles, {
      enableDamping: true,
      dampingFactor: 0.05,
      rotateSpeed: 1.2,
      minDistance: 6,
      maxDistance: 10,
      enablePan: false,
    });

    const sphere = new THREE.Group();
    sphere.position.y = -0.3;
    scene.add(sphere);

    const masque = creerMasque();
    const chargeur = new THREE.TextureLoader();
    const textures = new Map();
    let quitte = false;

    const charger = (numero) => {
      if (!textures.has(numero)) {
        const promesse = chargeur.loadAsync(`/lookbook/photo_${numero}.jpg`).then((texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          if (quitte) texture.dispose();
          return texture;
        });
        textures.set(numero, promesse);
      }
      return textures.get(numero);
    };

    for (let i = 0; i < NOMBRE; i++) {
      const inclinaison = Math.acos(-1 + (2 * i) / NOMBRE);
      const rotation = Math.sqrt(NOMBRE * Math.PI) * inclinaison;

      charger(THREE.MathUtils.randInt(1, 30))
        .then((texture) => {
          if (quitte) return;
          const { width, height } = texture.image;
          const echelle = Math.min(LARGEUR / width, HAUTEUR / height);
          const photo = new THREE.Mesh(
            new THREE.PlaneGeometry(width * echelle, height * echelle),
            new THREE.MeshBasicMaterial({
              map: texture,
              alphaMap: masque,
              transparent: true,
              side: THREE.DoubleSide,
            })
          );
          photo.position.set(
            RAYON * Math.cos(rotation) * Math.sin(inclinaison),
            RAYON * Math.sin(rotation) * Math.sin(inclinaison),
            RAYON * Math.cos(inclinaison)
          );
          photo.lookAt(0, 0, 0);
          photo.rotateY(Math.PI);
          sphere.add(photo);
        })
        .catch(() => {});
    }

    const ajuster = () => {
      camera.aspect = zone.clientWidth / zone.clientHeight;
      camera.updateProjectionMatrix();
      rendu.setSize(zone.clientWidth, zone.clientHeight);
    };
    ajuster();
    window.addEventListener("resize", ajuster);

    // La boucle s'arrête d'elle-même quand l'onglet est masqué.
    rendu.setAnimationLoop(() => {
      controles.update();
      rendu.render(scene, camera);
    });

    return () => {
      quitte = true;
      window.removeEventListener("resize", ajuster);
      rendu.setAnimationLoop(null);
      controles.dispose();
      sphere.children.forEach((photo) => {
        photo.geometry.dispose();
        photo.material.dispose();
      });
      textures.forEach((promesse) => promesse.then((texture) => texture.dispose()).catch(() => {}));
      masque.dispose();
      rendu.dispose();
      rendu.domElement.remove();
    };
  }, []);

  return <div ref={ref} className={styles.sphere} />;
}
