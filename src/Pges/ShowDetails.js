
// import { useParams } from "react-router-dom";
// import MyTitle from "../Component/myTitle";
// import { useEffect } from "react";
// import axios from "axios";
//     function ShowDetails(){
//         //catch id from url
//         const params = useParams()
//         console.log(params.id)
//         const { id } = useParams();

//         useEffect(()=>{
//         axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=29cf44b93ca83bf48d9356395476f7ad`)
//         .then((res)=>console.log(res.data))
//         .catch((err)=>console.log(err))
//         },[])

//         return(
//             <MyTitle head="Show Details"/>
//         )
//     }
//     export default ShowDetails


// import { useParams } from "react-router-dom";
// import MyTitle from "../Component/myTitle";
// import { useEffect, useState } from "react";
// import axios from "axios";

// function ShowDetails() {
//   const { id } = useParams();
//   const [movie, setMovie] = useState(null);

//   useEffect(() => {
//     axios
//       .get(`https://api.themoviedb.org/3/movie/${id}?api_key=29cf44b93ca83bf48d9356395476f7ad`)
//       .then((res) => {
//         console.log("Movie Data:", res.data); // ✅ تأكدي إنه بيطبع بيانات
//         setMovie(res.data);
//       })
//       .catch((err) => console.log(err));
//   }, [id]);

//   if (!movie) return <p>Loading...</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <MyTitle head="Show Details" />
//       <h2>{movie.title}</h2>
//       <p>{movie.overview}</p>
//       <p>Release Date: {movie.release_date}</p>
//       <img
//         src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//         alt={movie.title}
//         style={{ width: "300px", borderRadius: "8px" }}
//       />
//     </div>
//   );
// }

// export default ShowDetails;


import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import MyTitle from "../Component/myTitle";

function ShowDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}?api_key=29cf44b93ca83bf48d9356395476f7ad`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  return (
    <div className="container my-5">
      <MyTitle head="Show Details" />

      {movie && (
        <div className="card mb-3 shadow">
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                className="img-fluid rounded-start"
                alt={movie.title}
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h3 className="card-title">{movie.title}</h3>
                <p className="card-text">{movie.overview}</p>
                <p className="card-text">
                  <strong>Release Date:</strong> {movie.release_date}
                </p>
                <p className="card-text">
                  <strong>Genres:</strong>{" "}
                  {movie.genres.map((genre) => genre.name).join(", ")}
                </p>
                <p className="card-text">
                  <strong>Runtime:</strong> {movie.runtime} mins
                </p>
                <p className="card-text">
                  <strong>Status:</strong> {movie.status}
                </p>
                {movie.homepage && (
                  <a
                    href={movie.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-success mt-3"
                  >
                    Visit Homepage
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShowDetails;

