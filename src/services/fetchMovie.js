import axios from "axios";

const traktApiKey = import.meta.env.VITE_TRAKT_KEY;
const traktBaseUrl = import.meta.env.VITE_TRAKT_API;

const traktHeaders = {
    'Content-Type': 'application/json',
    'trakt-api-key': traktApiKey,
    'trakt-api-version': '2',
};

export const getMovies=async (url,symb,page,limit) => {
    const resp = await axios.get(`${traktBaseUrl}/${url}${symb}page=${page}&limit=${limit}`, { headers: traktHeaders })
    return resp.data
}