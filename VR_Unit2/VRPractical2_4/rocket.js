class Rocket{
    constructor(x,y,z){
        this.obj = document.createElement("a-entity");

        this.x = x; 
        this.y = y; 
        this.z = z; 
        this.dy = 0.2; 
        
        let shaft = document.createElement("a-cylinder");
        shaft.setAttribute("height", "2");
        shaft.setAttribute("radius", "0.5"); 
        shaft.setAttribute("color", "gray");
        shaft.setAttribute("position", "0 -1.5 -2");
        this.obj.append(shaft); 

        let cone = document.createElement("a-cone"); 
        cone.setAttribute("radius-top", "0");
        cone.setAttribute("radius-bottom", "0.5");
        cone.setAttribute("height", "1");
        cone.setAttribute("color", "red");
        cone.setAttribute("position", "0 0 -2");
        this.obj.append(cone);

        let cone2 = document.createElement("a-cone"); 
        cone2.setAttribute("radius-top", "0");
        cone2.setAttribute("radius-bottom", "0.25");
        cone2.setAttribute("color", "orange");
        cone2.setAttribute("rotation", "-180 0 0"); 
        cone2.setAttribute("position", "0 -3.5 -2");
        cone2.setAttribute("height", "2");
        this.obj.append(cone2);

        this.obj.setAttribute("position", {x:x,y:y,z:z});
        scene.append(this.obj);
    }

        launch(){
            this.y += this.dy; 
            this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z}); 

            

            
        }
    }
     