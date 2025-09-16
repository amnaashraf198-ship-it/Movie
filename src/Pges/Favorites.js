import { useEffect, useState } from "react";
import MyTitle from "../Component/myTitle";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

    function Favorites(){
        const [favorites, setFavorites] = useState([])
        useEffect(()=>{
            const saved = localStorage.getItem("favorites");
            if (saved){
                setFavorites(JSON.parse(saved))
            }
        },[])
         return (
    <div>
      <MyTitle head="Favorites" />
      <Link to="/list" className="btn btn-secondary mb-3">
        Back to Movies List
      </Link>

      {favorites.length === 0 ? (
        <p>No favorites added yet.</p>
      ) : (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          {favorites.map((movie) => (
            <li key={movie.id}>
              <div className="card" style={{ width: "18rem", minHeight: "100%" }}>
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  className="card-img-top"
                  alt={movie.title}
                  style={{ borderRadius: "8px" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{movie.title}</h5>
                  <p className="card-text">
                    {movie.overview ? movie.overview.substring(0, 60) + "..." : ""}
                  </p>
                  <Link to={`/details/${movie.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

    export default Favorites