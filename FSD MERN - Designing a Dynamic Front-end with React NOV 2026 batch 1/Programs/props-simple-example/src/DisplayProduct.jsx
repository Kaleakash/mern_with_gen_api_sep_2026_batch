function DisplayProduct(props) {
    
    return(
        <div>
           <h3>Display Product</h3>
           <ul>
            {props.productsData.map((product,index)=>
                <li key={index}>{product}</li>
            )}
            </ul> 
        </div>
    )
}

export default DisplayProduct