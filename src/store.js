export const initialStore = () => {
  return {
    characters: [],
    vehicles: [],
    planets: [],
    favorites: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_characters":
      return { ...store, characters: action.payload };

    case "set_vehicles":
      return { ...store, vehicles: action.payload };

    case "set_planets":
      return { ...store, planets: action.payload };

    case "add_favorite": {
      const yaExiste = store.favorites.some(fav => fav.uid === action.payload.uid && fav.type === action.payload.type);
      if (yaExiste) return store;
      return { ...store, favorites: [...store.favorites, action.payload] };
    }

    case "remove_favorite":
      return {
        ...store,
        favorites: store.favorites.filter(fav => fav.uid !== action.payload.uid || fav.type !== action.payload.type)
      };

    default:
      return store;
  }
}
