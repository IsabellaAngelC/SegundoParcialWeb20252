import { useNavigate } from "react-router-dom";

const FavoriteComments = () => {
    const navigate = useNavigate();
  return (
    <div>
        <h1>Bienvenido a tu página de favoritos</h1>
        <button onClick={() => navigate('/')}>Regresar</button>
    </div>
  );
};

export default FavoriteComments;