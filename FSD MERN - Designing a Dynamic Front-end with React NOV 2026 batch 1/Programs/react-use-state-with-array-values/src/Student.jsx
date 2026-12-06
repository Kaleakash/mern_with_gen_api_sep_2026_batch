import {useState} from 'react'

function Student() {
const [students,setStudents]=useState([])        // it can hold more than one value 
const [studentName,setStudentName]=useState("") // it hold only one value 

// in react component user defined function take event as parameter by default. 
let updateStudentName= (event)=> {
    //console.log("event fired")
    //console.log(event)  // event object reference. 
    //console.log(event.target.name)  // it provide tag name where we register the event 
    //console.log(event.target.value)  // it provide value. 
    setStudentName(event.target.value)  // set value 
}
let addStudent=(event)=> {
    console.log("Name is "+studentName)
    setStudents([...students,studentName])  // ...students it hold old value if any value present, 2nd parameter add value to array 
    setStudentName("")          // reset the state variable value ie studentName
}
return(
    <div>
        <h3>Student Details</h3>
        <input type="text" placeholder="Enter the student name"
        name="studentName" onChange={updateStudentName} value={studentName}
        />
        <input type="button" value="Add Student" onClick={addStudent}/> 
        <h3>Student Names</h3>
        <ul>
            {students.map((value,index)=><li key={index} > {index}-{value} </li>)}
        </ul>   
    </div>
)
}

export default Student