import {Link} from 'react-router-dom';
import {ImHome} from 'react-icons/im';
import {FaBriefcase} from 'react-icons/fa';

import './index.css';

const Header = () => (
  <nav className="nav-container" aria-label="Main navigation">
    <ul className="nav-items">
      <li>
        <Link to="/" className="links">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo"
          />
        </Link>
      </li>
      <li className="navbar-link-container">
        <Link to="/" className="links">
          <ImHome className="icon" aria-hidden="true" />
          <span className="nav-text">Home</span>
        </Link>
        <Link to="/jobs" className="links">
          <FaBriefcase className="icon" aria-hidden="true" />
          <span className="nav-text">Jobs</span>
        </Link>
      </li>
    </ul>
  </nav>
);

export default Header;
