import React from 'react'
import Display from './Display'

function Anticipated() {
    const API="movies/anticipated"
  return (
    <>
    <Display url={API}></Display>
    </>
  )
}

export default Anticipated