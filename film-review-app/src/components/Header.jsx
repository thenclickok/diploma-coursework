import "./Header.css";

const Header = () => {
  return (
     <nav className="nav-bar">
        <p className="nav-logo">&#9829; Film Favourites &#9829;</p>
      
        <ul className="nav-links">
            <li ><a href="#" >Home</a></li>
            <li><a href="#">Most Popular</a></li>
            <li><a href="#">Classics</a></li>
        </ul>
      </nav>
  )
};

export default Header;