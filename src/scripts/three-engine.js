// Expose only the rendering primitives used by the architecture scene. Vite
// can tree-shake the remainder of Three.js out of the lazy-loaded chunk.
export {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture,
  DirectionalLight, EdgesGeometry, ExtrudeGeometry, Group, HemisphereLight,
  Line, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, MeshStandardMaterial, OrthographicCamera, PointLight,
  Raycaster, Scene, Shape, SphereGeometry, Sprite, SpriteMaterial, Vector2,
  Vector3, WebGLRenderer,
} from 'three';
