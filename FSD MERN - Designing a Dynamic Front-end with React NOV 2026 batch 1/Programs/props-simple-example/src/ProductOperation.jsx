import AddProduct from './AddProduct'
import DisplayProduct from './DisplayProduct'
import {useState} from 'react'
function ProductOperation() {
let [products,setProducts]=useState([])     // array of product    
    return(
        <div>
           <h2>Product Operation</h2> 
           <AddProduct storeProduct={setProducts}></AddProduct>
           <DisplayProduct productsData={products}></DisplayProduct>
        </div>
    )
}

export default ProductOperation