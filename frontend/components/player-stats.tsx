"use client";

import { useEffect, useState } from "react";
import { useStacks } from "@/hooks/use-stacks";
import { getPlayerStats, getPlayerGameHistory, getGame, PlayerStats, Game } from "@/lib/contract";
import { formatStx, abbreviateAddress, explorerAddress } from "@/lib/stx-utils";
import Link from "next/link";

interface PlayerStatsProps {
  playerAddress?: string;
}

export function PlayerStatsComponent({ playerAddress }: PlayerStatsProps) {
  const { userData } = useStacks();
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const [gameHistory, setGameHistory] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Use the provided address or the current user's address
  const targetAddress = playerAddress || userData?.profile?.stxAddress?.testnet;

  useEffect(() => {
    if (!targetAddress) {
      setLoading(false);
      return;
    }

    async function fetchPlayerData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch player statistics
        const playerStats = await getPlayerStats(targetAddress);
        setStats(playerStats);

        // Fetch player's game history
        const gameIds = await getPlayerGameHistory(targetAddress);
        
        // Fetch detailed game data for each game ID
        const games: Game[] = [];
        for (const gameId of gameIds) {
          const game = await getGame(gameId);
          if (game) {
            games.push(game);
          }
        }
        
        // Sort games by ID (newest first)
        games.sort((a, b) => b.id - a.id);
        setGameHistory(games);
      } catch (err) {
        console.error("Error fetching player data:", err);
        setError("Failed to load player statistics");
      } finally {
        setLoading(false);
      }
    }

    fetchPlayerData();
  }, [targetAddress]);

  if (!targetAddress) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-700 p-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center">
            <span className="text-4xl">�</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Wallet Not Connected</h3>
          <p className="text-gray-300">Please connect your wallet to view your statistics</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-700 p-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-4xl">📊</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Loading Statistics</h3>
          <p className="text-gray-300">Fetching your game data from the blockchain...</p>
          <div className="flex justify-center mt-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-red-500/20 p-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-red-800 to-red-700 rounded-full flex items-center justify-center">
            <span className="text-4xl">⚠️</span>
          </div>
          <h3 className="text-2xl font-bold text-red-400 mb-2">Error Loading Data</h3>
          <p className="text-red-300 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-700 p-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center">
            <span className="text-4xl">📭</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">No Statistics Available</h3>
          <p className="text-gray-300">Start playing some games to see your stats!</p>
        </div>
      </div>
    );
  }

  const winRate = stats["games-played"] > 0 ? (stats["games-won"] / stats["games-played"]) * 100 : 0;
  const netStxGain = stats["total-stx-earned"] - stats["total-stx-wagered"];

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            🏆 Player Dashboard
          </h1>
          <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-700 p-6 inline-block">
            <div className="flex items-center justify-center gap-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300 font-medium">Wallet Address:</span>
              <Link
                href={explorerAddress(targetAddress)}
                target="_blank"
                className="font-mono text-blue-400 hover:text-blue-300 transition-colors duration-200 font-semibold bg-gray-700 px-3 py-1 rounded-lg hover:bg-gray-600"
              >
                {abbreviateAddress(targetAddress)}
              </Link>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative p-6 text-center text-white">
              <div className="text-3xl mb-2">🎮</div>
              <div className="text-3xl font-bold mb-1">{stats["games-played"]}</div>
              <div className="text-blue-100 font-medium">Games Played</div>
            </div>
          </div>
          
          <div className="group relative overflow-hidden bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative p-6 text-center text-white">
              <div className="text-3xl mb-2">🏆</div>
              <div className="text-3xl font-bold mb-1">{stats["games-won"]}</div>
              <div className="text-emerald-100 font-medium">Games Won</div>
            </div>
          </div>
          
          <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative p-6 text-center text-white">
              <div className="text-3xl mb-2">📊</div>
              <div className="text-3xl font-bold mb-1">{winRate.toFixed(1)}%</div>
              <div className="text-purple-100 font-medium">Win Rate</div>
            </div>
          </div>
          
          <div className={`group relative overflow-hidden bg-gradient-to-br ${netStxGain >= 0 ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative p-6 text-center text-white">
              <div className="text-3xl mb-2">{netStxGain >= 0 ? '💰' : '📉'}</div>
              <div className="text-3xl font-bold mb-1">
                {netStxGain >= 0 ? '+' : ''}{formatStx(Math.abs(netStxGain))} STX
              </div>
              <div className={`${netStxGain >= 0 ? 'text-green-100' : 'text-red-100'} font-medium`}>Net Gain/Loss</div>
            </div>
          </div>
        </div>

        {/* Financial Summary */}
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-700 p-8 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">💳</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Financial Summary</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-gray-700 to-gray-600 rounded-xl p-6 border border-gray-600">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 font-medium mb-1">Total Wagered</p>
                  <p className="text-2xl font-bold text-white">{formatStx(stats["total-stx-wagered"])} STX</p>
                </div>
                <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center">
                  <span className="text-blue-400 text-xl">📤</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-800 to-green-700 rounded-xl p-6 border border-green-600">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-300 font-medium mb-1">Total Earned</p>
                  <p className="text-2xl font-bold text-green-100">{formatStx(stats["total-stx-earned"])} STX</p>
                </div>
                <div className="w-12 h-12 bg-green-600/30 rounded-full flex items-center justify-center">
                  <span className="text-green-400 text-xl">📥</span>
                </div>
              </div>
            </div>
            
            <div className={`bg-gradient-to-br ${netStxGain >= 0 ? 'from-green-800 to-green-700 border-green-600' : 'from-red-800 to-red-700 border-red-600'} rounded-xl p-6 border`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`${netStxGain >= 0 ? 'text-green-300' : 'text-red-300'} font-medium mb-1`}>Net Result</p>
                  <p className={`text-2xl font-bold ${netStxGain >= 0 ? 'text-green-100' : 'text-red-100'}`}>
                    {netStxGain >= 0 ? '+' : ''}{formatStx(Math.abs(netStxGain))} STX
                  </p>
                </div>
                <div className={`w-12 h-12 ${netStxGain >= 0 ? 'bg-green-600/30' : 'bg-red-600/30'} rounded-full flex items-center justify-center`}>
                  <span className={`${netStxGain >= 0 ? 'text-green-400' : 'text-red-400'} text-xl`}>
                    {netStxGain >= 0 ? '📈' : '📉'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Game History */}
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-700 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">📋</span>
            </div>
            <h3 className="text-2xl font-bold text-white">
              Game History
              <span className="ml-2 text-lg font-normal text-gray-400">
                ({gameHistory.length} games)
              </span>
            </h3>
          </div>
          
          {gameHistory.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center">
                <span className="text-4xl text-gray-400">🎲</span>
              </div>
              <p className="text-gray-300 text-lg font-medium">No games played yet</p>
              <p className="text-gray-500 text-sm mt-1">Start playing to see your game history!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {gameHistory.slice(0, 10).map((game) => {
                const isPlayerOne = game["player-one"] === targetAddress;
                const isWinner = game.winner === targetAddress;
                const gameStatus = game.winner 
                  ? (isWinner ? "Won" : "Lost")
                  : game["player-two"] 
                  ? "In Progress" 
                  : "Waiting for Player";

                return (
                  <Link
                    key={game.id}
                    href={`/game/${game.id}`}
                    className="group block bg-gradient-to-r from-gray-700 to-gray-600 border border-gray-600 rounded-xl p-6 hover:shadow-lg hover:border-blue-500 transition-all duration-300 transform hover:scale-102"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg ${
                          isPlayerOne ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-red-500 to-red-600'
                        }`}>
                          {isPlayerOne ? 'X' : 'O'}
                        </div>
                        <div>
                          <div className="font-bold text-white text-lg">Game #{game.id}</div>
                          <div className="flex items-center gap-4 text-sm text-gray-300">
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                              Bet: {formatStx(game["bet-amount"])} STX
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                              vs {game["player-two"] 
                                ? abbreviateAddress(isPlayerOne ? game["player-two"] : game["player-one"])
                                : "Waiting for opponent"
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                          gameStatus === "Won" ? "bg-green-800 text-green-200" :
                          gameStatus === "Lost" ? "bg-red-800 text-red-200" :
                          gameStatus === "In Progress" ? "bg-blue-800 text-blue-200" :
                          "bg-gray-600 text-gray-300"
                        }`}>
                          <span className={`w-2 h-2 rounded-full ${
                            gameStatus === "Won" ? "bg-green-400" :
                            gameStatus === "Lost" ? "bg-red-400" :
                            gameStatus === "In Progress" ? "bg-blue-400" :
                            "bg-gray-400"
                          }`}></span>
                          {gameStatus}
                        </div>
                        {gameStatus === "Won" && (
                          <div className="text-sm text-green-400 font-semibold mt-1">
                            +{formatStx(game["bet-amount"] * 2)} STX
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
              
              {gameHistory.length > 10 && (
                <div className="text-center py-4">
                  <div className="inline-flex items-center gap-2 text-sm text-gray-400 bg-gray-700 px-4 py-2 rounded-full">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></span>
                    Showing latest 10 games of {gameHistory.length} total
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}