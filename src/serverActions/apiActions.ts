import { createServerFn } from "@tanstack/react-start";
import type { JokesData, Joke } from "../types";

  export const getJokesFromApi = createServerFn({
  method: "GET",
}).handler(async () => {
  const jokes = await fetch("https://api.chucknorris.io/jokes/random");
  return await jokes.json();
});
