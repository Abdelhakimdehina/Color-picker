import React, {useState} from "react";

function Colorpicker() {


 const [color,setColor]=useState("");
 function handlechangecolor(event){
    setColor(event.target.value);
 } 
    return (
       
        <div className="color-picker">
          <h1 className="txt">ColorName</h1>
          <div className="color-display">
            <p>Color selected {color} : </p>
          </div>
          <label htmlFor="">select color : </label>
          <input type="color" name="" id="" value={color} onChange={handlechangecolor} />
        </div>
    )
}
export default Colorpicker