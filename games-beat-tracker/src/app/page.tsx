"use client";

import { useState } from "react";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

interface Game {
  id: string;
  title: string;
  cover: string;
  platform: string;
  genre: string;
  rating?: number;
  completedAt?: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"search" | "completed">("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [completedGames, setCompletedGames] = useState<Game[]>([
    {
      id: "1",
      title: "The Legend of Zelda: Breath of the Wild",
      cover:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop",
      platform: "Nintendo Switch",
      genre: "Action-Adventure",
      rating: 5,
      completedAt: "2024-01-15",
    },
    {
      id: "2",
      title: "Red Dead Redemption 2",
      cover:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop",
      platform: "PlayStation 4",
      genre: "Action-Adventure",
      rating: 5,
      completedAt: "2023-12-20",
    },
  ]);

  const [searchResults, setSearchResults] = useState<Game[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // Simulate API call - in a real app, this would call a game database API
    setTimeout(() => {
      const mockResults: Game[] = [
        {
          id: "3",
          title: "Elden Ring",
          cover:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop",
          platform: "PC",
          genre: "Action RPG",
        },
        {
          id: "4",
          title: "God of War Ragnarök",
          cover:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop",
          platform: "PlayStation 5",
          genre: "Action-Adventure",
        },
        {
          id: "5",
          title: "Cyberpunk 2077",
          cover:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=400&fit=crop",
          platform: "PC",
          genre: "RPG",
        },
      ];
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 1000);
  };

  const addToCompleted = (game: Game) => {
    const completedGame: Game = {
      ...game,
      completedAt: new Date().toISOString().split("T")[0],
      rating: 0,
    };
    setCompletedGames([...completedGames, completedGame]);
    setSearchResults([]);
    setSearchQuery("");
  };

  const removeFromCompleted = (gameId: string) => {
    setCompletedGames(completedGames.filter((game) => game.id !== gameId));
  };

  const updateRating = (gameId: string, rating: number) => {
    setCompletedGames(
      completedGames.map((game) =>
        game.id === gameId ? { ...game, rating } : game
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <CheckCircleIcon className="h-8 w-8 text-green-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">
                GamesBeat Tracker
              </h1>
            </div>
            <div className="text-sm text-gray-500">
              {completedGames.length} games completed
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Menu */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Menu</h2>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("search")}
              className={`px-6 py-3 text-sm font-medium rounded-md transition-colors flex items-center gap-2 ${
                activeTab === "search"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
              Search for Games
            </button>
            <button
              onClick={() => setActiveTab("completed")}
              className={`px-6 py-3 text-sm font-medium rounded-md transition-colors flex items-center gap-2 ${
                activeTab === "completed"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <CheckCircleIcon className="h-5 w-5" />
              Completed Games ({completedGames.length})
            </button>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Search for Games
          </h2>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for games..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSearching ? (
                <>
                  <ClockIcon className="h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <MagnifyingGlassIcon className="h-4 w-4" />
                  Search
                </>
              )}
            </button>
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="mt-6">
              <h3 className="text-md font-medium text-gray-900 mb-3">
                Search Results
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults.map((game) => (
                  <div
                    key={game.id}
                    className="bg-gray-50 rounded-lg p-4 border"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={game.cover}
                        alt={game.title}
                        className="w-16 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {game.title}
                        </h4>
                        <p className="text-sm text-gray-600">{game.platform}</p>
                        <p className="text-sm text-gray-500">{game.genre}</p>
                        <button
                          onClick={() => addToCompleted(game)}
                          className="mt-2 px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 flex items-center gap-1"
                        >
                          <PlusIcon className="h-3 w-3" />
                          Add to Completed
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Completed Games Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Your Completed Games
          </h2>
          {completedGames.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircleIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                No games completed yet. Use the search above to find and add
                games!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedGames.map((game) => (
                <div key={game.id} className="bg-gray-50 rounded-lg p-4 border">
                  <div className="flex items-start gap-3">
                    <img
                      src={game.cover}
                      alt={game.title}
                      className="w-20 h-24 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">
                        {game.title}
                      </h4>
                      <p className="text-sm text-gray-600">{game.platform}</p>
                      <p className="text-sm text-gray-500">{game.genre}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        Completed: {game.completedAt}
                      </p>

                      {/* Rating */}
                      <div className="mt-3">
                        <label className="text-xs text-gray-600">Rating:</label>
                        <div className="flex gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => updateRating(game.id, star)}
                              className={`text-lg ${
                                star <= (game.rating || 0)
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              } hover:text-yellow-400`}
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCompleted(game.id)}
                        className="mt-3 px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
