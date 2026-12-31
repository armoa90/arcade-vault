import { notFound } from "next/navigation";

import GamePlayer from "@/components/GamePlayer";
import { GAMES } from "@/lib/games";

export function generateStaticParams() {
  return GAMES.map(({ id }) => ({ id }));
}

export default async function PlayPage({ params }: PageProps<"/games/[id]/play">) {
  const { id } = await params;
  const game = GAMES.find((g) => g.id === id);
  if (!game) notFound();

  return <GamePlayer game={game} />;
}
