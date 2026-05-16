import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditMovie() {
  const { id } = useParams(); // Fetch the movie ID from the URL
  const navigate = useNavigate(); // To navigate after the movie is updated

  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    rating: "",
    year: "",
  });

  // Fetch the movie data by ID when the component mounts
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/movies/${id}`);
        setMovie(response.data);
      } catch (error) {
        console.error("Error fetching movie", error);
      }
    };
    fetchMovie();
  }, [id]);

  // Handle form input changes
  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // PUT request to update the movie
      navigate("/"); // Navigate to the home page after update
    } catch (error) {
      console.error("Error updating movie", error);
    }
  };

  return (
    <div className="container">
      <h1 className="my-4">Edit Movie</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={movie.title}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Genre</label>
          <input
            type="text"
            name="genre"
            value={movie.genre}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Rating</label>
          <input
            type="number"
            name="rating"
            value={movie.rating}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label>Year</label>
          <input
            type="number"
            name="year"
            value={movie.year}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary my-3">
          Update Movie
        </button>
      </form>
    </div>
  );
}

export default EditMovie;





// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// function EditMovie() {
//   const { id } = useParams(); // Get the movie ID from the URL
//   const navigate = useNavigate(); // To navigate after the movie is updated

//   const [movie, setMovie] = useState({
//     title: "",
//     genre: "",
//     rating: "",
//     year: "",
//   });

//   // Fetch movie data by ID when the component mounts
//   useEffect(() => {
//     const fetchMovie = async () => {
//       try {
//         const response = await axios.get(`http://localhost:8080/api/movies/${id}`);
//         setMovie(response.data);
//       } catch (error) {
//         console.error("Error fetching movie data", error);
//       }
//     };
//     fetchMovie();
//   }, [id]);

//   // Handle form input changes
//   const handleChange = (e) => {
//     setMovie({ ...movie, [e.target.name]: e.target.value });
//   };

//   // Handle form submission (update movie)
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.put(`http://localhost:8080/api/movies/${id}`, movie);
//       navigate("/"); // Navigate back to home after updating
//     } catch (error) {
//       console.error("Error updating movie", error);
//     }
//   };

//   return (
//     <div className="container">
//       <h1 className="my-4">Edit Movie</h1>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label>Title</label>
//           <input
//             type="text"
//             name="title"
//             value={movie.title}
//             onChange={handleChange}
//             className="form-control"
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label>Genre</label>
//           <input
//             type="text"
//             name="genre"
//             value={movie.genre}
//             onChange={handleChange}
//             className="form-control"
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label>Rating</label>
//           <input
//             type="number"
//             name="rating"
//             value={movie.rating}
//             onChange={handleChange}
//             className="form-control"
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label>Year</label>
//           <input
//             type="number"
//             name="year"
//             value={movie.year}
//             onChange={handleChange}
//             className="form-control"
//             required
//           />
//         </div>

//         <button type="submit" className="btn btn-primary my-3">
//           Update Movie
//         </button>
//       </form>
//     </div>
//   );
// }

// export default EditMovie;







