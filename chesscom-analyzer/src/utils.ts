import type {Game} from "./types/chesscom.ts";
import type {PlayerColor, UserGame} from "./types/userGame.ts";

export const normalizeUsername = (username: string): string => {
    return username.toLowerCase().trim();
}

const toUserGame = (game: Game, username: string): UserGame => {

    const normalizedUsername = normalizeUsername(username);
    const normalizedWhiteUsername = normalizeUsername(game.white.username);
    const normalizedBlackUsername = normalizeUsername(game.black.username);


    let user;
    let opponent;
    let userColor: PlayerColor;
    let opponentColor: PlayerColor;

    if ( normalizedWhiteUsername === normalizedUsername ) {
        user = game.white;
        opponent = game.black;
        userColor = 'white';
        opponentColor = 'black';
    } else if ( normalizedBlackUsername === normalizedUsername ) {
        user = game.black;
        opponent = game.white;
        userColor = 'black';
        opponentColor = 'white';
    } else {
        throw new Error("No such player in this game.");
    }

    const outcome = user.result === 'win' ? 'win' : (opponent.result === 'win' ? 'loss' : 'draw');

    const endTime = new Date(game.end_time * 1000);

    return {
        user,
        opponent,
        userColor,
        opponentColor,
        outcome,
        url: game.url,
        timeClass: game.time_class,
        endTime,
    }
}

export const mapChessGames = (games: Game[], username: string): UserGame[] => {
    return games.filter(g => g.rules === 'chess').map(g => toUserGame(g, username));
}
