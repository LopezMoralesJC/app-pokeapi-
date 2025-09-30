
import "../App.css";
import useFetchPokemonData from "../hooks/useFetchPokemonData";

const ItemPokemon = ({ item }: { item: string }) => {
  const { image, isLoading } = useFetchPokemonData(item);

  return (
    <>
      <div className="contenedor-item-count">
        {isLoading && <h1>Cargando...</h1>}
        <div className="contenedor-titulo">
          <p>{item}</p>
        </div>
        <div className="contenedor-image">
          <img src={image} alt={item} className="imagen" />
        </div>
      </div>
    </>
  );
};

export default ItemPokemon;
