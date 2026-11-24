class House{ 
    constructor(x,y,z){

    this.obj = document.createElement("a-entity");

  let base = document.createElement("a-box");
  base.setAttribute("color", "yellow");
  base.setAttribute("position", "0 1 0");
  base.setAttribute("height", "1")
  base.setAttribute("scale", "1.5 1.5 1.5");
  this.obj.append( base ); 

  let roof = document.createElement("a-cylinder");
  roof.setAttribute("segments-radial", "36");
  roof.setAttribute("position", "0 2 0");



  this.obj.setAttribute("position",{x:x, y:y, z:z});
  scene.append( this.obj );



}
}