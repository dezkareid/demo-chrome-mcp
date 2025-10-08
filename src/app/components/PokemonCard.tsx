'use client';

import styles from "../page.module.css";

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

export default function PokemonCard({ poke }: { poke: Pokemon }) {
  return (
    <article 
      className={styles.pokemonCard}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${poke.name}, Pokemon #${poke.id.toString().padStart(3, '0')}, types: ${poke.types.map(t => t.type.name).join(', ')}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          alert(`You selected ${poke.name}!`);
        }
      }}
      onClick={() => alert(`You selected ${poke.name}!`)}
    >
      <img 
        src={poke.sprites.other['official-artwork'].front_default}
        alt={`${poke.name} - Pokemon #${poke.id.toString().padStart(3, '0')}`}
        className={styles.pokemonImage}
        width="250"
        height="250"
        loading={poke.id <= 6 ? "eager" : "lazy"}
        fetchPriority={poke.id === 1 ? "high" : "low"}
        decoding="async"
      />
      <div className={styles.pokemonInfo}>
        <h2 className={styles.pokemonName}>{poke.name}</h2>
        <div className={styles.pokemonId}>#{poke.id.toString().padStart(3, '0')}</div>
        <div className={styles.pokemonTypes} aria-label={`Pokemon types: ${poke.types.map(t => t.type.name).join(', ')}`}>
          {poke.types.map((type) => (
            <span key={type.type.name} className={`${styles.typeTag} ${styles[type.type.name]}`}>
              {type.type.name}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}