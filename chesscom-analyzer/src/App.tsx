import SearchForm from './components/SearchForm'
import {useEffect, useState} from "react";
import {getArchiveUrls} from "./api/api.ts";

function App() {

  const [archives, setArchives] = useState<string[]>([]);

  async function fetchArchives(username: string) {
      const res = await getArchiveUrls(username);
      setArchives(res);
  }

    useEffect(() => {
        console.log(archives);
    }, [archives]);

  return (
    <>
      <SearchForm fetchArchives={fetchArchives}/>
      <List archives={archives} setArchives={setArchives} />
    </>
  )
}

export default App
