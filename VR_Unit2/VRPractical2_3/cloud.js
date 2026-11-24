class Cloud{
    constructor(x,y,z){
        
        this.obj = document.createElement("a-entity");
        
        let clouds = document.createElement("a-sphere");
      document.createElement("a-sphere");
      clouds.setAttribute("color", "gray");
      clouds.setAttribute("position", "0 10 0");
      clouds.setAttribute("radius", "1");
      this.obj.append(clouds);

      let clouds1 = document.createElement("a-sphere");
      document.createElement("a-sphere");
      clouds1.setAttribute("color", "gray");
      clouds1.setAttribute("position", "1.5 10 0");
      clouds1.setAttribute("radius", "1");
      this.obj.append(clouds1);

      let clouds2 = document.createElement("a-sphere");
      document.createElement("a-sphere");
      clouds2.setAttribute("color", "gray");
      clouds2.setAttribute("position", "2.5 10 0");
      clouds2.setAttribute("radius", "1");
      this.obj.append(clouds2);

      this.obj.setAttribute("position",{x:x, y:y, z:z});
      scene.append( this.obj );
    }
}