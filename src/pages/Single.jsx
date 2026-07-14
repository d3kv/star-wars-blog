import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export const Single = () => {
  const { type, uid } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const endpoint = type === "characters" ? "people" : type;

    fetch(`https://www.swapi.tech/api/${endpoint}/${uid}`)
      .then(res => res.json())
      .then(data => {
        setItem(data.result.properties);
        setLoading(false);
      })
      .catch(() => {
        setItem(null);
        setLoading(false);
      });
  }, [type, uid]);

  if (loading) {
    return (
      <div className="container text-center my-5">
        <div className="spinner-border text-danger" role="status"></div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container text-center my-5">
        <h2>Item not found</h2>
        <Link to="/" className="btn btn-primary mt-3">Back home</Link>
      </div>
    );
  }

  const hidden = ["created", "edited", "url", "homeworld", "name"];
  const properties = Object.entries(item).filter(([key, value]) => !hidden.includes(key) && !Array.isArray(value));

  return (
    <div className="container my-4">
      <div className="row g-4 align-items-center">
        <div className="col-md-6">
          <img
            src={`https://starwars-visualguide.com/assets/img/${type}/${uid}.jpg`}
            alt={item.name}
            className="img-fluid rounded shadow-sm w-100"
            style={{ maxHeight: "420px", objectFit: "cover" }}
            onError={e => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/1200x500?text=${encodeURIComponent(item.name)}`;
            }}
          />
        </div>
        <div className="col-md-6">
          <h1 className="text-danger fw-bold mb-3">{item.name}</h1>
          <p className="text-muted">
            All the information about {item.name} retrieved from the SWAPI database.
          </p>
        </div>
      </div>

      <div className="row text-center border-top border-bottom py-4 my-4">
        {properties.map(([key, value]) => (
          <div className="col-6 col-md-3 mb-3" key={key}>
            <div className="text-uppercase text-danger small fw-bold">{key.replace(/_/g, " ")}</div>
            <div>{value || "n/a"}</div>
          </div>
        ))}
      </div>

      <Link to="/" className="btn btn-outline-primary">Back home</Link>
    </div>
  );
};
