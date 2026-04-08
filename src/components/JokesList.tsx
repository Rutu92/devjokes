import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { voteJoke } from "../serverActions/jokesActions";
import type { Joke } from "../types/index.js";

interface JokesListProps {
  jokes: Joke[];
}

const CATEGORIES = ["All", "General", "Frontend", "Backend", "JavaScript", "Python", "Java", "Hardware", "Database"];

export function JokesList({ jokes }: JokesListProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [revealed, setRevealed] = useState<string[]>([]);

  // Joke of the day based on date
  const today = new Date().toDateString();
  const jokeOfDayIndex = today.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % jokes.length;
  const jokeOfDay = jokes[jokeOfDayIndex];

  const filtered = selectedCategory === "All"
    ? jokes
    : jokes.filter((j) => j.category === selectedCategory);

  const sorted = [...filtered].sort((a, b) => (b.votes || 0) - (a.votes || 0));

  const handleVote = async (id: string, direction: "up" | "down") => {
    await voteJoke({ data: { id, direction } });
    router.invalidate();
  };

  const toggleReveal = (id: string) => {
    setRevealed((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  if (!jokes || jokes.length === 0) {
    return <p className="text-gray-500 italic">No jokes found. Add some!</p>;
  }

  return (
    <div>
      {/* Joke of the Day */}
      {jokeOfDay && (
        <div className="mb-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-widest mb-2">🌟 Joke of the Day</p>
          <p className="font-bold text-xl mb-2">{jokeOfDay.question}</p>
          <p className="text-white/80 italic">{jokeOfDay.answer}</p>
          <span className="mt-3 inline-block bg-white/20 text-white text-xs px-3 py-1 rounded-full">{jokeOfDay.category}</span>
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              selectedCategory === cat
                ? "bg-purple-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-purple-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Jokes List */}
      <div className="space-y-4">
        {sorted.map((joke) => (
          <div key={joke.id} className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full font-medium">{joke.category}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => handleVote(joke.id, "up")} className="text-green-500 hover:scale-110 transition text-lg">👍</button>
                <span className="font-bold text-gray-700">{joke.votes || 0}</span>
                <button onClick={() => handleVote(joke.id, "down")} className="text-red-400 hover:scale-110 transition text-lg">👎</button>
              </div>
            </div>
            <p className="font-bold text-lg mb-2 text-gray-800">{joke.question}</p>
            <button
              onClick={() => toggleReveal(joke.id)}
              className="text-sm text-purple-500 hover:underline"
            >
              {revealed.includes(joke.id) ? "Hide answer 🙈" : "Reveal answer 😄"}
            </button>
            {revealed.includes(joke.id) && (
              <p className="mt-2 text-gray-600 italic border-l-4 border-purple-300 pl-3">{joke.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}