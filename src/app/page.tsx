import styles from "./page.module.css";

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      }
    }
  };
  types: Array<{
    type: {
      name: string;
    }
  }>;
}

async function fetchPokemon(): Promise<Pokemon[]> {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
    const data = await response.json();
    
    const pokemonDetails = await Promise.all(
      data.results.map(async (poke: any) => {
        const detailResponse = await fetch(poke.url);
        return detailResponse.json();
      })
    );
    
    return pokemonDetails;
  } catch (error) {
    console.error('Failed to fetch Pokemon:', error);
    return [];
  }
}

export default async function Home() {
  const pokemon = await fetchPokemon();

  return (
    <div className={styles.container}>
      <div className={styles.stickyHeader}>
        <h1 className={styles.title}>Pokemon Collection</h1>
        <div className={styles.subtitle}>Gotta catch 'em all!</div>
        <div className={styles.searchBar}>
          <input type="text" placeholder="Search Pokemon..." className={styles.searchInput} />
        </div>
      </div>
      
      <div className={styles.pokemonGrid}>
        {pokemon.map((poke) => (
          <div key={poke.id} className={styles.pokemonCard}>
            <img 
              src={poke.sprites.other['official-artwork'].front_default}
              className={styles.pokemonImage}
              width="300"
              height="300"
            />
            <div className={styles.pokemonInfo}>
              <div className={styles.pokemonName}>{poke.name}</div>
              <div className={styles.pokemonId}>#{poke.id.toString().padStart(3, '0')}</div>
              <div className={styles.pokemonTypes}>
                {poke.types.map((type) => (
                  <span key={type.type.name} className={`${styles.typeTag} ${styles[type.type.name]}`}>
                    {type.type.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.footer}>
        <div className={styles.footerText}>© 2024 Pokemon Demo - All rights reserved</div>
      </div>
    </div>
  );
}
