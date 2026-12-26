export default {
  lang: "ja",
  title: "理科の授業改善に活用できる研究助成",
  intro: "仮想実験で練習すると、実物の器具を使った測定はどう変わるでしょうか。学校にある端末で、この問いを検証する計画を立ててみましょう。",
  details: [
    ["GIGAスクール端末", "学校や教育委員会が管理する端末で、授業中のブラウザの動作と通信状況を確認します。デジタル教材の購入手続きは端末整備の予算とは別に確認しましょう。"],
    ["パナソニック教育財団", "実践研究助成の「一般」には中学校や高等学校も応募できます。授業の課題、デジタル教材を用いた検証方法、研究成果の共有方法をまとめます。"],
    ["助成金の使途", "一般の応募要項には研究目的の達成に必要なICT機器やソフトウェアの導入が挙げられています。希望するライセンスや契約期間、購入手続きが対象になるか事前に確認してください。"],
  ],
  example: "水の体積の変化から石の体積を求める授業で、教員の実演を見る場合と仮想実験で練習する場合を比べます。同じ器具を使い、何人の生徒が自力で目盛りを読み取れたかを記録します。準備時間とクラス当たりの費用も比較しましょう。",
  sources: [
    ["募集案内・申請窓口", "https://www.pef.or.jp/school/grant/entry/"],
    ["一般の応募要項（PDF）", "https://www.pef.or.jp/wp-content/themes/panasonic_theme/dl/2027/oubo_ippan_shinsei_53rd.pdf"],
  ],
  apply: {
    form: {
      name: "お名前",
      namePlaceholder: "例：山田 太郎",
      school: "学校名・機関名",
      schoolPlaceholder: "例：○○市立△△中学校",
      email: "メールアドレス",
      emailPlaceholder: "例：yamada@school.ed.jp",
      role: "役職",
      rolePlaceholder: "例：理科主任、教頭",
      grantType: "ご検討中の助成金",
      grantTypeOptions: {
        select: "選択してください...",
        panasonic: "パナソニック教育財団",
        giga: "学校端末の利用",
        other: "その他・未定",
      },
      message: "ご質問・ご要望",
      messagePlaceholder: "導入をご検討の教科、生徒数、ご質問などがございましたらお聞かせください。",
      submit: "問い合わせる",
      sending: "送信中...",
      success: "ありがとうございます。 WhimsyLabsへのお問い合わせを受け付けました。",
      error: "送信に失敗しました。恐れ入りますが、inquiries@whimsylabs.ai まで直接ご連絡ください。"
    }
  }
};
