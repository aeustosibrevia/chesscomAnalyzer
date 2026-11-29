function ArchivesList(props) {

    const { archives, fetchGames, username } = props

    return (
        <div className="archivesListContainer">
            <h1>{archives.length > 0 ? `Months when ${username} was playing` : ""}</h1>
            {archives.map((url) => (
                <button type="button" key={url} onClick={() => fetchGames(url, username)}>{url}</button>
            ))}
        </div>
    )
}

export default ArchivesList