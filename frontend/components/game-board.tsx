"use client";

import { Move } from "@/lib/contract";

type GameBoardProps = {
  board: Move[];
  onCellClick?: (index: number) => void;
  cellClassName?: string;
  nextMove?: Move;
};

export function GameBoard({
  board,
  onCellClick,
  nextMove,
  cellClassName,
}: GameBoardProps) {
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="grid grid-cols-3 gap-2">
        {board.map((cell, index) => (
          <div
            key={index}
            className={
              "border-2 border-gray-500 bg-gray-800/30 rounded-lg flex items-center justify-center font-bold group cursor-pointer hover:border-gray-400 hover:bg-gray-700/30 transition-all duration-200 " +
              cellClassName
            }
            onClick={() => onCellClick?.(index)}
          >
            {cell === Move.EMPTY ? (
              <span className="hidden group-hover:block text-gray-400 opacity-50">
                {nextMove === Move.X ? "X" : nextMove === Move.O ? "O" : ""}
              </span>
            ) : (
              <span className={cell === Move.X ? "text-blue-400" : "text-red-400"}>
                {cell === Move.X ? "X" : cell === Move.O ? "O" : ""}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
