import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Card } from "../components/Card.jsx";

async function fetchList(endpoint) {
  const res = await fetch(`https://www.swapi.tech/api/${endpoint}?page=1&limit=100&expanded=true`);

  if (res.status === 429) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return fetchList(endpoint);
  }

  const data = await res.json();
  const list = [];
  for (const r of data.results) {
    list.push({ uid: r.uid, ...r.properties });
  }
  return list;
}

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    if (store.characters.length > 0) return;

    const loadAll = async () => {
      const characters = await fetchList("people");
      dispatch({ type: "set_characters", payload: characters });

      const vehicles = await fetchList("vehicles");
      dispatch({ type: "set_vehicles", payload: vehicles });

      const planets = await fetchList("planets");
      dispatch({ type: "set_planets", payload: planets });
    };

    loadAll();
  }, []);

  return (
    <div className="container-fluid my-4 px-4">
      <h2 className="text-danger fw-bold mb-3">Characters</h2>
      <div className="d-flex flex-row flex-nowrap overflow-auto gap-4 pb-3">
        {store.characters.map(item => (
          <Card key={item.uid} item={item} type="characters" />
        ))}
      </div>

      <h2 className="text-danger fw-bold mb-3 mt-5">Vehicles</h2>
      <div className="d-flex flex-row flex-nowrap overflow-auto gap-4 pb-3">
        {store.vehicles.map(item => (
          <Card key={item.uid} item={item} type="vehicles" />
        ))}
      </div>

      <h2 className="text-danger fw-bold mb-3 mt-5">Planets</h2>
      <div className="d-flex flex-row flex-nowrap overflow-auto gap-4 pb-3">
        {store.planets.map(item => (
          <Card key={item.uid} item={item} type="planets" />
        ))}
      </div>
    </div>
  );
};
