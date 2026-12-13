import axios from 'axios'   // npm install axios inside a project directory 
import {useEffect,useState} from 'react'

function Employee() {
let [employees,setEmployees]=useState([]) // store employees data loaded from rest api 
let [employee,setEmployee]=useState({name:"",salary:"",department:""})   // object type 
let [msg,setMessage]=useState("")
let [buttonValue,setButtonValue]=useState("Add Employee")

let URL ="http://localhost:3000/employees"

useEffect(()=> {
    loadEmployeeData();
},[msg])    // when any new change happen in msg variable this code execute. 

let loadEmployeeData = async () => {
    let response = await axios.get(URL)
    //console.log(response.data)
    setEmployees(response.data)
}
// let setId = (event)=> {
//  setEmployee({...employee,"name":event.target.value})   
// }
let storeOrUpdateEmployee = async (event)=> {
    //console.log(employee)           // name,salary and department 
    if(buttonValue=="Add Employee"){
    let result = await axios.post(URL,employee)
    console.log(result)
    setMessage(result.data)     // after store new value set in msg variable. 
    }else {
    let result = await axios.put(URL+"/"+employee.id,employee)
    console.log(result)
    setMessage(result.data)     // after store new value set in msg variable. 
    setButtonValue("Add Employee")
    }
    setEmployee({name:"",salary:"",department:""})
}

let deleteEmployeeById = async (event,id)=> {
    // if you click ok it return true else return false. 
    let confirmMsg = confirm("Do you want to delete? Are you sure")
    if(confirmMsg){
    let result = await axios.delete(URL+"/"+id)
    console.log(result)
    setMessage(result.data)
    } 
}

let setToUpdate = (event,existEmployee)=> {
    console.log(existEmployee)
    setEmployee(existEmployee)// set employee details to employee state variable.
    setButtonValue("Update Employee") 
}
    return(
        <div>
        <h3>Employee CRUD Operation With Rest API </h3>
        <div>
        <input type="text" name="name" value={employee.name} 
        placeholder="Enter the name" 
        onChange={(event)=>setEmployee({...employee,"name":event.target.value})} />

        <input type="text" name="salary" value={employee.salary} 
        placeholder="Enter the salary"
         onChange={(event)=>setEmployee({...employee,"salary":event.target.value})} />

        <input type="text" name="department" value={employee.department} 
        placeholder="Enter the department"
         onChange={(event)=>setEmployee({...employee,"department":event.target.value})} />

        <input type="button" value={buttonValue} onClick={storeOrUpdateEmployee}/>
        </div>
        <table border="1" cellPadding="10px">
                <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Salary</th>
                            <th>Department</th>
                            <th>Delete</th>
                            <th>Update</th>
                        </tr>
                </thead>
                <tbody>
                        {
                            employees.map(employee=> 
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.name}</td>
                                    <td>{employee.salary}</td>
                                    <td>{employee.department}</td>
                                    <td>
                                <input type="button" value="delete"
                                onClick={(event)=>deleteEmployeeById(event,employee.id)}/>
                                    </td>
                                     <td>
                                <input type="button" value="update"
                                onClick={(event)=>setToUpdate(event,employee)}/>
                                    </td>
                                </tr>
                            )              
                        }
                </tbody>
        </table>
        </div>
    )
}

export default Employee