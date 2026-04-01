// Write your JS code here
import {Link} from 'react-router-dom'
import './index.css'

const Header = () => {
  return (
    <>
      <div className="Header-container">
      <ul>
      <li>
        <Link to="/" className="Nav-Link">
          <p className="Title">Home</p>
        </Link>
        </li>
        <li>
        <Link to="/about" className="Nav-Link">
          <p className="Title">About</p>
        </Link>
        </li>
        </ul>
      </div>
    </>
  )
}

export default Header
