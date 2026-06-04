import React from 'react'
import Header from './components/Header'
import Popular from './components/Popular'
import Anticipated from './components/Anticipated'
import Trending from './components/Trending'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Search from './components/Search'

function App() {
  return (
    <>
    <Header></Header>
    <Routes>
      <Route path='' element={<Home></Home>}></Route>
      <Route path='popular' element={<Popular></Popular>}></Route>
      <Route path='trending' element={<Trending></Trending>}></Route>
      <Route path='anticipated' element={<Anticipated></Anticipated>}></Route>
      <Route path='search/movie' element={<Search></Search>}></Route>
    </Routes>
    </>
  )
}

export default App