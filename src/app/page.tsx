"use client";

import { useQuery } from "@apollo/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GET_CHARACTERS } from "@/lib/queries";
import { GetCharactersQuery, GetCharactersQueryVariables } from "@/gql/graphql";
import Image from "next/image";

const Characters = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);

  const { data, loading, error } = useQuery<
    GetCharactersQuery,
    GetCharactersQueryVariables
  >(GET_CHARACTERS, { variables: { page } });

  const info = data?.characters?.info;
  const results = data?.characters?.results;

  return (
    <div className="container">
      <h1>Rick &amp; Morty</h1>

      {loading && <p className="loading">Cargando...</p>}

      {error && (
        <div className="error">
          <strong>Error:</strong> {error.message}
        </div>
      )}

      <div className="character-list">
        {results?.map((character) => {
          if (!character) return null;
          return (
            <div
              key={character.id}
              className="character-card"
              onClick={() => router.push(`/${character.id}`)}
            >
              {character.image && (
                <Image
                  src={character.image}
                  alt={character.name ?? "character"}
                  width={200}
                  height={200}
                  style={{ width: "100%", height: "auto", borderRadius: "8px" }}
                />
              )}
              <h3>{character.name}</h3>
              <p>{character.status ?? "Unknown"}</p>
              <p>{character.species}</p>
            </div>
          );
        })}
      </div>

      {info && (
        <div className="pagination">
          <button disabled={!info.prev} onClick={() => setPage((p) => p - 1)}>
            ← Anterior
          </button>
          <span>Página {page} de {info.pages ?? "?"}</span>
          <button disabled={!info.next} onClick={() => setPage((p) => p + 1)}>
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
};

export default Characters;
