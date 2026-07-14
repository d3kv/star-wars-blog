import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Card = ({ item, type }) => {
  const { store, dispatch } = useGlobalReducer();

  const isFavorite = store.favorites.some(fav => fav.uid === item.uid && fav.type === type);

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch({ type: "remove_favorite", payload: { uid: item.uid, type } });
    } else {
      dispatch({ type: "add_favorite", payload: { uid: item.uid, name: item.name, type } });
    }
  };

  return (
    <div className="card flex-shrink-0" style={{ width: "18rem" }}>
      <img
        src={`https://starwars-visualguide.com/assets/img/${type}/${item.uid}.jpg`}
        className="card-img-top"
        alt={item.name}
        style={{ height: "200px", objectFit: "cover" }}
        onError={e => {
          e.target.onerror = null;
          e.target.src = `https://placehold.co/300x200?text=${encodeURIComponent(item.name)}`;
        }}
      />
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        <ul className="list-unstyled text-muted small mb-3">
          {type === "characters" &&
            <>
              <li>Gender: {item.gender || "n/a"}</li>
              <li>Hair Color: {item.hair_color || "n/a"}</li>
              <li>Eye Color: {item.eye_color || "n/a"}</li>
            </>
          }
          {type === "planets" &&
            <>
              <li>Population: {item.population || "n/a"}</li>
              <li>Terrain: {item.terrain || "n/a"}</li>
              <li>Climate: {item.climate || "n/a"}</li>
            </>
          }
          {type === "vehicles" &&
            <>
              <li>Model: {item.model || "n/a"}</li>
              <li>Manufacturer: {item.manufacturer || "n/a"}</li>
              <li>Passengers: {item.passengers || "n/a"}</li>
            </>
          }
        </ul>
        <div className="d-flex justify-content-between align-items-center">
          <Link to={`/single/${type}/${item.uid}`} className="btn btn-outline-primary">
            Learn more!
          </Link>
          <button className="btn btn-outline-warning" onClick={toggleFavorite}>
            <i className={isFavorite ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
          </button>
        </div>
      </div>
    </div>
  );
};
