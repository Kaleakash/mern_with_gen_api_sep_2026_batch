import {useState} from 'react'
function SimpleExample() {
let n = 100     // if variable is normal if we do any change it doesn't apply that effect on dom or browser(re-render)
//let m = useState(200)   // state variable. so if we do change it re-render or update on dom or browser. 
let [m,setM] = useState(200)    // m is state variable name and setM is function help to change state variable value. 

let changeValue = ()=> {
    //alert("event fired")
    console.log("Before value change")
    console.log("Value of n is "+n)
    console.log("Value of m is "+m)
    n++     // these change present locally inside changeValue function 
    //m++
    setM(m+1)       // it update on actual DOM. asynchronous code. 
    console.log("After value change")
    console.log("Value of n is "+n)
    console.log("Value of m is "+m)     // initial value 
}

    return(
        <div>
            <h2>Normal variable and useState variable</h2>
            <p> Value of n variable is  {n} and n is a normal variable</p>
            <p> Value of m variable is {m} and m is useState variable</p>
            <input type="button" value="Change Value using JS" onClick="changeValue()"/>
            <input type="button" value="Change Value using React JS" onClick={changeValue}/>
        </div>
    )
}

export default SimpleExample