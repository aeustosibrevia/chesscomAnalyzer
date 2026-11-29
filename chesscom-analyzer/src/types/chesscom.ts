export type Result = 'win' | 'checkmated' | 'resigned' | 'bughousepartnerlose' | 'kingofthehill' | 'threecheck'
    | 'abandoned' | 'lose' | 'timeout' | 'agreed' | 'repetition' | 'stalemate' | '50move' | 'insufficient'  | 'timevsinsufficient';

export type TimeClass = 'daily' | 'rapid' | 'blitz' | 'bullet';

export type Rules = 'chess' | 'chess960' | 'bughouse' | 'kingofthehill' | 'threecheck' | 'crazyhouse';


export interface Player {
    username: string;
    rating: number;
    result: Result;
}

export interface Game {
    url: string;
    pgn: string;
    end_time: number;
    white: Player;
    black: Player;
    time_class: TimeClass;
    rules: Rules;
}

export interface GamesResponse {
    games: Game[];
}

export interface ArchivesResponse {
    archives: string[];
}
