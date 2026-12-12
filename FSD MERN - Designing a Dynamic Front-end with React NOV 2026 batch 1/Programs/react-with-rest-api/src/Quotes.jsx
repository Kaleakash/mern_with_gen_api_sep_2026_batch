import {useState,useEffect} from 'react'
function Quotes(){
let [quotes,setQuotes]=useState([])
let URL = "https://dummyjson.com/quotes"

useEffect(()=>{
    //loadQuotesDataES5Style()
    loadQuotesDataES6Style()
},[])
let loadQuotesDataES5Style = ()=> {
    fetch(URL).then(response=>response.json()).then(result=> {
        //console.log(result.quotes)
        setQuotes(result.quotes)
    }).catch(error=>console.log(error))
}
let loadQuotesDataES6Style = async ()=> {
    try{
    let response = await fetch(URL)
    let result = await response.json()
     setQuotes(result.quotes)
    }catch(error){
        console.log(error)
    }
}
    return(
        <div>
            <h3>Quotes data</h3>
            <br/>
            <ul>
                {quotes.map(q=>
                    <li key={q.id}><b>Quote:</b> {q.quote} <b>Author :</b> {q.author}</li>
                )}
            </ul>
        </div>
    )
}

export default Quotes;