import { createRenderer } from './renderer.js';
import { createScene } from './scene.js';
import { Camera } from './camera.js';
import { createSpecialEffects } from './specialEffects.js';
import * as Loader from './loader.js';
import { startGame } from './game.js';

const parameters = new URLSearchParams(window.location.search);
const headless = parameters.has('headless'); //for testing purposes

if(!headless){
    const renderer = createRenderer();
    const scene = createScene();
    const camera = new Camera();

    await Loader.loadCity(scene);
    await Loader.loadRoad(scene);

    const fx = createSpecialEffects(renderer, scene, camera.main);

    startGame({ renderer, scene, camera, fx, headless});
} else {
    startGame({ renderer: null, scene: null, camera: null, fx: null, headless});
}

