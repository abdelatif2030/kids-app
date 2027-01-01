// Free everything a level made before the next one is built: shapes, materials, their pictures and shadow maps.
// Safe for shared materials too: three.js uploads them again the next time they are drawn.
export function disposeScene(scene) {
  scene.traverse((o) => {
    o.geometry?.dispose();
    o.shadow?.dispose();
    for (const m of [].concat(o.material || [])) {
      for (const v of Object.values(m)) if (v?.isTexture) v.dispose();
      for (const u of Object.values(m.uniforms || {})) if (u?.value?.isTexture) u.value.dispose();
      m.dispose();
    }
  });
  if (scene.background?.isTexture) scene.background.dispose();
  if (scene.environment?.isTexture) scene.environment.dispose();
}
