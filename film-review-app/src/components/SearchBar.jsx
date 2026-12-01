import "./SearchBar.css";

const SearchBar = ({ onFilter, rating }) => {
  return (
    <div className="search-bar">
        <label htmlFor="film-filter">Filter by Rating:</label>
        <ul className="film-filter" id="film-filter">
            <li className={ rating == 8 ? "filter-item active" : "filter-item"} onClick={() => onFilter(8)}>8+</li>
            <li className={ rating == 7 ? "filter-item active" : "filter-item"} onClick={() => onFilter(7)}>7+</li>
            <li className={ rating == 6 ? "filter-item active" : "filter-item"} onClick={() => onFilter(6)}>6+</li>
        </ul>
        <label htmlFor="sorting">Sort by Date or Rating:</label>
        <select name="sorting" id="sorting" className="film-sorting">
            <option value="date">Date</option>
            <option value="rating">Rating</option>
        </select>
    </div> 
  )
};

export default SearchBar;