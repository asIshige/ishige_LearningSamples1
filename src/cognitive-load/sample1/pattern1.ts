import { countryNames } from "./countryNames.ts";
import type { CountryData } from "./countryNames.ts";

export function convert(rank: number): string | undefined {
    return getRomaji(
        () => countryNames.find((data) => data.rank === rank)
    );
}

function getRomaji(
    callback: () => CountryData | undefined
): string | undefined {
    const data = callback();

    return data?.romaji;
}
