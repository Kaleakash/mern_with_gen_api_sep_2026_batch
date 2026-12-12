import axios from 'axios'   // npm install axios inside a project directory 
import {useEffect,useState} from 'react'

function Employee() {
let [employees,setEmployees]=useState([]) // store employees data loaded from rest api 
let URL ="http://localhost:3000/employees"

useEffect(()=> {
    loadEmployeeData();
},[])

let loadEmployeeData = async () => {
    let response = await axios.get(URL)
    //console.log(response.data)
    setEmployees(response.data)
}
    return(
        <div>
        <h3>Employee CRUD Operation With Rest API </h3>
        <table border="1" cellpadding="10px">
                <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Salary</th>
                            <th>Department</th>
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
                                </tr>
                            )              
                        }
                </tbody>
        </table>
        </div>
    )
}

export default Employee