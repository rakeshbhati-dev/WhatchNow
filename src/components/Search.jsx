import React from 'react'
import { useLocation } from 'react-router-dom'
import Display from './Display'

function Search() {
    const getQuery=new URLSearchParams(useLocation().search)
    const query=getQuery.get("query")
    const API=`search/movie?query=${query}`
    console.log(query);
    
    if(query){
        return <Display url={API}></Display>
    }
    else{
        return(
            <>
            <h1>Enter value to search</h1>
            </>
        )
    }
}

export default Search