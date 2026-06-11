import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function NavBar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">{props.about}</Link>
            </li>
          </ul>

          <div className="d-flex">
            <button
              className="btn btn-primary mx-1"
              onClick={() => props.toggleMode('blue')}
            >
              Blue
            </button>

            <button
              className="btn btn-success mx-1"
              onClick={() => props.toggleMode('green')}
            >
              Green
            </button>

            <button
              className="btn btn-dark mx-1"
              onClick={() => props.toggleMode('dark')}
            >
              Dark
            </button>

            <button
              className="btn btn-light mx-1 border"
              onClick={() => props.toggleMode('light')}
            >
              Light
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

NavBar.propTypes = {
  title: PropTypes.string.isRequired,
  about: PropTypes.string,
};

NavBar.defaultProps = {
  title: 'Set title here',
  about: 'About text here',
};