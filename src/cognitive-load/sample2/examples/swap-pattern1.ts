// スライド8。入力の並びを保ち、判定の順番だけを変更。
export function highestSales(salesData: readonly number[][]): number[] | null {
    let highest: number[] | null = null;
    let highestPriority = Array<number>(7).fill(-Infinity);

    for (const sales of salesData) {
        const priority = [0, 1, 5, 3, 4, 2, 6].map(index => sales[index]);

        const firstDifference = priority.findIndex(
            (value, index) => value !== highestPriority[index]
        );

        if (firstDifference >= 0 &&
            priority[firstDifference] > highestPriority[firstDifference]) {
            highest = sales;
            highestPriority = priority;
        }
    }

    return highest;
}
