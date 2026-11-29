import type {Player, TimeClass} from "./chesscom.ts";

export type Outcome = 'win' | 'loss' | 'draw';

export type PlayerColor = 'white' | 'black';

export interface UserGame {
    user: Player;
    opponent: Player;
    userColor: PlayerColor;
    opponentColor: PlayerColor;
    outcome: Outcome;
    url: string;
    timeClass: TimeClass;
    endTime: Date;
}