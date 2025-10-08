import styles from "./page.module.css";
import PokemonCard from "./components/PokemonCard";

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
      <header className={styles.stickyHeader} role="banner">
        <h1 className={styles.title}>Pokemon Collection</h1>
        <div className={styles.subtitle}>Gotta catch 'em all!</div>
        <div className={styles.searchBar} role="search">
          <label htmlFor="pokemon-search" className={styles.searchLabel}>Search Pokemon:</label>
          <input 
            type="text" 
            id="pokemon-search"
            placeholder="Search Pokemon..." 
            className={styles.searchInput}
            aria-label="Search for Pokemon by name"
          />
        </div>
      </header>
      
      <main className={styles.pokemonGrid} role="main" aria-label="Pokemon collection grid">
        {pokemon.map((poke) => (
          <PokemonCard key={poke.id} poke={poke} />
        ))}
      </main>
      
      <footer className={styles.footer} role="contentinfo">
        <div className={styles.footerText}>© 2024 Pokemon Demo - All rights reserved</div>
      </footer>
    </div>
  );
}
