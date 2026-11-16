import './style.css';
import * as THREE from 'three'; 

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );


const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

// Edge Geometry

const edge = new THREE.EdgesGeometry(geometry);
const line = new THREE.LineSegments(edge, new THREE.LineBasicMaterial({color: 0xFf0000}))

cube.add(line);


camera.position.z = 5;
camera.position.x = 5;
camera.position.y = 5;
camera.lookAt(new THREE.Vector3(0,0,0));


function animate( time ) {
    cube.rotation.x = time / 2000;
    cube.rotation.y = time / 1000;

  renderer.render( scene, camera );
}

renderer.setAnimationLoop( animate );