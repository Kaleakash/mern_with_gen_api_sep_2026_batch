import {useEffect,useState} from 'react'
function Sample() {
let [m,setM]=useState(100)
let [n,setN]=useState(100)
console.log("Sample component loaded...")
//1st syntax 
// it called first time and it call again and again whenever dom update. 
useEffect(()=> {
    console.log("useEffect function called...without dependencies [] ")
})
//2nd syntax with [] dependencies 
// it called only once when component get loaded.. next time 
// if render or update dom doesn't call.
useEffect(()=> {
    console.log("useEffect function called...with empty dependencies [] ")
},[])
// 3rd syntax with [stateVariable] dependencies 
// it called when component loaded and next it call only if m value change. 
useEffect(()=> {
    console.log("useEffect function called...with dependencies [m] ")
},[m])
let changeMValue=()=> {
    setM(m+1)
}
let changeNValue=()=> {
    setN(n+1)
}
    return(
        <div>
            <h3>Sample Component </h3>
            <p>Value of m is {m} and n is {n}</p>
            <input type="button"
            value="Change m value" onClick={changeMValue}/>
            <input type="button"
            value="Change n value" onClick={changeNValue}/>
        </div>
    )
}

export default Sample