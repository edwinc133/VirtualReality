let scene;
let mechTemplate;
let army = []
let rnd = (1, u) = Math.floor(Math.random()*(u-1) + 1); 

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  
  mechTemplate = document.getElementById("mech-1");

  let mech1 = new Mech(-10, 14, 10);
 
  loop();
})
function loop(){


  window.requestAnimationFrame( loop );
}
