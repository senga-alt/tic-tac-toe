import { PlayGame } from "@/components/play-game";
import { getGame } from "@/lib/contract";
import Link from "next/link";

type Params = Promise<{ gameId: string }>;

export default async function GamePage({ params }: { params: Params }) {
  const gameId = (await params).gameId;
  const game = await getGame(parseInt(gameId));
  if (!game) return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">❌</div>
        <h1 className="text-3xl font-bold text-red-400 mb-4">Game Not Found</h1>
        <p className="text-gray-400 mb-8">The game you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link 
          href="/"
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );

  return (
    <section className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-20">
      <div className="text-center mb-20">
        <div className="mb-8">
          <div className="text-5xl mb-4">⚔️</div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Game #{gameId}
          </h1>
        </div>
        <p className="text-xl text-gray-300">
          Play the game with your opponent
        </p>
      </div>

      <PlayGame game={game} />
    </section>
  );
}
