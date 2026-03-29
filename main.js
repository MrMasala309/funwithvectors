// making canvas
const Canvas = document.getElementById("plane")
const ctx =  Canvas.getContext("2d")
//slider scale
const value = document.querySelector("#value");
let input = document.querySelector("#scale");
input.value = 100
var dropdown = document.getElementById("typevec")
let type_v = "coordinate"
let polar_div = document.getElementById("polar")
let component_div = document.getElementById("component")
let coordinate_div = document.getElementById("coordinate")
let x = document.getElementById("x")
let y = document.getElementById("y")
let i = document.getElementById("i")
let j = document.getElementById("j")
let r = document.getElementById("r")
let theta = document.getElementById("theta")
let num_vectors =  document.getElementById("vectors")
let Vectors = new Map()
let calculate = document.getElementById("Calculate")
let export_plane = document.getElementById("Export")
let operation = document.getElementById("operation")
let add = document.getElementById("add")
let polar_form = document.getElementById("polar form")
let component_form  = document.getElementById("component form")
let dot_product = document.getElementById("dot product")
let project= document.getElementById("project")
let Angle = document.getElementById("Angle")
let remove = document.getElementById("delete")
let Resultant_force = document.getElementById("Resultant force")
let relative_velocity = document.getElementById("Relative velocity")
let True_velocity = document.getElementById("True velocity")
let ticked = document.querySelectorAll("input[type='checkbox']:checked");
let import_plane = document.getElementById("importFile")
let list_vectors = new Array()
let output = document.getElementById("output")
output.style.display = "none"
let awnser = document.getElementById("Awnser")
add.style.display = "none"
remove.style.display = "none"
True_velocity.style.display = "none"
component_form.style.display = "none"
polar_form.style.display = "none"
dot_product.style.display = "none"
project.style.display = "none"
Angle.style.display = "none"
Resultant_force.style.display = "none"
relative_velocity.style.display = "none"
calculate.style.display = "none"
export_plane.style.display = "none"

operation.style.display = "none"
const head_length = 15
var is_Dragging = null




//functions and classes
class Vector{
    constructor({type_v,scale}){
        this.type_v = type_v 
        this.scale = scale
        switch(this.type_v){
            case "coordinate":
                this.x = Number(x.value)
                this.y = Number(y.value)
                break;
            case "component":
                if (i.value == ""){
                    this.x = 1
                }else{
                    this.x = Number(i.value)
                }
                if (j.value == ""){
                    this.y = 1
                }else{
                    this.y = Number(j.value)
                }
                
                
                break;
            case "polar":
                this.x = Number(r.value) * Math.cos(Number(theta.value)*(Math.PI/180))
                this.y = Number(r.value) * Math.sin(Number(theta.value)*(Math.PI/180))   
                break;
        }

    }

    plot(startposx,startposy){

        var increment_amount_x = Canvas.width/40
        var increment_amount_y = Canvas.height/40
        var increment_amount = this.scale/20
        var interval_x = this.x/increment_amount
        var interval_y = this.y/increment_amount
        this.startposx = startposx
        this.startposy = startposy
        this.final_x = this.startposx + (interval_x * increment_amount_x)
        this.final_y = this.startposy - (interval_y * increment_amount_y)
        ctx.beginPath()
        ctx.lineWidth = 3
        ctx.strokeStyle = "red"
        ctx.fillStyle = "red"
        ctx.moveTo(this.startposx,this.startposy)
        ctx.lineTo(this.final_x,this.final_y)

        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(this.final_x,this.final_y)
        var angle = Math.atan2(this.final_y-startposy,this.final_x-startposx)
        ctx.lineTo(this.final_x-head_length*Math.cos(angle - Math.PI/6),this.final_y- head_length * Math.sin(angle-Math.PI/6));
        ctx.lineTo(this.final_x-head_length*Math.cos(angle + Math.PI/6),this.final_y- head_length * Math.sin(angle + Math.PI/6));
        ctx.closePath()
        ctx.fill()
    }

    magnitude(){
        return Math.sqrt(Math.pow(this.x,2) + Math.pow(this.y,2)).toFixed(2)
    }
}
function Draw_Canvas(){
    
    ctx.beginPath()
    center = {x: Canvas.width/2, y: Canvas.height/2}
    //draw axis
    ctx.strokeStyle = "black"
    ctx.lineWidth = 5
    ctx.moveTo(0,center.y)
    ctx.lineTo(Canvas.width,center.y)
    ctx.moveTo(center.x,0)
    ctx.lineTo(center.x,Canvas.height)
    ctx.stroke()
    increment_amount_x = Canvas.width/40
    increment_amount_y = Canvas.height/40
    ctx.lineWidth = 1
    for(let increment = 0; increment<= 40; increment++){
        //draw y line
        ctx.moveTo(0,(increment * increment_amount_y))
        ctx.lineTo(Canvas.width,(increment * increment_amount_y))
        //draw x line
        ctx.moveTo((increment*increment_amount_x),0)
        ctx.lineTo((increment*increment_amount_x),Canvas.height)
    }
    ctx.stroke()
    //replot vectors
    replot(center.x,center.y, parseInt(input.value))
}






//updates
window.addEventListener("load",()=>{Canvas.height = screen.width/3;
    Canvas.width = screen.width/3;Draw_Canvas();Change();})
window.addEventListener("resize",Draw_Canvas)
value.textContent = input.value;

//drgging vectors
Canvas.addEventListener("mousedown", function(event){
    let rect = Canvas.getBoundingClientRect()
    let MouseX = event.clientX - rect.left
    let MouseY = event.clientY - rect.top
    if (Vectors.size != 0){
        Vectors.forEach((vector) => {
            let distance = Math.sqrt((MouseX-vector.final_x) ** 2 + (MouseY-vector.final_y) ** 2)
            if (distance < 20){
                is_Dragging = [vector,vector.final_x - vector.startposx,vector.final_y-vector.startposy]
            }
        })

    }

})



Canvas.addEventListener("mousemove", function(event) {
    if (is_Dragging !== null) {
        let rect = canvas.getBoundingClientRect();
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;

        is_Dragging[0].startposy = mouseY- is_Dragging[2] 
        is_Dragging[0].startposx = mouseX - is_Dragging[1]
        ctx.clearRect(0, 0, Canvas.width, Canvas.height);
        Draw_Canvas();
    }}
)


Canvas.addEventListener("mouseup", function() {
    is_Dragging = null;
});

//scale
input.addEventListener("input", (event) => {
  value.textContent = event.target.value;
  ctx.clearRect(0, 0, Canvas.width, Canvas.height);
  Draw_Canvas()
});

//input style
function Change(){
    
    switch(dropdown.value){
        case "polar":
            type_v = dropdown.value
            polar_div.style.display = "block"
            coordinate_div.style.display = "none"
            component_div.style.display = "none"
            break;
        case "coordinate":
            type_v = dropdown.value
            coordinate_div.style.display = "block"
            polar_div.style.display = "none"
            component_div.style.display = "none"
            break;
        case "component":
            type_v = dropdown.value
            component_div.style.display = "block"
            coordinate_div.style.display = "none"
            polar_div.style.display = "none"
            break;
    }
    }

//plotting a vector
function Plot(){
    center = {x: Canvas.width/2, y: Canvas.height/2}
    if (Vectors.size == 0 ) var name = "v0"
    else var name  = "v" + (Number((([...Vectors.keys()].at(-1)).split("v")[1])) + 1)
    Vectors.set(name,new Vector({ type_v: dropdown.value, scale: parseInt(input.value) }))
    if (Vectors.size==1){
        calculate.style.display = "block"
        operation.style.display = "block"
        output.style.display = "block"
        export_plane.style.display = "block"
    }
    Vectors.get(name).plot(center.x,center.y)
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = name;
    checkbox.checked = false;

    let label = document.createElement("label");
    label.htmlFor = name;
    switch(dropdown.value){
        case "coordinate":
                label.textContent = name + ": (" + x.value +"," + y.value+ ")";
                break;
            case "component":
                label.textContent = name + ":" + i.value +"î +" + j.value+"ĵ";
                break;
            case "polar":
                label.textContent = name + ": [" + r.value +" , " + theta.value+"°]";
                break;
    }
    
    document.getElementById("inputs").appendChild(checkbox);
    document.getElementById("inputs").appendChild(label);
}


//Calculate
function Calculate(){
    var x_ = 0
    var y_  = 0
    switch (operation.value){
        case "add":
            

            list_vectors.forEach((vector) => {
                v = Vectors.get(vector)
                x_ += v.x
                y_ += v.y
            })    
            x.value = x_
            y.value = y_
            current_dropdown_value  = dropdown.value
            dropdown.value = "coordinate"
            Plot()
            dropdown.value = current_dropdown_value
            x.value = null
            y.value = null
            break;
        case "Relative velocity":
            let normal_vector = Vectors.get(list_vectors[0])
            let relative_vector = Vectors.get(list_vectors[1])

            x_ = normal_vector.x - relative_vector.x
            y_ = normal_vector.y - relative_vector.y
            x.value = x_
            y.value = y_
            current_dropdown_value  = dropdown.value
            dropdown.value = "coordinate"
            Plot()
            var magnitude = Vectors.get("v"+(Vectors.size-1)).magnitude()
            dropdown.value = current_dropdown_value
            x.value = null
            y.value = null
            awnser.textContent = list_vectors[0] + " relative to " + list_vectors[1] + " is " 
    + magnitude
    + " at a true bearing of " 
    + (90-(Math.atan2(y_, x_) * 180 / Math.PI)).toFixed(2) + "°";
            break;
        case "True velocity":
            console.log(true)
            let rel_vector = Vectors.get(list_vectors[0])
            let other_vector = Vectors.get(list_vectors[1])
            x_ = rel_vector.x + other_vector.x
            y_ = rel_vector.y + other_vector.y
            console.log(x_)
            console.log(y_)
            current_dropdown_value  = dropdown.value
            x.value = x_.toFixed(2)
            y.value = y_.toFixed(2)
            dropdown.value = "coordinate"
            Plot()
            console.log(Vectors)
            console.log(Vectors.size)
            var magnitude = Vectors.get("v"+(Vectors.size-1)).magnitude()
            dropdown.value = current_dropdown_value
            x.value = null
            y.value = null
            awnser.textContent = "The true velocity of A is " + magnitude + " at " + (90-(Math.atan2(y_, x_) * 180 / Math.PI)).toFixed(2) + "°"
            console.log(awnser.textContent)
            break;
        case "delete":
            var name = list_vectors[0]
            Vectors.delete(list_vectors[0])
             // Remove from UI
            document.getElementById(name).remove()
            document.querySelector(`label[for='${name}']`).remove()
            list_vectors.pop()
            num_vectors.textContent = list_vectors.join(",")
            console.log(num_vectors.textContent)

            if (Vectors.size == 0) {
            calculate.style.display = "none";
            operation.style.display = "none";
            output.style.display = "none";
            export_plane.style.display = "none";
            }
            
    
            // Redraw
            ctx.clearRect(0, 0, Canvas.width, Canvas.height);
            Draw_Canvas()
            break;

        case "polar form":
            var vec_p = Vectors.get(list_vectors[0])
            var mag_p = vec_p.magnitude()
            var angle_p = Math.atan2(vec_p.y,vec_p.x) * 180/Math.PI
            awnser.textContent = "[" + mag_p + "," + angle_p.toFixed(2) + "°]"
            break;
        case "component form":
            var vec_c = Vectors.get(list_vectors[0])
            awnser.textContent = vec_c.x + "î + " + vec_c.y + "ĵ"
            break;
        case "dot product":
            var vector_1 = Vectors.get(list_vectors[0])
            var vector_2 = Vectors.get(list_vectors[1])
            var dot = (vector_1.y * vector_2.y) + (vector_1.x * vector_2.x)
            awnser.textContent = "dot product of "+list_vectors[0]+" and "+list_vectors[1] + ": " + dot
            break;
        case "proj":
            var vector_1 = Vectors.get(list_vectors[0])
            var vector_2 = Vectors.get(list_vectors[1])
            var saclar = ((vector_1.y * vector_2.y) + (vector_1.x * vector_2.x))/((vector_2.y * vector_2.y) + (vector_2.x * vector_2.x))
            console.log(saclar)
            var x_ = saclar * vector_2.x
            var y_ = saclar * vector_2.y
            x.value = x_.toFixed(2)
            y.value = y_.toFixed(2)
            current_dropdown_value  = dropdown.value
            dropdown.value = "coordinate"
            Plot()
            dropdown.value = current_dropdown_value
            awnser.textContent = list_vectors[0] + " onto " + list_vectors[1]
            break;
        case "Angle":
            var vector_1 = Vectors.get(list_vectors[0])
            var vector_2 = Vectors.get(list_vectors[1])
            var dot = (vector_1.y * vector_2.y) + (vector_1.x * vector_2.x)
            var magnitude = vector_1.magnitude() * vector_2.magnitude()
            var Angle = (Math.acos(dot/magnitude) * (180/Math.PI)).toFixed(2)
            awnser.textContent = "The angle in between "+list_vectors[0]+" and "+list_vectors[1] + ": " + Angle+"°"
            break;
        case "Resultant force":
            list_vectors.forEach((vector) => {
                v = Vectors.get(vector)
                x_ += v.x
                y_ += v.y
            })    
            x.value = x_.toFixed(2)
            y.value = y_.toFixed(2)
            current_dropdown_value  = dropdown.value
            dropdown.value = "coordinate"
            Plot()
            dropdown.value = current_dropdown_value
            console.log("x_:", x_, "y_:", y_, "atan2:", Math.atan2(y_, x_))
            awnser.textContent = Vectors.get([...Vectors.keys()].at(-1)).magnitude() + " at " + (Math.atan2(y_,x_) * (180/Math.PI)).toFixed(2)+"°"
            x.value = null
            y.value = null
            break;
        default:
            break;
    }
}

//replotting an existing vector
function replot(centre_x,centre_y,scale){
    if (Vectors.size != 0){
        Vectors.forEach((vector) => {
            vector.scale = scale; 
            let px = vector.startposx !== undefined ? vector.startposx : centre_x;
            let py = vector.startposy !== undefined ? vector.startposy : centre_y;
            vector.plot(px, py);})

    }
}

//checkboxes
document.addEventListener("change", (event) => {
  if (event.target.type !== "checkbox") return; // ignore non-checkboxes

  if (event.target.checked){
    list_vectors.push(event.target.id);

    }else {list_vectors = list_vectors.filter(id => id !== event.target.id)}
  num_vectors.textContent = list_vectors.join(",")
  
  var ticked = document.querySelectorAll('input[type="checkbox"]:checked');
  var length = ticked.length;

  
  if (length > 1){

    operation.value = "add"
    add.style.display = "block"
    Resultant_force.style.display = "block"
    True_velocity.style.display = "none"
    polar_form.style.display = "none"
    remove.style.display = "none"
    component_form.style.display = "none"
    dot_product.style.display = "none"
    project.style.display = "none"
    Angle.style.display = "none"
    relative_velocity.style.display = "none"
  }
  if (length <= 1){
    add.style.display = "none"
    Resultant_force.style.display = "none"
  }
  if (length == 1){
    operation.value = "polar form" 
    polar_form.style.display = "block"
    remove.style.display = "block"
    component_form.style.display = "block"
    dot_product.style.display = "none"
    project.style.display = "none"
    Angle.style.display = "none"
    relative_velocity.style.display = "none"
    True_velocity.style.display = "none"
  }
  if (length == 2){
    remove.style.display = "none"
    polar_form.style.display = "none"
    component_form.style.display = "none"
    dot_product.style.display = "block"
    project.style.display = "block"
    Angle.style.display = "block"
    relative_velocity.style.display = "block"
    True_velocity.style.display = "block"
  }
});

//Export
export_plane.addEventListener("click", async () => {
    const json = JSON.stringify(Object.fromEntries(Vectors),null,2)
    console.log(json)
    // Chrome and edge
    if (window.showSaveFilePicker){
        try {
            const fileHandle = await window.showSaveFilePicker({
                suggestedName: "plane.json",
                types: [{
                    description : "JSON file",
                    accept: {"application/json" :  [".json"]}}]
                })
                const writable = await fileHandle.createWritable();
                await writable.write(json)
                await writable.close()

        }
        catch(err){
             if (err.name !== "AbortError") console.error(err); // ignore cancel
        }

    }else{
        const blob = new Blob([json], {type:"application/json"})
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href  = url
        a.download = "plane.json"
        a.click()
        URL.revokeObjectURL(url)
    }
})

//import
document.getElementById("importFile").addEventListener("change", (event) => {
    Vectors.clear()
    document.querySelectorAll("#inputs input[type='checkbox'], #inputs label").forEach(el => el.remove());
    list_vectors = []
    num_vectors.textContent = ""
    // Hide UI elements
    calculate.style.display = "none";
    operation.style.display = "none";
    output.style.display = "none";
    export_plane.style.display = "none";
    
    // Redraw empty canvas
    ctx.clearRect(0, 0, Canvas.width, Canvas.height);
    Draw_Canvas();
    const file = event.target.files[0]
    if(!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        
        calculate.style.display = "block"
        operation.style.display = "block"
        output.style.display = "block"
        export_plane.style.display = "block"
        var center = {x: Canvas.width/2, y: Canvas.height/2}
        const parsed = JSON.parse(e.target.result)
        Object.values(parsed).forEach((data) => {
            
            var name = "v"+ Vectors.size

            if( data.type_v == "polar"){
                var magnitude  = Math.sqrt(Math.pow(data.x,2) + Math.pow(data.y,2)).toFixed(2)
                var angle = (Math.atan2(data.y,data.x) * 180/Math.PI).toFixed(2)
                dropdown.value = "polar"
                r.value = magnitude
                theta.value = angle
                Vectors.set(name, new Vector({ type_v: "polar", scale: parseInt(input.value) }))
                Vectors.get(name).plot(center.x,center.y)
                let checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.id = name;
                checkbox.checked = false;

                let label = document.createElement("label");
                label.htmlFor = name;
                label.textContent = name + ": [" + r.value +" , " + theta.value+"°]";
                document.getElementById("inputs").appendChild(checkbox);
                document.getElementById("inputs").appendChild(label);


            

            }else if (data.type_v == "coordinate"){
                dropdown.value = "coordinate"
                x.value = data.x
                y.value = data.y
                Vectors.set(name, new Vector({type_v: "coordinate", scale: parseInt(input.value)}))
                Vectors.get(name).plot(center.x,center.y)
                let checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.id = name;
                checkbox.checked = false;

                let label = document.createElement("label");
                label.htmlFor = name;
                label.textContent = name + ": (" + x.value +" , " + y.value+")";
                document.getElementById("inputs").appendChild(checkbox);
                document.getElementById("inputs").appendChild(label);


            }else if (data.type_v == "component"){
                dropdown.value = "component"
                i.value = data.x
                j.value = data.y
                Vectors.set(name, new Vector({type_v: "component", scale: parseInt(input.value)}))
                Vectors.get(name).plot(center.x,center.y)
                let checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.id = name;
                checkbox.checked = false;

                let label = document.createElement("label");
                label.htmlFor = name;
                label.textContent = name + ": " + i.value +"î + " + j.value+"ĵ";
                document.getElementById("inputs").appendChild(checkbox);
                document.getElementById("inputs").appendChild(label);



            }
        }) 

    }
    reader.readAsText(file);
    x.value = null
    y.value = null
    i.value = null
    j.value = null
    r.value = null
    theta.value = null
})