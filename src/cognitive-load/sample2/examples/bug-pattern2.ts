// スライド7の意図的な誤り。トトロで差がついたときだけ千と千尋を比較。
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
    } else if (totoro !== highestPriority.totoro) {
      isHigh = chihiro > highestPriority.chihiro;
    } else if (kiki !== highestPriority.kiki) {
      isHigh = kiki > highestPriority.kiki;
    } else if (mononoke !== highestPriority.mononoke) {
      isHigh = mononoke > highestPriority.mononoke;
    } else if (chihiro !== highestPriority.chihiro) {
      isHigh = chihiro > highestPriority.chihiro;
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
