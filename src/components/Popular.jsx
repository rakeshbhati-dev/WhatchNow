import React from 'react'
import Display from './Display'

function Popular() {
    const API="movies/popular?limit=12"
  return (
    <>
    <Display url={API}></Display>
    </>
  )
}

export default Popular