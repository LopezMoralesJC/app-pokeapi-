import { useState } from "react";
import "../App.css";

interface AgregarItemProps {
  AddPokemon: (nombre: string) => void;
}

const AgregarElemento = ({ AddPokemon }: AgregarItemProps) => {
  const [value, setValue] = useState("");
  return (
    <>
      <div className="contenedor-logos">
        <h1>Pokemon</h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            AddPokemon(value);
            setValue("");
          }}
        >
          <input
            type="text"
            placeholder="Agregar pokemon"
            onChange={(event) => {
              setValue(event.target.value);
            }}
            value={value}
          />
        </form>
        <p className="read-the-docs">Agregar un nuevo elemento a la lista</p>
      </div>
    </>
  );
};

export default AgregarElemento;
