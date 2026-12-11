import { useThree } from "@react-three/fiber";
import React, { useEffect, useMemo, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import * as THREE from "three";
import { GLTF, GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";

// Loaders for the downloaded CC0 assets in public/models and public/hdri
// (Poly Haven). Each load holds the render with delayRender, then redraws the
// canvas once the asset is in, the same way svgTexture.ts does.

type V3 = [number, number, number];

const gltfCache = new Map<string, Promise<GLTF>>();
const loadGltf = (id: string) => {
  let p = gltfCache.get(id);
  if (!p) {
    p = new GLTFLoader().loadAsync(staticFile(`models/${id}/${id}.gltf`));
    gltfCache.set(id, p);
  }
  return p;
};

const hdrCache = new Map<string, Promise<THREE.DataTexture>>();
const loadHdr = (file: string) => {
  let p = hdrCache.get(file);
  if (!p) {
    p = new HDRLoader().loadAsync(staticFile(`hdri/${file}`)).then((t) => {
      t.mapping = THREE.EquirectangularReflectionMapping;
      return t;
    });
    hdrCache.set(file, p);
  }
  return p;
};

// Wait for an async asset, then redraw and release the render.
const useAsset = <T,>(label: string, load: () => Promise<T>) => {
  const advance = useThree((s) => s.advance);
  const [value, setValue] = useState<T | null>(null);
  const [handle] = useState(() => delayRender(label));
  useEffect(() => {
    let alive = true;
    load()
      .then((v) => alive && setValue(v))
      .catch((e) => cancelRender(e));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [label]);
  useEffect(() => {
    if (value === null) return;
    advance(performance.now());
    continueRender(handle);
  }, [value, advance, handle]);
  return value;
};

export type PropId =
  | "wooden_barrels_01"
  | "wooden_crate_01"
  | "wooden_crate_02"
  | "wooden_bucket_01"
  | "wicker_basket_01"
  | "wooden_lantern_01"
  | "planter_box_01"
  | "potted_plant_02"
  | "wooden_stool_02"
  | "rock_moss_set_01";

// A downloaded model placed in the set. Models are in meters; the scene is
// about 1.4 units per meter (characters are 2.4 units tall).
export const Prop: React.FC<{
  id: PropId;
  position: V3;
  rotationY?: number;
  scale?: number;
  shadows?: boolean;
  only?: string; // keep just the node with this name (e.g. one rock of a set)
}> = ({ id, position, rotationY = 0, scale = 1.4, shadows = true, only }) => {
  const gltf = useAsset(`model ${id}`, () => loadGltf(id));
  const object = useMemo(() => {
    if (!gltf) return null;
    const src = only ? gltf.scene.getObjectByName(only) : gltf.scene;
    if (!src) return null;
    const clone = src.clone(true);
    if (only) clone.position.set(0, 0, 0);
    clone.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = shadows;
        m.receiveShadow = true;
      }
    });
    return clone;
  }, [gltf, only, shadows]);
  if (!object) return null;
  return <primitive object={object} position={position} rotation={[0, rotationY, 0]} scale={scale} />;
};

// Image-based light from a real dusk sky photo: gives the downloaded models
// believable reflections. The painted sky stays as the visible background.
export const HdrEnvironment: React.FC<{ file: string; intensity?: number; rotationY?: number }> = ({
  file,
  intensity = 0.6,
  rotationY = 0,
}) => {
  const tex = useAsset(`hdri ${file}`, () => loadHdr(file));
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    if (!tex) return;
    scene.environment = tex;
    scene.environmentIntensity = intensity;
    scene.environmentRotation.set(0, rotationY, 0);
    return () => {
      scene.environment = null;
    };
  }, [tex, scene, intensity, rotationY]);
  return null;
};
