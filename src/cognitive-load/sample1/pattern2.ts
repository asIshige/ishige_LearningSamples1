import { countryNames } from "./countryNames.ts";
import type { CountryData } from "./countryNames.ts";

export function convert(rank: number): string | undefined {
    const country = countryNames.find((data) => data.rank === rank);

    return getRomaji(country);
}

function getRomaji(
    data: CountryData | undefined
): string | undefined {
    return data?.romaji;
}
