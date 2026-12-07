import "./SearchBar.css";
import PropTypes from "prop-types";

const SearchBar = ({ onFilter, rating, onSort, ratingOptions = [8, 7, 6] /*this array just holds the rating options for the list items in the filter feature*/}) => {
  return (
    <div className="search-bar">
        <span id="film-filter-label">Filter by Rating:</span>
        <ul className="film-filter" id="film-filter" aria-labelledby="film-filter-label">
            {
                ratingOptions.map((ratingOption) => (
                    <li key={ratingOption} className={ rating == ratingOption ? "filter-item active" : "filter-item"} onClick={() => onFilter(ratingOption)}> {ratingOption}+ </li>
                ))
            }
        </ul>
        <label htmlFor="sorting">Sort by Date or Rating:</label>
        <select name="sorting" id="sorting" className="film-sorting" onChange={(e) => onSort(e.target.value)}>
            <option value="">Sort by...</option>
            <option value="date">Date</option>
            <option value="rating">Rating</option>
        </select>
    </div> 
  )
};

/* PropTypes is an external library used to validate the data types 
(and required status) of props passed into this component*/
SearchBar.propTypes = { 
    onFilter: PropTypes.func.isRequired, 
    rating: PropTypes.number.isRequired, 
    onSort: PropTypes.func.isRequired, 
    ratingOptions: PropTypes.arrayOf(PropTypes.number),
};

export default SearchBar;