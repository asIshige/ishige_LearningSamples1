// スライド8。入力の並びを保ち、判定の順番だけを変更。
export function highestSales(salesData: readonly number[][]): number[] | null {
  let highest: number[] | null = null;
  let highestPriority = {
    nausicaa: -Infinity, laputa: -Infinity, totoro: -Infinity, kiki: -Infinity,
    mononoke: -Infinity, chihiro: -Infinity, howl: -Infinity
  };
  for (const sales of salesData) {
    const [nausicaa, laputa, totoro, kiki, mononoke, chihiro, howl] = sales;
    let isHigh = false;
    if (nausicaa !== highestPriority.nausicaa) {
      isHigh = nausicaa > highestPriority.nausicaa;
    } else if (laputa !== highestPriority.laputa) {
      isHigh = laputa > highestPriority.laputa;
    } else if (chihiro !== highestPriority.chihiro) {
      isHigh = chihiro > highestPriority.chihiro;
    } else if (kiki !== highestPriority.kiki) {
      isHigh = kiki > highestPriority.kiki;
    } else if (mononoke !== highestPriority.mononoke) {
      isHigh = mononoke > highestPriority.mononoke;
    } else if (totoro !== highestPriority.totoro) {
      isHigh = totoro > highestPriority.totoro;
    } else {
      isHigh = howl > highestPriority.howl;
    }
    if (isHigh) {
      highest = sales;
      highestPriority = { nausicaa, laputa, totoro, kiki, mononoke, chihiro, howl };
    }
  }
  return highest;
}
