import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { addJoke } from "../serverActions/jokesActions";

const CATEGORIES = ["General", "Frontend", "Backend", "JavaScript", "Python", "Java", "Hardware", "Database"];

export function JokeForm() {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("General");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question || !answer) {
      setError("Both question and answer are required");
      return;
    }
    if (isSubmitting) return;
    try {
      setIsSubmitting(true);
      setError(null);
      await addJoke({ data: { id: "", question, answer, category, votes: 0 } });
      setQuestion("");
      setAnswer("");
      setCategory("General");
      router.invalidate();
    } catch (error) {
      setError("Failed to add joke. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-xl font-bold mb-4 text-purple-600">➕ Add a New Joke</h2>
      {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>}
      <div className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Enter joke question"
          className="w-full p-3 border rounded-xl focus:ring focus:ring-purple-300 outline-none"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter joke answer"
          className="w-full p-3 border rounded-xl focus:ring focus:ring-purple-300 outline-none"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          required
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-3 border rounded-xl focus:ring focus:ring-purple-300 outline-none bg-white"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-xl py-3 disabled:opacity-50 transition"
        >
          {isSubmitting ? "Adding..." : "Add Joke 🚀"}
        </button>
      </div>
    </form>
  );
}