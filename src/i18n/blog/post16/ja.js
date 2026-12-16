// Japanese - Post 16: Why Other Virtual Labs Fail
import React from "react";

export const title = "仮想実験室で物理シミュレーションを使う意味";
export const description = "2人の生徒が同じ滴定量を記録しました。仮想実験室で操作の順序と色の変化を見直し、それぞれの生徒にどんな問いを投げかけるかを考えます。";
export const keywords = [
  "仮想実験室の限界",
  "物理エンジンシミュレーション",
  "創発データ vs 定型データ",
  "高精度合成実験室",
  "STEMスキルギャップ",
  "アクティブラーニング技術"
];

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="/images/whimsylabssquare.jpg"
        alt="WhimsyLabsの仮想実験室：顕微鏡、pHメーター、ピペットポンプ、腎臓を載せた秤、ブンゼンバーナーで加熱されているビーカー、そして上から見守るWhimsyCat"
        style={{ width: '100%', maxWidth: '600px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        WhimsyLabsの物理エンジン駆動の仮想実験室環境
      </figcaption>
    </figure>

    <p>2人の滴定量はどちらも24.8 mLでした。一方の溶液は薄いピンク色、もう一方は濃いピンク色です。採点する前に、それぞれのどの場面を確認したいですか。</p>

    <h2>生徒にどの判断を任せるか</h2>

    <p>ビュレットの目盛りの読み方は実演で説明できます。流量をいつ落とし、いつ止めるかは、生徒自身が判断して練習する必要があります。事前に練習する操作と実験室で観察する技能を決めましょう（<a
        href="https://pubs.acs.org/doi/10.1021/acs.jchemed.2c00710"
        target="_blank"
        rel="noopener noreferrer"
      >
        Accettone et al., 2023
      </a>）。</p>

    <p>WhimsyLabsの自由実験では、生徒の操作に応じて結果が変わります。指示薬の色が変わり始めてもコックを開けたままにするとどうなるでしょうか。予想してから実際に試してもらいます。</p>

    <h2>同じ試料で2回試す</h2>

    <p>酸の試料とアルカリの濃度をそろえます。1回目は終点付近で数滴をまとめて加えます。2回目は1滴ずつ加え、その都度フラスコを振り混ぜます。色が変わった瞬間を再生し、何が見えたかを話し合います（<a
        href="https://link.springer.com/article/10.3758/s13423-012-0333-8"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sigrist et al., 2013
      </a>）。</p>

    <p>次に、教員用の設定で試料の濃度を変えます。開始条件が違っても比較できるのはどの部分でしょうか。</p>

    <h2>実際の操作を振り返る問い</h2>

    <p>「混ぜる前にコックを閉じましたね。1滴前で十分だったか、どうすれば確かめられますか」。観察した事実と次に変える操作、その効果を確かめる方法を説明してもらいます。</p>

    <p>滴定の一般論だけでは答えにくい問いです。操作記録は生徒と話し合う材料になりますが、回答の作成者や外部の支援の有無を断定することはできません。</p>

    <h2>実験台で確かめる</h2>

    <p>次の試行で変える操作を一つ選んでもらいます（<a
        href="https://www.tandfonline.com/doi/abs/10.1080/23735082.2015.1002195"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kapur, 2015
      </a>）。実際の実験室では、コックの調整、振り混ぜ、終点の判断を自分で行えるか確認します。</p>
    <h2>関連記事</h2>
    <ul>
      <li>
        <a href="/jp/blog/physicality-in-virtual-labs/">
          仮想実験室における物理性の重要性：従来のシミュレーションを超えて
        </a>
      </li>
      <li>
        <a href="/jp/blog/science-real-time-physics-simulations-virtual-labs/">
          仮想実験室におけるリアルタイム物理シミュレーションの科学
        </a>
      </li>
      <li>
        <a href="/jp/blog/sandbox-learning-revolution-stem-education/">
          サンドボックス学習革命：失敗する自由がSTEM教育に不可欠な理由
        </a>
      </li>
    </ul>

    <div className="references-section">
      <h3>参考文献</h3>
      <ul className="references-list">
        <li key="ref-1">
          Accettone, S. L., DeFrancesco, C., King, C. A., & Lariviere, M. K.
          (2023). Laboratory Skills Assignments as a Teaching Tool to Develop
          Undergraduate Chemistry Students' Conceptual Understanding of
          Practical Laboratory Skills.{" "}
          <em>Journal of Chemical Education, 100</em>
          (3), 1138-1148.
        </li>
        <li key="ref-2">
          Holmes, N. G., Wieman, C. E., & Bonn, D. A. (2015). Teaching critical
          thinking.{" "}
          <em>Proceedings of the National Academy of Sciences, 112</em>
          (36), 11199–11204.
        </li>
        <li key="ref-3">
          Kapur, M. (2015). Learning from productive failure.{" "}
          <em>Learning: Research and Practice, 1</em>(1), 51-65.
        </li>
        <li key="ref-4">
          Sigrist, R., Rauter, G., Riener, R., & Wolf, P. (2013). Augmented
          visual, auditory, haptic, and multimodal feedback in motor learning: A
          review. <em>Psychonomic Bulletin & Review, 20</em>, 21-53.
        </li>
      </ul>
    </div>
  </div>
);
