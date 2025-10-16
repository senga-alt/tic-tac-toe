"use client";

import { Game } from "@/lib/contract";
import Link from "next/link";
import { GameBoard } from "./game-board";
import { useStacks } from "@/hooks/use-stacks";
import { useMemo } from "react";
import { formatStx } from "@/lib/stx-utils";

export function GamesList({ games }: { games: Game[] }) {
  const { userData } = useStacks();

  // User Games are games in which the user is a player
  // and a winner has not been decided yet
  const userGames = useMemo(() => {
    if (!userData) return [];
    const userAddress = userData.profile.stxAddress.testnet;
    const filteredGames = games.filter(
      (game) =>
        (game["player-one"] === userAddress ||
          game["player-two"] === userAddress) &&
        game.winner === null
    );
    return filteredGames;
  }, [userData, games]);

  // Joinable games are games in which there still isn't a second player
  // and also the currently logged in user is not the creator of the game
  const joinableGames = useMemo(() => {
    if (!userData) return [];
    const userAddress = userData.profile.stxAddress.testnet;

    return games.filter(
      (game) =>
        game.winner === null &&
        game["player-one"] !== userAddress &&
        game["player-two"] === null
    );
  }, [games, userData]);

  // Ended games are games in which the winner has been decided
  const endedGames = useMemo(() => {
    return games.filter((game) => game.winner !== null);
  }, [games]);

  return (
    <div className="w-full max-w-4xl space-y-12">
      {userData ? (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-white">Active Games</h2>
          {userGames.length === 0 ? (
            <div className="text-center py-12 border border-gray-700 bg-gray-800/50 backdrop-blur rounded-xl">
              <p className="text-gray-300 mb-4">
                You haven&apos;t joined any games yet
              </p>
              <Link
                href="/create"
                className="rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-6 py-3 text-sm font-medium text-white transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Create New Game
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-8 max-w-7xl overflow-y-scroll">
              {userGames.map((game, index) => (
                <Link
                  key={`your-game-${index}`}
                  href={`/game/${game.id}`}
                  className="shrink-0 flex flex-col gap-3 border border-gray-600 p-4 rounded-xl bg-gray-800/50 backdrop-blur w-fit hover:bg-gray-700/50 transition-all duration-200"
                >
                  <GameBoard
                    key={index}
                    board={game.board}
                    cellClassName="size-8 text-xl"
                  />
                  <div className="text-md px-2 py-1 bg-green-600/20 text-green-400 rounded text-center w-full font-medium">
                    {formatStx(game["bet-amount"])} STX
                  </div>
                  <div className="text-md px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-center w-full font-medium">
                    Next Turn: {game["is-player-one-turn"] ? "X" : "O"}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      ) : null}

      <div>
        <h2 className="text-2xl font-bold mb-6 text-white">Joinable Games</h2>
        {joinableGames.length === 0 ? (
          <div className="text-center py-12 border border-gray-700 bg-gray-800/50 backdrop-blur rounded-xl">
            <p className="text-gray-300 mb-4">
              No joinable games found. Do you want to create a new one?
            </p>
            <Link
              href="/create"
              className="rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-6 py-3 text-sm font-medium text-white transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Create New Game
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-8 max-w-7xl overflow-y-scroll">
            {joinableGames.map((game, index) => (
              <Link
                key={`joinable-game-${index}`}
                href={`/game/${game.id}`}
                className="shrink-0 flex flex-col gap-3 border border-gray-600 p-4 rounded-xl bg-gray-800/50 backdrop-blur w-fit hover:bg-gray-700/50 transition-all duration-200"
              >
                <GameBoard
                  key={index}
                  board={game.board}
                  cellClassName="size-8 text-xl"
                />
                <div className="text-md px-2 py-1 bg-green-600/20 text-green-400 rounded text-center w-full font-medium">
                  {formatStx(game["bet-amount"])} STX
                </div>
                <div className="text-md px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-center w-full font-medium">
                  Next Turn: {game["is-player-one-turn"] ? "X" : "O"}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 text-white">Ended Games</h2>
        {endedGames.length === 0 ? (
          <div className="text-center py-12 border border-gray-700 bg-gray-800/50 backdrop-blur rounded-xl">
            <p className="text-gray-300 mb-4">
              No ended games yet. Do you want to create a new one?
            </p>
            <Link
              href="/create"
              className="rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-6 py-3 text-sm font-medium text-white transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Create New Game
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-8 max-w-7xl overflow-y-scroll">
            {endedGames.map((game, index) => (
              <Link
                key={`ended-game-${index}`}
                href={`/game/${game.id}`}
                className="shrink-0 flex flex-col gap-3 border border-gray-600 p-4 rounded-xl bg-gray-800/50 backdrop-blur w-fit hover:bg-gray-700/50 transition-all duration-200"
              >
                <GameBoard
                  key={index}
                  board={game.board}
                  cellClassName="size-8 text-xl"
                />
                <div className="text-md px-2 py-1 bg-green-600/20 text-green-400 rounded text-center w-full font-medium">
                  {formatStx(game["bet-amount"])} STX
                </div>
                <div className="text-md px-2 py-1 bg-purple-600/20 text-purple-400 rounded text-center w-full font-medium">
                  Winner: {game["is-player-one-turn"] ? "O" : "X"}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
