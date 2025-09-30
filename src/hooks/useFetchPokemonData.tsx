import { useState, useEffect } from "react";
import getFetchPokemon from "../actions/getFetchPokemon";

const useFetchPokemonData = (item: string) => {
  const [image, setImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const getImage = async () => {
    const imagePokemon = await getFetchPokemon(item);
    setImage(imagePokemon);
    setIsLoading(false);
  };

  useEffect(() => {
    getImage();
  });

  return { image, isLoading };
};

export default useFetchPokemonData;
