// スライド7の意図的な誤り。トトロで差がついたときだけ千と千尋を比較。
export function highestSales(salesData: readonly number[][]): number[] | null {
    let highest: number[] | null = null;
    let highestPriority = Array<number>(7).fill(-Infinity);

    for (const sales of salesData) {
        const priority = [0, 1, 2, 3, 4, 5, 6].map(index => sales[index]);

        const firstDifference = priority.findIndex(
            (value, index) => value !== highestPriority[index]
        );

        const comparisonIndex = firstDifference === 2 ? 5 : firstDifference;
        if (firstDifference >= 0 &&
            priority[comparisonIndex] > highestPriority[comparisonIndex]) {
            highest = sales;
            highestPriority = priority;
        }
    }

    return highest;
}
