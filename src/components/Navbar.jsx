import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();

  const removeFavorite = favorite => {
    dispatch({ type: "remove_favorite", payload: { uid: favorite.uid, type: favorite.type } });
  };

  return (
    <nav className="navbar navbar-light bg-light border-bottom sticky-top">
      <div className="container">
        <Link to="/" className="text-decoration-none">
          <span className="navbar-brand mb-0 h1 fw-bold">STAR WARS</span>
        </Link>
        <div className="dropdown">
          <button
            className="btn btn-primary dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Favorites <span className="badge bg-dark ms-1">{store.favorites.length}</span>
          </button>
          <ul className="dropdown-menu dropdown-menu-end p-2" style={{ minWidth: "18rem" }}>
            {store.favorites.length === 0 ? (
              <li className="text-muted text-center small py-2">(empty)</li>
            ) : (
              store.favorites.map(favorite => (
                <li
                  key={`${favorite.type}-${favorite.uid}`}
                  className="d-flex justify-content-between align-items-center px-2 py-1"
                >
                  <Link
                    to={`/single/${favorite.type}/${favorite.uid}`}
                    className="text-decoration-none text-dark"
                  >
                    {favorite.name}
                  </Link>
                  <button
                    className="btn btn-sm btn-link text-danger p-0 ms-3"
                    onClick={() => removeFavorite(favorite)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
