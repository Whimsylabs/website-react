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
    <h2>終点を見極められたか、どう確かめますか？</h2>
    <p>指示薬の色が変わる理由を見事に説明したレポートを読んで、生成AIがどれだけ手伝ったのか気になったとします。一語一句を誰が書いたか分かっても、実技については疑問が残ります。その生徒は自分でコックを閉じるタイミングを判断できるでしょうか。</p>
    <p>最初にわずかに色がついたところで操作を止めます。フラスコを振り混ぜるとどうなるか予想してもらい、実際に試してもらいましょう。色が消えたら次に何をするか、その理由も尋ねます。予想と観察、そして判断を一緒に振り返ることができます。</p>
    <p>Alkouk と Khlaif は<a href="https://doi.org/10.3389/feduc.2024.1499495">大学教員を対象としたワークショップ</a>で、生成AIの普及を踏まえた評価方法の見直しを検討しました。授業づくりのヒントになりますが、個々の学校向けシミュレーションがどの技能を測れるかは別途検証が必要です。クリックの記録だけでは、誰が操作したかも、何を理解したかも分かりません。</p>
    <h2>授業で試せる5分間の活動</h2>
    <p>まず同じ結果だけを見せ、分かることと、まだ分からないことを一つずつ書いてもらいます。次にそれぞれのビュレットの扱い方を説明します。根拠となる操作を一つ挙げて、それぞれの生徒への講評を一文で書いてみましょう。</p>
    <p>記録が二回目の滴定の直前で途切れていたらどうでしょうか。測定を繰り返さなかったとは断定できません。評価を保留し、二回目の測定値について生徒に尋ねてみてください。</p>
    <h2>2回目の試行をどう評価しますか？</h2>
    <p>記録を開く前に、評価したい技能を書き出します。以下は教員同士で話し合うための例です。試験では各試験の採点基準に従ってください。</p>
    <ul>
      <li><strong>ビュレットの操作.</strong> 最後の数回の滴下に注目します。色が長く残るようになったとき、滴下の速度を落としましたか。最終的な体積しか分からない場合は判断を保留します。</li>
      <li><strong>判断の根拠.</strong> 生徒が最初の測定値に取り消し線を引きました。何を見てその値を除いたのでしょうか。最初の操作が不正確でも、理由の説明からデータを吟味する力が分かることがあります。</li>
      <li><strong>繰り返し精度.</strong> 各回の開始時と終了時の目盛りを尋ねます。滴定量を計算し、採用した値を比べましょう。別々の生徒の値が一致しても、一人ひとりが繰り返し同じ結果を出せるかは分かりません。</li>
    </ul>
    <figure className="blog-image">
      <img src="/images/grading dashboard3.jpg" alt="仮想実験の操作を3Dで再生した例" loading="lazy"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto', display: 'block', borderRadius: '8px' }} />
      <figcaption>どこで再生を止めて次の操作の理由を聞きますか。ウェビナーの告知に掲載した図です。</figcaption>
    </figure>
    <h2>次の試行につながる声かけ</h2>
    <p>「終点を過ぎたことに気づいてやり直したね。次はいつ一滴ずつに切り替えるか教えてね。何に注目しているかも見せてください」。その場でもう一度試してもらい、予想と違った点を聞いてみましょう。</p>
    <p>評価の前に全員が操作に慣れる時間を設けます。マウスの操作が難しい場合は、ペアの相手に指示を出してもらい、どこまで自分で判断したか記録します。実物のガラス製ビュレットを扱う手つきは、実験室で直接確かめましょう。</p>
    <figure className="blog-image">
      <img
        src="/images/grading dashboard2.jpg"
        alt="実験の評価を表示した教員用画面"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption>提案と操作記録や回答を照合し、非公開の下書きを保存して公開時期を決めます。</figcaption>
    </figure>
    <h2>現在、教員は何を確認できますか？</h2>
    <p>WhimsyLabsは教員に成績案を提示します。対応する実験では、操作記録に基づく判定に加え、AIが記述式の回答を採点することもあります。教員は提案を採用することも、項目別の点数や最終得点を変更してから生徒に公開することもできます。</p>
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
