function GamesList(props) {
    const { games, username } = props;
    return (
        <div className="gamesListContainer">
            <h1>{games.length > 0 ? `${username} Games for this month` : ""}</h1>
            {games.map(game => (
                <div key={game.url} className="gameCard">
                    <p>{game.user.username} ({game.userColor}, {game.user.rating}) VS {game.opponent.username} ({game.opponentColor}, {game.opponent.rating})</p>
                    <p>Date: {game.endTime.toLocaleDateString()}</p>
                    <p>Time Control: {game.timeClass}</p>
                    <p>Game Result: {game.outcome}</p>
                    <a href={game.url}>Game Link</a>
                </div>
            ))}
        </div>

    )
}

export default GamesList;