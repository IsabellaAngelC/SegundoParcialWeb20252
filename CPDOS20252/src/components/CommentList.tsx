import { useNavigate } from "react-router-dom";

const CommentList = () => {
      const navigate = useNavigate();
  return (
    <div>
        <h1>Lista de comentarios</h1>
        <h2>Hice lo que pude profe le juro que hice de todo un poquito</h2>
        <p>Hola aqui dejo un botón que navega a la página de favoritos para demostrar que sí estudié el react router</p>
        <button onClick={() => navigate('/favorites')}>Mi lista de favoritos</button>
    </div>
  )
};

export default CommentList;