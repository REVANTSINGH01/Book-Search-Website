import { Link } from 'react-router-dom';
import {Book} from 'lucide-react';
import '../css/NavBar.css';
function NavBar() {
    return (  
        <nav className="navbar">
            
            <div className="navbar-brand">
                <Book className="navbar-icon"  size={20}/>
                <Link to="/">BookHunt</Link>
            </div>
            <div className="navbar-link">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/MyLibrary" className="nav-link">My Library</Link>
            </div>
        </nav>
    );
}

export default NavBar;