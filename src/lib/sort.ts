import type { Cafe } from "../types/models";

export type SortBy = "rating" | "name";

export function sortCafes(cafes: Cafe[], sortBy: SortBy): Cafe[] {
    return [...cafes].sort((a, b) => {
        if (sortBy === "rating") return b.rating - a.rating;
        return a.name.localeCompare(b.name);
    });
}
