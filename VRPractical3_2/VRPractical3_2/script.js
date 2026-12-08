let scene;
let snowman;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  snowman = new Snowman(0, 0, -7);

   
  loop();
})
function loop(){
  snowman.spin();




    
  window.requestAnimationFrame(loop);
}