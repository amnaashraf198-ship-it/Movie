import MyTitle from "../Component/myTitle"
import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from 'react-router-dom';


function MoviesList() {
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [favorites, setFavorites] = useState(() => {
  const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=29cf44b93ca83bf48d9356395476f7ad&page=${page}`
      )
      .then((res) => {
        setList(res.data.results);
        setTotalPages(res.data.total_pages);
      })
      .catch((err) => console.log(err));
  }, [page]);

 
  const toggleFavorite = (movie) => {
    let updatedFavorites;
    if (favorites.some((fav) => fav.id === movie.id)) {
   
      updatedFavorites = favorites.filter((fav) => fav.id !== movie.id);
    } else {
     
      updatedFavorites = [...favorites, movie];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  const goToNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const goToPreviousPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <div>
      <MyTitle head="Movies List" />
      
      <Link to="/favorites" className="btn btn-warning mb-3">
        View Favorites ({favorites.length})
      </Link>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        {list.map((movie) => (
          <li key={movie.id}>
            <div className="card" style={{ width: "18rem", minHeight: "100%" }}>
              <img
                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                className="card-img-top"
                alt={movie.title}
                style={{ borderRadius: "8px" }}
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <h5 className="card-title">{movie.title}</h5>
                <p className="card-text">
                  {movie.overview ? movie.overview.substring(0, 60) + "..." : ""}
                </p>

                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  {/* زر التفاصيل */}
                  <Link to={`/details/${movie.id}`} className="btn btn-primary">
                    View Details
                  </Link>

                  
                  <button
                    onClick={() => toggleFavorite(movie)}
                    className={`btn ${
                      favorites.some((fav) => fav.id === movie.id)
                        ? "btn-danger"
                        : "btn-outline-danger"
                    }`}
                    title={
                      favorites.some((fav) => fav.id === movie.id)
                        ? "Remove from Favorites"
                        : "Add to Favorites"
                    }
                  >
                    {favorites.some((fav) => fav.id === movie.id) ? "♥" : "♡"}
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div
        style={{
          marginTop: "2rem",
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
        }}
      >
        <button
          className="btn btn-secondary"
          onClick={goToPreviousPage}
          disabled={page === 1}
        >
          Previous
        </button>
        <span style={{ alignSelf: "center" }}>
          Page {page} from {totalPages}
        </span>
        <button
          className="btn btn-secondary"
          onClick={goToNextPage}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default MoviesList;