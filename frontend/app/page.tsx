import { GamesList } from "@/components/games-list";
import { getAllGames } from "@/lib/contract";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const games = await getAllGames();

  return (
    <section className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-20">
      <div className="text-center mb-20">
        <div className="mb-8">
          <div className="text-6xl mb-4">🎲</div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Tic Tac Toe
          </h1>
        </div>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Play 1v1 Tic Tac Toe on the Stacks blockchain with STX wagering
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link
            href="/create"
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Create New Game
          </Link>
          <Link
            href="/stats"
            className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            View My Stats
          </Link>
        </div>
      </div>

      <GamesList games={games} />
    </section>
  );
}
