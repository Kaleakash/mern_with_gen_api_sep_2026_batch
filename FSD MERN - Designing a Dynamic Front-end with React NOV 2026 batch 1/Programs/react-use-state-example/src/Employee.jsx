import {useState} from 'react'
function Employee() {
// Employee Id(number),name(string),salary(decimal number),isActive(boolean),skillSet(arrayValue)
let [id,setId]=useState(100)
let [name,setName]=useState("John")
let [salary,setSalary]=useState(45000.50)
let [isActive,setIsActive]=useState(false)
let [skillSet,setSkillSet]=useState(["HTML","CSS","JavaScript","React JS"])
let updateProfile = ()=> {
    setId(101)
    setName("Raj")
    setSalary(55000.75)
    setIsActive(true)
    //setSkillSet("Java") // after this it become normal string variable means all array value lost. 
    //skillSet.push("Java") // it add only one time. 
   
//     let tempSkillSet = skillSet // copy all those value in tempSkillSet variable 
//     tempSkillSet.push("Java")   // add new value 
//    setSkillSet(tempSkillSet)    // replace array value with new value
   
 // [...oldValueOfArray,"newValueUpdateToArray"]
    setSkillSet([...skillSet,"Java"])

}
return(
    <div>
        <h3>Employee details</h3>
        <input type="button"
        value="Update Profile" 
        onClick={updateProfile}/><br/>
        <p>
            Id is {id}<br/> Name is {name}<br/>Salary is {salary}<br/>
            isActive {isActive?"Yes":"No"} <br/> 
            and skillSet : {skillSet}<br/>
            SkillSet : {skillSet.join(",")}
        </p>
        <div>
            {skillSet.map(skill=><p>{skill}</p>)}
        </div>
        <hr/>
        <ul>
            {skillSet.map(ss=><li>{ss}</li>)}    
        </ul>
    </div>
)
}

export default Employee