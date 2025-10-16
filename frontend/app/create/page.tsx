"use client";

import { GameBoard } from "@/components/game-board";
import { useStacks } from "@/hooks/use-stacks";
import { EMPTY_BOARD, Move } from "@/lib/contract";
import { formatStx, parseStx } from "@/lib/stx-utils";
import { useState } from "react";

export default function CreateGame() {
  const { stxBalance, userData, connectWallet, handleCreateGame } = useStacks();

  const [betAmount, setBetAmount] = useState(0);
  // When creating a new game, the initial board is entirely empty
  const [board, setBoard] = useState(EMPTY_BOARD);

  function onCellClick(index: number) {
    // Update the board to be the empty board + the move played by the user
    // Since this is inside 'Create Game', the user's move is the very first move and therefore always an X
    const tempBoard = [...EMPTY_BOARD];
    tempBoard[index] = Move.X;
    setBoard(tempBoard);
  }

  async function onCreateGame() {
    // Find the moveIndex (i.e. the cell) where the user played their move
    const moveIndex = board.findIndex((cell) => cell !== Move.EMPTY);
    const move = Move.X;
    // Trigger the onchain transaction popup
    await handleCreateGame(parseStx(betAmount), moveIndex, move);
  }

  return (
    <section className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-20">
      <div className="text-center mb-20">
        <div className="mb-8">
          <div className="text-5xl mb-4">🎯</div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Create Game
          </h1>
        </div>
        <p className="text-xl text-gray-300">
          Make a bet and play your first move
        </p>
      </div>

      <div className="flex flex-col gap-6 w-[420px] bg-gray-800/50 backdrop-blur border border-gray-700 rounded-2xl p-8 shadow-2xl">
        <div className="flex justify-center">
          <GameBoard
            board={board}
            onCellClick={onCellClick}
            nextMove={Move.X}
            cellClassName="size-32 text-6xl"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-300">Bet Amount (STX)</label>
          <div className="flex items-center gap-3 w-full">
            <input
              type="number"
              className="flex-1 rounded-lg bg-gray-700/50 border border-gray-600 px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
              placeholder="Enter STX amount"
              value={betAmount || ""}
              onChange={(e) => {
                setBetAmount(parseInt(e.target.value) || 0);
              }}
            />
            <button
              type="button"
              className="text-sm px-4 py-3 cursor-pointer hover:bg-gray-600 bg-gray-700 border border-gray-600 rounded-lg font-medium text-gray-200 transition-all duration-200"
              onClick={() => {
                setBetAmount(formatStx(stxBalance));
              }}
            >
              Max
            </button>
          </div>
          {betAmount > 0 && (
            <p className="text-sm text-gray-400">
              You are betting {betAmount} STX on this game
            </p>
          )}
        </div>

        {userData ? (
          <button
            type="button"
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            onClick={onCreateGame}
            disabled={betAmount <= 0 || !board.some(cell => cell !== Move.EMPTY)}
          >
            Create Game & Make First Move
          </button>
        ) : (
          <button
            type="button"
            onClick={connectWallet}
            className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Connect Wallet
          </button>
        )}
      </div>
    </section>
  );
}
