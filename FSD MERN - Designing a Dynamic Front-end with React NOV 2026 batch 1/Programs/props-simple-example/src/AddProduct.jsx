import {useState} from 'react'

function AddProduct(props) {
let [pname,setPName]=useState("")  

let addProduct = ()=> {
    // setVariableName[...stateVariableName,newValue]
    props.storeProduct(oldProduct=>[...oldProduct,pname])
    setPName("")
}
    return(
        <div>
           <h3>Product Operation</h3>
           <input type="text" name="pname"
           value={pname}
           placeholder="Enter the product name"
           onChange={(event)=>setPName(event.target.value)}/>
           <input type="button" value="add product"
           onClick={addProduct}/>  
        </div>
    )
}

export default AddProduct