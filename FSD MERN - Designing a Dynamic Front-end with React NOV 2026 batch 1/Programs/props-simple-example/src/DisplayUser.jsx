function DisplayUser(props) {

    return(
        <div>
            <h3>User Details are </h3>
            <ul>
            {
                props.data.map((user,index)=>
                    <li key={index}>{user}</li>
                )
            }
            </ul>
        </div>
    )
}

export default DisplayUser