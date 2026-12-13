import {useState} from 'react'
import DisplayUser from './DisplayUser'
function AddUser() {
let [user,setUser]=useState("")
let [users,setUsers]=useState([])

let addUserDetails= ()=> {
    setUsers([...users,user])
    setUser("")
}
    return(
        <div>
            <h3>Add User</h3>
            <input type="text" 
            name="user" value={user}
            placeholder="Enter the name"
            onChange={(event)=>setUser(event.target.value)}/>
            <input type="button" value="Add User" onClick={addUserDetails}/>
            <hr/>
            <DisplayUser data={users}></DisplayUser>
        </div>
    )
}

export default AddUser