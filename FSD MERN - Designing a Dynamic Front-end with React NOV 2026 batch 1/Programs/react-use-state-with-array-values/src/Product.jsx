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
    setProducts([...products,product])
    setProduct({pid:"",pname:"",price:""})  // reset product object value 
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
                            </tr>
                    </thead>
                    <tbody>
                        {
                            products.map((p,index)=>
                            <tr key={index}>
                                <td>{p.pid}</td>
                                <td>{p.pname}</td>
                                <td>{p.price}</td>
                            </tr>
                            )
                        }
                    </tbody>
            </table>
        </div>
    )
}

export default Product