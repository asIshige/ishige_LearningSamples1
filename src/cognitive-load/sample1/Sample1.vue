<template>
    <main class="page">
        <header class="page-header">
            <p class="technology">Vue.js / TypeScript</p>
            <h1>認知負荷の低減 ①</h1>
            <p>同じ結果を返す2つの実装を比較します。</p>
        </header>

        <section class="control-panel" aria-labelledby="execution-title">
            <div>
                <h2 id="execution-title">実行する順位</h2>
                <label for="rank">指定順位</label>
                <div class="controls">
                    <select id="rank" v-model="selectedRank">
                        <option v-for="rank in availableRanks" :key="rank" :value="rank">
                            {{ rank }}位
                        </option>
                        <option :value="7">7位（未登録）</option>
                    </select>

                    <button type="button" @click="runComparison">
                        実行
                    </button>
                </div>
            </div>
            <div class="execution-summary" role="status" aria-live="polite">
                <span>実行した順位：{{ executedRank }}位</span>
                <strong v-if="pattern1Result === pattern2Result" class="match">2つの戻り値は一致</strong>
                <strong v-else class="different">2つの戻り値は不一致</strong>
            </div>
        </section>

        <section class="data-section" aria-labelledby="data-title">
            <h2 id="data-title">国名一覧（countryNames）</h2>
            <p>順位は順不同です。実行した順位に該当する行を青色で示します。</p>
            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th scope="col">順位</th>
                            <th scope="col">国名</th>
                            <th scope="col">ローマ字</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="country in countryNames"
                            :key="country.rank"
                            :class="{ selected: country.rank === executedRank }"
                        >
                            <td>{{ country.rank }}</td>
                            <td>{{ country.country }}</td>
                            <td>{{ country.romaji }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <section class="comparison" aria-label="2つのパターンの比較">
            <article class="pattern pattern-1">
                <header>
                    <h2>パターン1：検索の指示を渡す</h2>
                    <p>コールバック関数を渡し、getRomaji() の中で検索を実行します。</p>
                </header>

                <div class="flow">
                    <span class="step search">検索の指示を渡す</span>
                    <span class="arrow" aria-hidden="true">↓</span>
                    <div class="combined">
                        <span class="step search">検索を実行</span>
                        <span class="arrow" aria-hidden="true">↓</span>
                        <span class="step extract">ローマ字を取り出す</span>
                    </div>
                </div>

                <div class="result">
                    <span>戻り値</span>
                    <output id="pattern1-result">{{ pattern1Result ?? "undefined" }}</output>
                </div>

                <h3>pattern1.ts</h3>
                <pre><code>{{ pattern1Source }}</code></pre>
            </article>

            <article class="pattern pattern-2">
                <header>
                    <h2>パターン2：検索結果を渡す</h2>
                    <p>検索を終えて結果を country に格納し、getRomaji() に渡します。</p>
                </header>

                <div class="flow">
                    <span class="step search">検索を実行</span>
                    <span class="arrow" aria-hidden="true">↓</span>
                    <div class="data-transfer">検索結果を変数に格納して渡す</div>
                    <span class="arrow" aria-hidden="true">↓</span>
                    <span class="step extract">ローマ字を取り出す</span>
                </div>

                <div class="result">
                    <span>戻り値</span>
                    <output id="pattern2-result">{{ pattern2Result ?? "undefined" }}</output>
                </div>

                <h3>pattern2.ts</h3>
                <pre><code>{{ pattern2Source }}</code></pre>
            </article>
        </section>

        <p class="takeaway">
            どちらも同じ結果を返しますが、パターン2では検索と取得を別々に考えられます。
        </p>
    </main>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { countryNames } from "./countryNames.ts";
import { convert as convertPattern1 } from "./pattern1.ts";
import { convert as convertPattern2 } from "./pattern2.ts";
import pattern1Source from "./pattern1.ts?raw";
import pattern2Source from "./pattern2.ts?raw";

const availableRanks = [1, 2, 3, 4, 5, 6];

const selectedRank = ref(3);
const executedRank = ref(3);
const pattern1Result = ref<string | undefined>();
const pattern2Result = ref<string | undefined>();

function runComparison(): void {
    const rank = selectedRank.value;
    const result1 = convertPattern1(rank);
    const result2 = convertPattern2(rank);

    executedRank.value = rank;
    pattern1Result.value = result1;
    pattern2Result.value = result2;
}

runComparison();
</script>
