import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

export default function AddGame() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    genre: "",
    platform: "",
    image_url: "",
    game_url: "",
    rating: 0
  });

  function update(field, value) {

    setForm({
      ...form,
      [field]: value
    });

  }

  async function submit(e) {

    e.preventDefault();

    await api.post(
      "/api/games/",
      form
    );

    navigate("/games");
  }

  return (
    <div className="page">

      <h1>Add New Game</h1>

      <form
        className="game-form"
        onSubmit={submit}
      >

        <input
          placeholder="Game title"
          onChange={e =>
            update("title", e.target.value)
          }
          required
        />

        <textarea
          placeholder="Game description"
          onChange={e =>
            update("description", e.target.value)
          }
        />

        <input
          placeholder="Genre"
          onChange={e =>
            update("genre", e.target.value)
          }
        />

        <input
          placeholder="Platform"
          onChange={e =>
            update("platform", e.target.value)
          }
        />

        <input
          placeholder="Game image URL"
          onChange={e =>
            update("image_url", e.target.value)
          }
        />

        <input
          placeholder="Game launch URL"
          onChange={e =>
            update("game_url", e.target.value)
          }
        />

        <input
          type="number"
          min="0"
          max="5"
          step="0.1"
          placeholder="Rating"
          onChange={e =>
            update(
              "rating",
              Number(e.target.value)
            )
          }
        />

        <button type="submit">
          Add Game
        </button>

      </form>

    </div>
  );
}