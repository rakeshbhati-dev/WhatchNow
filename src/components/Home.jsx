import React, { useEffect, useState } from 'react'
import Card from './Card';
import { useWatchlist } from '../context/WatchlistContext';

function Home() {

  const {myMovies}=useWatchlist()


  return (
    <>
      {
        myMovies.length > 0 ?
          <div className='flex flex-col items-center py-10'>
            <div className='flex flex-wrap mx-auto justify-center'>
              {
                myMovies.map((movie) => {
                  return (
                    <Card movie={movie}></Card>
                  )
                })
              }
            </div>
          </div> :
          <div>
            <h1>No Movie Added</h1>
          </div>
      }
    </>
  )
}

export default Home