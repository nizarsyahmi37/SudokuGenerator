/**
 * The parts of Three.js the backdrop scenes use, listed by name. Loading the whole library through one namespace keeps every
 * class in the bundle; naming them lets the bundler drop the rest, which makes the 3D chunk much smaller.
 */
export {
    AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, CircleGeometry, Color, ConeGeometry,
    CylinderGeometry, DirectionalLight, DoubleSide, EdgesGeometry, FogExp2, FrontSide, GridHelper, Group, IcosahedronGeometry,
    InstancedMesh, Line, LineBasicMaterial, LineLoop, LineSegments, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D,
    OctahedronGeometry, PerspectiveCamera, PlaneGeometry, Points, PointsMaterial, RingGeometry, Scene, Shape, ShapeGeometry,
    SphereGeometry, Sprite, SpriteMaterial, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
