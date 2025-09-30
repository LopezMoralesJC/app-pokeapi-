import { useState } from "react";

import AgregarElemento from "./componets/AgregarElemento";
import ItemPokemon from "./componets/ItemPokemon";

import "./App.css";
const pokemones = ["Pichu", "Pikachu", "Raichu"];

function App() {
  const [imagenes, setImagenes] = useState(pokemones);

  const AddPokemon = (item: string) => {
    setImagenes([item, ...imagenes]);
  };

  return (
    <>
      <div className="card">
        <AgregarElemento AddPokemon={AddPokemon} />
        <div className="contenedor-items">
          {imagenes.map((item) => (
            <ItemPokemon item={item} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
