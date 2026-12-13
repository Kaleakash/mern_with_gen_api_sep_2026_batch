import Child from './Child'
import {useState} from 'react'
function Parent() {
let [pname,setPName]=useState("Raj")
    return(
        <div>
            <h3>Parent Component </h3>
            <p>Parent name in parent component jsx is {pname}</p>
            <Child parentName={pname} age="21"></Child>
        </div>
    )
}

export default Parent;