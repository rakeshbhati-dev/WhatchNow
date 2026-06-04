import React from 'react'
import Card from './Card'
import { fetchPoster } from '../services/fetchPoster'
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';
import { getMovies } from '../services/fetchMovie';

function Display({ url }) {
    const [page, setPage] = useState(1)
    const symb = url.includes('?') ? "&" : "?"
    const [movieList, setMovieList] = useState([])

    async function fetchMovie() {
        setMovieList([])
        try {
            const resp=await getMovies(url,symb,page,12)
            
            const data = resp.map(async (m) => {
                try {
                    const movie = await fetchPoster(m.ids?.imdb || m.movie?.ids?.imdb || null)
                    return movie
                } catch (error) {
                    console.log(error.message);
                }
            })
            const result = await Promise.all(data)
            const filtered = result.filter(Boolean);
            setMovieList(filtered)

        } catch (error) {
            console.log(error.message);
            setMovieList([])
        }
    }

    useEffect(() => {
        fetchMovie()
    }, [url, page])

    useEffect(()=>{
        setPage(1)
    },[url])

    return (
        <>
            {
                movieList.length > 0 ?
                
                <div className='flex flex-col items-center py-10'>
                    <div className='flex flex-wrap mx-auto justify-center'>
                        {
                            movieList.map((movie) => {
                                return (
                                    <Card movie={movie}></Card>
                                )
                            })
                        }
                        
                    </div>
                    <div className="join mt-5">
                            <button className="join-item btn btn-primary" onClick={()=>setPage((prev)=>prev>1?prev-1:1)}
                                disabled={page==1}
                                >«</button>
                            <button className="join-item btn mx-2">{page}</button>
                            <button className="join-item btn btn-primary" onClick={()=>setPage((prev)=>prev+1)}
                                disabled={movieList.length<12}
                                >»</button>
                        </div>
                    </div> :
                    <div>
                        <span className="loading loading-spinner loading-lg"></span>
                        <span>Loading Movies</span>
                    </div>
            }

        </>
    )
}

export default Display