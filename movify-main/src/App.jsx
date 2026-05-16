import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import AddMovie from "./AddMovie";
import EditMovie from "./EditMovie";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/movies");
      setMovies(response.data);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  const handleAddMovie = (newMovie) => {
    setMovies((prevMovies) => [...prevMovies, newMovie]);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/movies/${id}`);
      setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
    } catch (error) {
      console.error("Error deleting movie:", error);
    }
  };

  const getFilteredAndSortedMovies = () => {
    let filtered = movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    switch (sortOption) {
      case "title":
        return filtered.sort((a, b) => a.title.localeCompare(b.title));
      case "rating":
        return filtered.sort((a, b) => b.rating - a.rating);
      case "year":
        return filtered.sort((a, b) => b.year - a.year);
      default:
        return filtered;
    }
  };

  const filteredMovies = getFilteredAndSortedMovies();

  return (
    <Router>
      <div className="container">
        <h1 className="my-4">🎬 Movie List</h1>

        <nav className="mb-4">
          <Link to="/" className="me-3">Home</Link>
          <Link to="/add">Add Movie</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <input
                  type="text"
                  className="form-control my-3"
                  placeholder="Search by title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                  className="form-select mb-4"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="">-- Sort By --</option>
                  <option value="title">Title (A–Z)</option>
                  <option value="rating">Rating (High to Low)</option>
                  <option value="year">Year (Newest First)</option>
                </select>

                <div className="row">
                  {filteredMovies.length > 0 ? (
                    filteredMovies.map((movie) => (
                      <div key={movie.id} className="col-md-4 mb-4">
                        <div className="card shadow-sm">
                          <img
                            src="https://via.placeholder.com/300x150"
                            className="card-img-top"
                            alt={movie.title}
                          />
                          <div className="card-body">
                            <h5 className="card-title">{movie.title}</h5>
                            <p className="card-text">🎭 Genre: {movie.genre}</p>
                            <p className="card-text">⭐ Rating: {movie.rating}</p>
                            <p className="card-text">📅 Year: {movie.year}</p>
                            <div className="d-flex justify-content-between mt-3">
                              <Link
                                to={`/edit/${movie.id}`}
                                className="btn btn-sm btn-warning"
                              >
                                ✏️ Edit
                              </Link>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(movie.id)}
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p>No movies found.</p>
                  )}
                </div>
              </>
            }
          />

          <Route
            path="/add"
            element={<AddMovie onAdd={handleAddMovie} />}
          />

          <Route
            path="/edit/:id"
            element={<EditMovie />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;





// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
// import axios from "axios";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import AddMovie from "./AddMovie";
// import EditMovie from "./EditMovie"; // ✅ Make sure the filename is EditMovie.jsx

// function App() {
//   const [movies, setMovies] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortOption, setSortOption] = useState("");

//   useEffect(() => {
//     fetchMovies();
//   }, []);

//   const fetchMovies = async () => {
//     try {
//       const response = await axios.get("http://localhost:8080/api/movies");
//       setMovies(response.data);
//     } catch (error) {
//       console.error("Error fetching movies:", error);
//     }
//   };

//   const handleAddMovie = (newMovie) => {
//     setMovies((prevMovies) => [...prevMovies, newMovie]);
//   };

//   const getFilteredAndSortedMovies = () => {
//     let filtered = movies.filter((movie) =>
//       movie.title.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     switch (sortOption) {
//       case "title":
//         return filtered.sort((a, b) => a.title.localeCompare(b.title));
//       case "rating":
//         return filtered.sort((a, b) => b.rating - a.rating);
//       case "year":
//         return filtered.sort((a, b) => b.year - a.year);
//       default:
//         return filtered;
//     }
//   };

//   const filteredMovies = getFilteredAndSortedMovies();

//   return (
//     <Router>
//       <div className="container">
//         <h1 className="my-4">🎬 Movie List</h1>

//         {/* Navigation links */}
//         <nav className="mb-4">
//           <Link to="/" className="me-3">Home</Link>
//           <Link to="/add">Add Movie</Link>
//         </nav>

//         <Routes>
//           {/* Home Route */}
//           <Route
//             path="/"
//             element={
//               <>
//                 <input
//                   type="text"
//                   className="form-control my-3"
//                   placeholder="Search by title..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <select
//                   className="form-select mb-4"
//                   value={sortOption}
//                   onChange={(e) => setSortOption(e.target.value)}
//                 >
//                   <option value="">-- Sort By --</option>
//                   <option value="title">Title (A–Z)</option>
//                   <option value="rating">Rating (High to Low)</option>
//                   <option value="year">Year (Newest First)</option>
//                 </select>

//                 <div className="row">
//                   {filteredMovies.length > 0 ? (
//                     filteredMovies.map((movie) => (
//                       <div key={movie.id} className="col-md-4 mb-4">
//                         <div className="card shadow-sm">
//                           <img
//                             src="https://via.placeholder.com/300x150"
//                             className="card-img-top"
//                             alt={movie.title}
//                           />
//                           <div className="card-body">
//                             <h5 className="card-title">{movie.title}</h5>
//                             <p className="card-text">🎭 Genre: {movie.genre}</p>
//                             <p className="card-text">⭐ Rating: {movie.rating}</p>
//                             <p className="card-text">📅 Year: {movie.year}</p>
//                             <Link to={`/edit/${movie.id}`} className="btn btn-warning mt-2">
//                               Edit
//                             </Link>
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   ) : (
//                     <p>No movies found.</p>
//                   )}
//                 </div>
//               </>
//             }
//           />

//           {/* Add Movie Route */}
//           <Route
//             path="/add"
//             element={<AddMovie onAdd={handleAddMovie} />}
//           />

//           {/* Edit Movie Route */}
//           <Route
//             path="/edit/:id"
//             element={<EditMovie />}
//           />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;




