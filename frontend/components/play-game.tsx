"use client";

import { Game, Move } from "@/lib/contract";
import { GameBoard } from "./game-board";
import { abbreviateAddress, explorerAddress, formatStx } from "@/lib/stx-utils";
import Link from "next/link";
import { useStacks } from "@/hooks/use-stacks";
import { useState } from "react";

interface PlayGameProps {
  game: Game;
}

export function PlayGame({ game }: PlayGameProps) {
  const { userData, handleJoinGame, handlePlayGame } = useStacks();
  const [board, setBoard] = useState(game.board);
  const [playedMoveIndex, setPlayedMoveIndex] = useState(-1);
  if (!userData) return null;

  const isPlayerOne =
    userData.profile.stxAddress.testnet === game["player-one"];
  const isPlayerTwo =
    userData.profile.stxAddress.testnet === game["player-two"];

  const isJoinable = game["player-two"] === null && !isPlayerOne;
  const isJoinedAlready = isPlayerOne || isPlayerTwo;
  const nextMove = game["is-player-one-turn"] ? Move.X : Move.O;
  const isMyTurn =
    (game["is-player-one-turn"] && isPlayerOne) ||
    (!game["is-player-one-turn"] && isPlayerTwo);
  const isGameOver = game.winner !== null;

  function onCellClick(index: number) {
    const tempBoard = [...game.board];
    tempBoard[index] = nextMove;
    setBoard(tempBoard);
    setPlayedMoveIndex(index);
  }

  return (
    <div className="flex flex-col gap-6 w-[420px] bg-gray-800/50 backdrop-blur border border-gray-700 rounded-2xl p-8 shadow-2xl">
      <div className="flex justify-center">
        <GameBoard
          board={board}
          onCellClick={onCellClick}
          nextMove={nextMove}
          cellClassName="size-32 text-6xl"
        />
      </div>

      <div className="space-y-4 bg-gray-700/30 rounded-xl p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-gray-300 font-medium">Bet Amount:</span>
          <span className="text-green-400 font-semibold">{formatStx(game["bet-amount"])} STX</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-gray-300 font-medium">Player One (X):</span>
          <Link
            href={explorerAddress(game["player-one"])}
            target="_blank"
            className="text-blue-400 hover:text-blue-300 hover:underline transition-colors"
          >
            {abbreviateAddress(game["player-one"])}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-gray-300 font-medium">Player Two (O):</span>
          {game["player-two"] ? (
            <Link
              href={explorerAddress(game["player-two"])}
              target="_blank"
              className="text-red-400 hover:text-red-300 hover:underline transition-colors"
            >
              {abbreviateAddress(game["player-two"])}
            </Link>
          ) : (
            <span className="text-gray-500">Waiting...</span>
          )}
        </div>

        {game["winner"] && (
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-600">
            <span className="text-gray-300 font-medium">Winner:</span>
            <Link
              href={explorerAddress(game["winner"])}
              target="_blank"
              className="text-yellow-400 hover:text-yellow-300 hover:underline font-semibold transition-colors"
            >
              {abbreviateAddress(game["winner"])} 🏆
            </Link>
          </div>
        )}
      </div>

      {isJoinable && (
        <button
          onClick={() => handleJoinGame(game.id, playedMoveIndex, nextMove)}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Join Game & Make Move
        </button>
      )}

      {isMyTurn && (
        <button
          onClick={() => handlePlayGame(game.id, playedMoveIndex, nextMove)}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Make Your Move
        </button>
      )}

      {isJoinedAlready && !isMyTurn && !isGameOver && (
        <div className="text-center py-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
          <div className="text-yellow-400 font-medium">⏳ Waiting for opponent to play...</div>
        </div>
      )}

      {isGameOver && (
        <div className="text-center py-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
          <div className="text-purple-400 font-medium">🎉 Game Complete!</div>
        </div>
      )}
    </div>
  );
}
