import axios from "axios";

const omdbApiKey = '14383d5a';    
const omdbBaseUrl = 'https://www.omdbapi.com/';

export async function fetchPoster(imdbId){
    try {
    const res=await axios.get(`${omdbBaseUrl}?i=${imdbId}&apikey=${omdbApiKey}`)
    if (res.data.Response === "False") {
            console.warn(`OMDb Error: ${res.data.Error}`);
            return null;
        }
    return res.data
    } catch (error) {
        console.log(error.message);
        return null
    }
}
    
    