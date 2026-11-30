import * as THREE from "three";

export function createDeskSign(label: { title: string; sub: string }, y: number, z: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 300;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const geometry = new THREE.PlaneGeometry(1.7, 0.5);
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "papan-nama";
  mesh.position.set(3.4, y, z);

  const draw = (family: string) => {
    const g = canvas.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.fillStyle = "#35eafe";
    g.fillRect(36, 36, 960, 240);
    g.fillStyle = "#0b0f3a";
    g.fillRect(12, 12, 960, 240);
    g.fillStyle = "#fff";
    g.font = `900 112px ${family}`;
    g.fillText(label.title.split("").join("\u200a"), 64, 150, 850);
    g.fillStyle = "#35eafe";
    g.font = `800 58px ${family}`;
    g.fillText(label.sub.split("").join("\u200a"), 66, 222, 850);
    texture.needsUpdate = true;
  };
  draw("monospace");

  const corner = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  return {
    mesh,
    draw,
    frame(camera: THREE.PerspectiveCamera, compact: boolean, visible: boolean) {
      if (!visible) {
        mesh.visible = false;
        return;
      }
      if (compact) {
        camera.getViewSize(camera.position.z - z, viewSize);
        mesh.position.x = camera.position.x - THREE.MathUtils.clamp(viewSize.x / 2 - 0.97, 0, 1.23);
      } else mesh.position.x = 3.4;
      mesh.position.y = compact ? 3.58 : y;
      const { x, y: topY } = mesh.position;
      corner.set(x - 0.85, topY + 0.25, z).project(camera);
      const fitsTop = corner.x > -0.97 && corner.y < 0.96;
      corner.set(x + 0.85, topY - 0.25, z).project(camera);
      mesh.visible = fitsTop && corner.x < 0.97 && corner.y > -0.97;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
  };
}
