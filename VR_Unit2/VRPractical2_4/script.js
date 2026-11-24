let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, rocket, rockets=[];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 

   for(let i = 0; i <= 100; i++){
    rocket = new Rocket(rnd(-50,50), 0 , rnd(-50,50));
    rockets.push(rocket);
  }



  loop();
})

function loop(){

  for(let rocket of rockets){
    rocket.launch();
  }

  window.requestAnimationFrame( loop );
}
