import { useState } from "react";
import axios from "axios";

function AddMovie({ onAdd }) {
  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    rating: "",
    year: ""
  });

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/api/movies", movie);
      onAdd(response.data);
      setMovie({ title: "", genre: "", rating: "", year: "" });
    } catch (error) {
      console.error("Error adding movie", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm mb-4 bg-light">
      <div className="row g-3">
        <div className="col-md-6">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={movie.title}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="text"
            name="genre"
            placeholder="Genre"
            value={movie.genre}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="number"
            name="rating"
            placeholder="Rating"
            value={movie.rating}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="number"
            name="year"
            placeholder="Year"
            value={movie.year}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="col-12 text-end">
          <button type="submit" className="btn btn-primary">Add Movie</button>
        </div>
      </div>
    </form>
  );
}

export default AddMovie;

