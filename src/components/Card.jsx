import React, { useEffect, useState } from 'react'
import { useWatchlist } from '../context/WatchlistContext'

function Card({ movie}) {
  const placeholderImage = "https://placehold.co/300x450?text=No\nPoster"
  const [canAdd,setCanAdd] = useState()

  const {addMovie,removeMovie,alreadyAdded}=useWatchlist()
  
  function watchlistHandler() {
    addMovie(movie)
    setCanAdd(false)
  }

  function removeHandler(){
    removeMovie(movie.imdbID)
  }

  useEffect(() => {
  setCanAdd(!alreadyAdded(movie.imdbID))
}, [])
  return (
    <>
      {
        !movie.Error ?
          <div className="card bg-gray-800 w-80 shadow-sm mb-4 mx-3 py-3 aspect-[2/3] overflow-hidden">
            
            <figure>
              <img
                src={movie?.Poster || placeholderImage}
                alt="Movie Poster"
                className='object-contain w-full h-full'
                onError={(e) => {
                  e.target.src = "https://placehold.co/300x450?text=No\nPoster";

                }} />
            </figure>
            <div className="card-body">
              
              <h2 className="card-title whitespace-nowrap overflow-hidden text-ellipsis">{movie.Title}</h2>
              <div className="card-actions justify-end">
                {
                  canAdd ?
                    <button className="btn btn-primary mt-5" onClick={watchlistHandler}>Add to Watchlist</button> :
                    <div >
                      <button className='btn bg-red-500 mt-5' onClick={removeHandler}>Remove</button>
                    </div>
                }

              </div>
            </div>
          </div> :
          null
      }
    </>
  )
}

export default Card