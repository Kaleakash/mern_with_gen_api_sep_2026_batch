function Child(props) {

    return(
        <div>
            <h3>Child Component </h3>
            <p>Parent name in child component jsx is {props.parentName}
                 and age is {props.age}
            </p>
        </div>
    )
}

export default Child;