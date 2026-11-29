import type {ArchivesResponse, Game, GamesResponse} from "../types/chesscom.ts";
import {normalizeUsername} from "../utils.ts";

const BASE = 'https://api.chess.com/pub/player';

export class ApiError extends Error {
    readonly statusCode: number;
    constructor(message: string, status: number) {
        super(message);
        this.name = 'ApiError';
        this.statusCode = status;
    }
}

const fetchJson = async <T>(url: string, errorMessage: string): Promise<T> => {
    const res = await fetch(url);

    if(!res.ok) {
        throw new ApiError(errorMessage, res.status);
    }

    return await res.json() as T;
}

export const getArchiveUrls = async (username: string): Promise<string[]> => {
    const normalizedUsername = normalizeUsername(username);
    const url = `${BASE}/${encodeURIComponent(normalizedUsername)}/games/archives`;

    const data = await fetchJson<ArchivesResponse>(url, "Failed to fetch archives");

    return data.archives;
}

export const getMonthGames = async (url: string): Promise<Game[]> => {
    const data = await fetchJson<GamesResponse>(url, "Failed to fetch games");

    return data.games;
}
