/*(Don't forget: when you deploy this project to Netlify later, 
you will also need to 
add VITE_TMDB_API_KEY under Site configuration > Environment variables 
in your Netlify dashboard 
so the live site can fetch the films.)*/

import { useState, useEffect } from "react"; 
import SearchBar from "./SearchBar";
import FilmCard from "./FilmCard";
import "./FilmList.css";

const FilmList = () => {
  const [ films, setFilms ] = useState([]);  
  const [ givenRating, setGivenRating] = useState(0);
  const [ filteredFilms, setFilteredFilms ] = useState([]);
  useEffect(() => {
    const fetchFilms = async () => {
        try {
            const apiKey = import.meta.env.VITE_TMDB_API_KEY;
            const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`); 
            const data = await response.json();
            console.log(data.results); //logs array of 20 popular films
            setFilms(data.results);
            setFilteredFilms(data.results);
        } catch (error) {
            console.error("Error fetching films:", error);
        }
    };

    fetchFilms();
  }, []);

  const handleFilter = (rating) => {
    if (rating == givenRating) { //reset filter if the same rating is clicked again
      setGivenRating(0);
      setFilms(filteredFilms);
    }
    else {
      setGivenRating(rating); 
      const filtered = filteredFilms.filter(film => film.vote_average >= rating);
      setFilms(filtered);
    }
  };

  const handleSort = (sortBy) => {
    const sortedFilms = [...films].sort((a, b) => { // opened the films array to create a new sorted array, so the original films array is not mutated
      if (sortBy === "date") {
        return new Date(b.release_date) - new Date(a.release_date); // newest releases first
      }
      if (sortBy === "rating") {
        return b.vote_average - a.vote_average;
      }
      return 0; // no sorting if sortBy is not recognised
    });  

    setFilms(sortedFilms);
  };


  return (
    <div>
      <SearchBar onFilter={handleFilter} rating={givenRating} onSort={handleSort}/>
    <div className="film-display" >{films.length > 0 ? (films.map((film)=>(<FilmCard key={film.id} film={film}/>))) : (<p>No Matching Films Found</p>)}</div>
    </div>
  )
};

export default FilmList;

