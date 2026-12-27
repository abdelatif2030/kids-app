// Frees the GPU memory of a removed three.js object tree (geometry, materials and their textures). Three uploads them
// again if something shared is drawn later, so calling this on a cached one is safe. userData.keep opts out.
export function freeTree(root, { materials = true } = {}) {
  if (!root || !root.traverse) return;
  root.traverse((o) => {
    if (o.userData?.keep) return;
    o.geometry?.dispose?.();
    if (o.isInstancedMesh) o.dispose();
    if (!materials) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!m) continue;
      for (const v of Object.values(m)) if (v && v.isTexture && !v.isRenderTargetTexture) v.dispose();
      m.dispose();
    }
  });
}
