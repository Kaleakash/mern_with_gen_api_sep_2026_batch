import {useState} from 'react'

function Product() {
const [product,setProduct]=useState({pid:"",pname:"",price:""})// object type useState variable. 
const [products,setProducts]=useState([])// it is use to store collection of products 

// let updateProduct=(event)=> {
//     let name = event.target.name
//     let value = event.target.value
//     console.log(name+" "+value)
//     if(name=="pid"){

//     }
//     if(name=="pname"){

//     }
//     if(name=="price"){

//     }
//     setProduct("")
// }    
let updateProductId= (event)=> {
    // to set useState objet value 
    // ...productObject, 2nd parameter property name to change the value and 3rd new value. 
    setProduct({...product,"pid":event.target.value})
}
let updateProductName= (event)=> {
    setProduct({...product,"pname":event.target.value})
}
let updateProductPrice= (event)=> {
    setProduct({...product,"price":event.target.value})
}
let addProduct = (event)=> {
    console.log(product)
    // ...products if any old product object present, product new product added. 
    // if product not present it return undefined else it return that product and store in found 
    let found = products.find(p=>p.pid==product.pid)
    console.log(found)
    if(found==undefined){
            setProducts([...products,product])
            alert("Product added successfully")
    }else {
        alert("Product id must be unique")
    }

    setProduct({pid:"",pname:"",price:""})  // reset product object value 
}

let deleteProduct=(event,pid)=> {
    //alert("delete function called..")
    //alert("your product id is "+pid)
    // need logic to delete particular product base upon pid. 
    // findIndex if product present it return that product index position else it return -ve value. 
    let index = products.findIndex(p=>p.pid==pid)
    if(index<0){
        alert("product not present")
    }else {
        //alert("your product index is "+index)
        // ...products we copy all products data in tempProduct variables. 
        // let tempProducts = products  // copy value as well as reference. 
        let tempProducts = [...products]    // here tempProduct is local variable which hold value from product as copy value. 
        tempProducts.splice(index,1);
        setProducts(tempProducts)       // update new value to setProducts.
        alert("product deleted successfully")
    }
}
return(
        <div>
            <h2>useState with Product Array </h2>
            <div>
            <input type="text" placeholder="Enter product id"
            name="pid" value={product.pid}
            onChange={updateProductId}/><br/>
            
            <input type="text" placeholder="Enter product name"
            name="pname" value={product.pname}
            onChange={updateProductName}/><br/>
            
            <input type="text" placeholder="Enter product price"
            name="price" value={product.price}
            onChange={updateProductPrice}/><br/>
            </div>
            <input type="button" value="Add Product" onClick={addProduct}/>

            <hr/>
            <table border="1">
                    <thead>
                            <tr>
                                <th>PId</th>
                                <th>PName</th>
                                <th>Price</th>
                                <th>Delete Operation</th>
                            </tr>
                    </thead>
                    <tbody>
                        {
                            products.map((p,index)=>
                            <tr key={index}>
                                <td>{p.pid}</td>
                                <td>{p.pname}</td>
                                <td>{p.price}</td>
                                <td>
                            <input type="button" value="delete"
                            onClick={(event)=>deleteProduct(event,p.pid)}/>
                                </td>
                            </tr>
                            )
                        }
                    </tbody>
            </table>
        </div>
    )
}

export default Product