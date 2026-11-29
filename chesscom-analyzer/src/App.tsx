import SearchForm from './components/SearchForm'
import ArchivesList from './components/ArchivesList.tsx'
import {useState} from "react";
import {getArchiveUrls, getMonthGames} from "./api/api.ts";
import GamesList from "./components/GamesList.tsx";
import {mapChessGames} from "./utils.ts";
import type {UserGame} from "./types/userGame.ts";

function App() {

  const [archives, setArchives] = useState<string[]>([]);
  const [games, setGames] = useState<UserGame[]>([]);
  const [username, setUsername] = useState('');

  async function fetchArchives(username: string) {
      const res = await getArchiveUrls(username);
      setArchives(res);
  }

  async function fetchGames(url: string, username: string) {
      const chessGames = await getMonthGames(url);
      const res = mapChessGames(chessGames, username);
      setArchives([]);
      setGames(res);
      console.log(res);
  }

  return (
    <>
      <SearchForm fetchArchives={fetchArchives} username={username} setUsername={setUsername} />
      <ArchivesList archives={archives} fetchGames={fetchGames} username={username} />
      <GamesList games={games} username={username} />
    </>
  )
}

export default App
