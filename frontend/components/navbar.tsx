"use client";

import { useStacks } from "@/hooks/use-stacks";
import { abbreviateAddress } from "@/lib/stx-utils";
import Link from "next/link";

export function Navbar() {
  const { userData, connectWallet, disconnectWallet } = useStacks();

  return (
    <nav className="bg-gray-800/95 backdrop-blur-md border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">🎲</span>
            </div>
            <span className="text-xl font-bold text-white">
              TicTacToe
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors font-medium">
              Home
            </Link>
            <Link href="/create" className="text-gray-300 hover:text-white transition-colors font-medium">
              Create Game
            </Link>
            <Link href="/stats" className="text-gray-300 hover:text-white transition-colors font-medium">
              My Stats
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {userData ? (
              <div className="flex items-center gap-3">
                <div className="bg-gray-700 border border-gray-600 rounded-xl px-4 py-2">
                  <span className="text-sm font-medium text-blue-400">
                    {abbreviateAddress(userData.profile.stxAddress.testnet)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={disconnectWallet}
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={connectWallet}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-2 rounded-xl font-medium text-sm transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
