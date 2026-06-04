import React from 'react'
import Display from './Display'

function Trending() {
  const API = "movies/trending"
  return (
    <>
      <Display url={API}></Display>
    </>
  )
}

export default Trending