const getFetchPokemon = async ( item: string ) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${item}`;
  const response = await fetch(url);
  const data = await response.json();
  const {
    sprites: {
      other: {
        home: { front_default },
      },
    },
  } = data;
  console.log(front_default);
  return front_default;
};

export default getFetchPokemon;
