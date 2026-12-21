import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

const Menu = ({ user, onLogout }) => (
  <nav className="menu">
    <Link to="/">blogs</Link>
    <Link to="/create">new blog</Link>
    <span>
      {user.name} logged in{' '}
      <button onClick={onLogout}>logout</button>
    </span>
  </nav>
)

Menu.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string
  }).isRequired,
  onLogout: PropTypes.func.isRequired
}

export default Menu
