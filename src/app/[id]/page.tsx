"use client";

import { useQuery } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { GET_CHARACTER_BY_ID } from "@/lib/queries";
import { GetCharacterByIdQuery, GetCharacterByIdQueryVariables } from "@/gql/graphql";
import Image from "next/image";

const CharacterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data, loading, error } = useQuery<
    GetCharacterByIdQuery,
    GetCharacterByIdQueryVariables
  >(GET_CHARACTER_BY_ID, { variables: { id } });

  const character = data?.character;

  if (loading) return <p className="loading">Cargando...</p>;

  if (error)
    return (
      <div className="container">
        <div className="error"><strong>Error:</strong> {error.message}</div>
      </div>
    );

  if (!character) return <p className="loading">Personaje no encontrado.</p>;

  return (
    <div className="container">
      <div className="nav">
        <button onClick={() => router.push("/")}>← Volver</button>
      </div>

      <div className="detail-container">
        {character.image && (
          <Image
            src={character.image}
            alt={character.name ?? "character"}
            width={250}
            height={250}
            className="detail-image"
          />
        )}

        <div className="detail-info">
          <h1>{character.name}</h1>
          <p><strong>Estado:</strong> {character.status ?? "—"}</p>
          <p><strong>Especie:</strong> {character.species ?? "—"}</p>
          <p><strong>Género:</strong> {character.gender ?? "—"}</p>
          <p><strong>Origen:</strong> {character.origin?.name ?? "—"}</p>
          <p><strong>Ubicación:</strong> {character.location?.name ?? "—"}</p>
          <p><strong>Episodios:</strong> {character.episode.length}</p>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;
