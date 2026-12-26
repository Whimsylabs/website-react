import React from "react";

export const title = "AI時代の実験評価 | Pearsonウェビナー";
export const description = "2026年2月26日、マリサ・フレンチ博士はPearsonのImmersive Practitioners’ Communityウェビナーで、VRを使った理科実験の評価について講演しました。同じ滴定量でも異なる操作に注目し、記録から技能を評価する授業例を紹介します。";
export const keywords = [
  "Pearsonウェビナー",
  "VR評価",
  "没入型学習",
  "AI耐性評価",
  "プロセス重視評価",
  "理科教育",
  "仮想実験室"
];

export const content = (
  <>
    <p>{description}</p>
    <h2>同じ滴定量なら、操作も同じでしょうか？</h2>
    <p>一人は色が変わり始めたところで一滴ずつ加えました。もう一人は終点を過ぎたことに気づき、滴定をやり直しました。どちらも記録は24.6 mLです。精度や、やり直した理由について、どんな質問をしますか。</p>
    <p>Pearsonは生成AIと評価に関する研究を紹介しました。私たちは仮想実験室での判断の流れから何が分かるかを考えました。この滴定は授業用の例です。 <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era">形成的評価とAIに関するPearsonの研究 ↗</a></p>
    <h2>授業で試せる5分間の活動</h2>
    <p>まず同じ結果だけを見せ、分かることと、まだ分からないことを一つずつ書いてもらいます。次にそれぞれのビュレットの扱い方を説明します。根拠となる操作を一つ挙げて、それぞれの生徒への講評を一文で書いてみましょう。</p>
    <p>記録が二回目の滴定の直前で途切れていたらどうでしょうか。測定を繰り返さなかったとは断定できません。評価を保留し、二回目の測定値について生徒に尋ねてみてください。</p>
    <figure className="blog-image">
      <img
        src="/images/grading dashboard2.jpg"
        alt="実験の評価を表示した教員用画面"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption>提案と操作記録や回答を照合し、非公開の下書きを保存して公開時期を決めます。</figcaption>
    </figure>
    <h2>現在、教員は何を確認できますか？</h2>
    <p>対応する試験では、実験の採点ルールが記録に基づいて得点を提案します。AIは講評の下書きを作成できます。教員は根拠を確認し、点数と講評を修正して公開を決めます。</p>
    <p><a href="/jp/ai-grading/">実験の採点を教員が確認する方法 →</a></p>
    <h2>二重採点ですか？</h2>
    <p>二重採点では通常、二人の採点者が同じ答案を評価します。WhimsyLabsでは教員が自動採点の提案と根拠を確認して最終評価を決めます。</p>
    <p><a href="https://le.ac.uk/policies/regulations/senate-regulations/senate-regulation-7">レスター大学の採点ガイド</a></p>
    <p><a href="https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-why-technical-capability-fairness-and-transparency-all-matter/">重要な試験の採点で人の判断を求める理由（Ofqual） ↗</a></p>
    <div className="references-section">
      <h3>参考文献</h3>
      <ul className="references-list">
        <li key="ref-1">
          Alkouk, W.A., & Khlaif, Z.N. (2024). AI-resistant assessments in higher education: practical insights from faculty training workshops.
          <em> Frontiers in Education</em>, 9, 1499495.
          <a href="https://doi.org/10.3389/feduc.2024.1499495" target="_blank" rel="noopener noreferrer"> https://doi.org/10.3389/feduc.2024.1499495</a>
        </li>
        <li key="ref-2">
          Pearson (2025). Assessment Evolved: Redefining Formative Assessment in a Generative AI Era.
          <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era" target="_blank" rel="noopener noreferrer"> Pearson Insights</a>
        </li>
      </ul>
    </div>
  </>
);
