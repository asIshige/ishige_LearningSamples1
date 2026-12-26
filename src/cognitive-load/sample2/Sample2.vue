<template>
  <main>
    <header><strong>認知負荷の低減 ②</strong><span>Vue.js ＋ TypeScript</span></header>
    <h1>どの作品で、採用する年が決まった？</h1>
    <nav aria-label="比較する例">
      <button v-for="(item,i) in scenarios" :key="item.label" :aria-pressed="mode===i"
        @click="choose(i)">{{ item.label }}</button>
    </nav>
    <p>{{ scenario.description }}</p>
    <section>
      <div class="heading">
        <h2>DVD販売枚数 <small>学習用の架空データ・単位は枚</small></h2>
        <label>比較範囲
          <select v-model="all" @change="results=[]">
            <option :value="false">2025年と2026年</option>
            <option :value="true">全7年（2020〜2026年）</option>
          </select>
        </label>
      </div>
      <div class="scroll">
        <table>
          <thead><tr><th>作品名_公開年</th><th v-for="year in years" :key="year">{{ year }}</th></tr></thead>
          <tbody><tr v-for="(movie,i) in movies" :key="movie">
            <th>{{ movie }}</th>
            <td v-for="(column,j) in salesData" :key="j"
              :class="{muted:!all && j<5, active:results.length && i===scenario.row && j>=5,
                       chosen: i===scenario.row && results[0]===column}">
              {{ column[i].toLocaleString('ja-JP') }}
            </td>
          </tr></tbody>
        </table>
      </div>
      <div class="actions">
        <button class="run" @click="run">▶　両方を実行</button>
        <button @click="results=[]">結果を消す</button>
        <span role="status">{{ results.length ? scenario.reason : '実行すると、最後の比較に使った枚数を色で示します。' }}</span>
      </div>
    </section>
    <div class="pair">
      <article v-for="(path,i) in paths" :key="path">
        <h2>パターン{{ i+1 }}　{{ i ? '連想配列と条件分岐' : '配列と共通の比較処理' }}</h2>
        <div class="result" aria-live="polite">
          <b>{{ results[i] ? years[salesData.indexOf(results[i])]+'を採用' : '未実行' }}</b>
          <code v-if="results[i]">[{{ results[i].join(', ') }}]</code>
        </div>
        <p>{{ scenario.hints[i] }}</p>
        <small>src/cognitive-load/sample2/{{ path.slice(2) }}</small>
        <pre><code><span v-for="(line,n) in sources[path].trimEnd().split('\n')" :key="n" :class="{focus:scenario.focus[i].test(line)}"><i>{{ n+1 }}</i>{{ line }}</span></code></pre>
      </article>
    </div>
    <footer>関数が返すのは7作品の枚数だけです。画面では、返された列に対応する年も表示します。</footer>
  </main>
</template>

<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import { salesData } from './salesData'
import { movies, years } from './labels'
import type { highestSales } from './pattern1'

// 同じファイルから、実行用の関数と表示用のソースを読み込む。
const modules = import.meta.glob<{highestSales: typeof highestSales}>(
  ['./pattern*.ts', './examples/*.ts'], { eager: true })
const sources = import.meta.glob<string>(
  ['./pattern*.ts', './examples/*.ts'], { eager: true, query: '?raw', import: 'default' })

const scenarios = [
  {label:'通常の比較', prefix:'./', row:2,
   description:'上から順に比べ、初めて差がついた作品で枚数が多い年を残します。すべて同じなら先の年を残します。',
   reason:'トトロで初めて差がつき、10,200枚の2025年が残ります。',
   hints:['位置を表す「2」は、0から数えて3番目。上の一覧で作品名を確認します。','判定する行に totoro と書いてあるので、作品の位置を覚えずに済みます。'],
   focus:[/const priority =|priority\[firstDifference\]/,/isHigh = totoro/]},
  {label:'障害の再現',prefix:'./examples/bug-',row:5,
   description:'スライド7の例です。両方の関数に意図的な誤りがあります。どの作品を取り違えたか、色の付いた行を見比べてください。',
   reason:'トトロで差がついたのに、千と千尋の12,400枚で2026年を選んでしまいます。',
   hints:['2と5はそれぞれ何の作品でしょうか。配列の並びと照らし合わせます。','totoro の条件のすぐ下で chihiro の枚数を比べています。'],
   focus:[/comparisonIndex|const priority =/,/else if \(totoro|isHigh = chihiro/]},
  {label:'優先順位の変更',prefix:'./examples/swap-',row:5,
   description:'スライド8の例です。表は元の並びのまま、比較する順序だけを変更し、3番目のトトロと6番目の千と千尋を入れ替えます。',
   reason:'今回は千と千尋を先に比べるため、12,400枚の2026年が正解です。',
   hints:['比較順の添字を [0, 1, 5, 3, 4, 2, 6] に変更します。','作品の条件と判定をひと組ずつ移動します。'],
   focus:[/const priority =/,/else if \((totoro|chihiro)|isHigh = (totoro|chihiro)/]}
]
const mode = ref(0)
const all = ref(false)
const results = shallowRef<number[][]>([])
const scenario = computed(()=>scenarios[mode.value])
const paths = computed(()=>[1,2].map(i=>scenario.value.prefix+'pattern'+i+'.ts'))

function choose(index:number) {
  mode.value = index
  results.value = []
}

function run() {
  const input = all.value ? salesData : salesData.slice(5)
  results.value = paths.value.map(path=>modules[path].highestSales(input)!)
}
</script>
