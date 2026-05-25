import "./CardFilme.css";

import { useState, useEffect } from "react";

function CardFilme(props) {

  // useState
  const [likes, setLikes] = useState(0);

  const [favorito, setFavorito] = useState(false);

  // useEffect
  useEffect(() => {
    document.title = `${props.titulo} - Likes: ${likes}`;
  }, [likes]);

  // funções
  function mostrarFilme() {
    window.open(props.link, "_blank");
  }

  function curtirFilme() {
    setLikes(likes + 1);
  }

  function favoritarFilme() {
    setFavorito(!favorito);
  }

  return (
    <div className="card">

      <img src={props.capa} alt={props.titulo} />

      <h2>{props.titulo}</h2>

      <p>
        <strong>Gênero:</strong> {props.genero}
      </p>

      <p>
        <strong>Ano:</strong> {props.ano}
      </p>

      <p>
        <strong>Nota:</strong> {props.nota}
      </p>

      <p>
        <strong>Curtidas:</strong> {likes}
      </p>

      <button onClick={mostrarFilme}>
        Ver Filme
      </button>

      <button onClick={curtirFilme}>
        Curtir 👍
      </button>

      <button onClick={favoritarFilme}>
        {favorito ? "Favoritado ⭐" : "Favoritar ☆"}
      </button>

    </div>
  );
}

export default CardFilme;