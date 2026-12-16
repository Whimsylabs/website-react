import React from "react";

export const title = "学校で仮想実験室を試すための予算の立て方";
export const description = "理科の授業1回にかかる費用を見積もり、学校予算と助成金の違いを確認します。仮想実験室のライセンスを導入する判断材料を授業で集める方法を紹介します。";
export const keywords = [
  "科学教育資金",
  "学校助成金",
  "アクセシブルな教育技術",
  "プレミアムEdTech",
  "WhimsyLabs助成金",
  "教育の公平性"
];

export const content = (
  <>
    <figure className="blog-image">
      <img
        src="/images/kids_judge_bett.png"
        alt="様々な学校の生徒がWhimsyLabs仮想科学ラボを使用している様子"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        助成金を通じてアクセス可能になるプレミアム科学教育技術
      </figcaption>
    </figure>

    <p>初めての滴定の前に、ビュレットの追加購入、補習、仮想実験のどれが役立つでしょうか。練習の機会が少ない生徒から考えてみます。背景資料として<a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer">NFERの報告書</a>を参照してください。</p>

    <h2>授業1回の費用を見積もる</h2>

    <p>1クラスで試してみましょう。家庭でパソコンを使えない生徒には学校で使える時間を確保します。準備や採点の時間を記録し、来学期も同じ授業ができるかを相談します（<a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer">教育技術の研究</a>）。</p>

    <p>人数に応じた見積もりを依頼します。WhimsyLabsの全プランにデスクトップ版と授業用VRが含まれ、現在はパソコンで宿題に取り組めます。機器の購入、清掃、保管、人件費、更新費は分けて計上します。</p>

    <h2>予算の対象を確認する</h2>

    <p>学校全体のライセンスは予算担当者に相談します。助成金には個別の条件があります。研究計画を示し、申請前に各経費を確認しましょう。</p>

    <p>英国の<a href="/blog/royal-society-partnership-grants-vr-science-labs/">英国王立協会の学校向け共同研究助成 2027年</a>はSTEM専門家との探究活動を支援します。この助成金で連携先から製品を購入することはできません。ソフトウェアの計上や連携先の選定前に規定を確認してください。</p>

    <h2>導入の判断材料を集める</h2>

    <p>同じ酸の試料で2回滴定します。終点付近で流量を落とし、なぜそこで止めたか説明してもらいます。WhimsyLabsで記録を一緒に見直し、採点案と教員の評価基準を比べます。</p>

    <p>実際の実験でも自力でコックを調整し、色の変化を判断できましたか。<a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer">シミュレーションの研究</a>を参考に、誰が助けを必要としたか、授業のどこを改善するか記録します。</p>

    <h2>判断する時期を決める</h2>

    <p>生徒が使う前に個人情報保護担当者と確認します。結果を検討する人と更新を決める人を定めます。助成が1年で終わる場合、次の授業にはいくら必要でしょうか。</p>

    <p><a href="/jp/grants/">学校資金ガイド</a>で締切と対象外経費を確認し、不明点は助成団体に書面で問い合わせましょう。</p>

    <div className="references-section">
      <h3>参考文献</h3>
      <ul className="references-list">
        <li key="ref-1">
          Finkelstein, N. D., Adams, W. K., Keller, C. J., Kohl, P. B., Perkins, K. K., Podolefsky, N. S., & Reid, S. (2010). When learning about the real world is better done virtually: A study of substituting computer simulations for laboratory equipment.
          <em> Physical Review Special Topics - Physics Education Research</em>, 6(1), 020108.
          <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1103/PhysRevSTPER.6.020108</a>
        </li>
        <li key="ref-2">
          National Foundation for Educational Research. (2019). Science Education in Schools.
          <a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer"> https://www.nfer.ac.uk/publications/science-education-2019/</a>
        </li>
        <li key="ref-3">
          Srisawasdi, N., & Panjaburee, P. (2020). Implementation of Game-transformed Inquiry-based Learning to Promote the Understanding of and Motivation to Learn Chemistry.
          <em> Journal of Science Education and Technology</em>, 29, 152-164.
          <a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1007/s10956-020-09862-4</a>
        </li>
      </ul>
    </div>

    <h2>関連記事</h2>
    <ul>
      <li><a href="/blog/royal-society-partnership-grants-vr-science-labs/">英国王立協会の学校向け共同研究助成 2027年</a></li>
      <li><a href="/jp/blog/virtual-labs-vs-physical-labs-cost-benefit-analysis/">仮想ラボ vs 物理ラボ：本当のコスト比較</a></li>
      <li><a href="/jp/blog/whimsycat-ai-tutor-transforming-science-education/">WhimsyCatに会おう：科学を本当に理解するAIチューター</a></li>
      <li><a href="/jp/blog/edtech-vendor-security-questions-powerschool/">EdTechベンダーに聞くべきデータセキュリティに関する10の質問</a></li>
    </ul>
  </>
);
