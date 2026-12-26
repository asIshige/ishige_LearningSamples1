export const lessons = [
    {
        id: 'structure',
        label: '構造化',
        title: '画面の機能をどう分ける？',
        description: 'メンバー・作業・課題を管理する同じ画面を、単一ファイル、機能単位、責務単位の3通りで比較します。',
        icon: 'M3 3h18v5H3z M3 12h7v9H3z M14 12h7v9h-7z'
    },
    {
        id: 'coupling',
        label: '疎結合',
        title: '敬称をなくすと、どこが変わる？',
        description: '氏名を追加して、親が持つデータと一覧の表示を確認します。密結合と疎結合で修正箇所がどう変わるか見てみましょう。',
        icon: 'M10 14l4-4 M8 11l-3 3a4 4 0 0 0 5 6l4-4 M16 13l3-3a4 4 0 0 0-5-6l-4 4'
    },
    {
        id: 'countries',
        label: '認知負荷①',
        title: '国名を検索するのはいつ？',
        description: '順位を選び、国名のローマ字を取得します。検索処理を渡す場合と、検索結果を渡す場合の実行順を追います。',
        icon: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M7 8h6 M7 12h4'
    },
    {
        id: 'sales',
        label: '認知負荷②',
        title: 'どの作品で採用年が決まる？',
        description: 'DVD販売枚数の比較を実行します。障害の再現と優先順位の変更を通して、原因や修正箇所の探しやすさを比べます。',
        icon: 'M3 20h18 M5 16V9h3v7z M11 16V3h3v13z M17 16v-5h3v5z'
    }
] as const
