import { labFigure } from '../../labFigure';
import React from "react";

export const title = "英国の学校向けAI支援と4,900万ポンドの内訳";
export const description = "4,900万ポンドは学校の通信環境とAI開発に関する複数の投資の合計です。理科の授業で予算を検討する際の確認点を紹介します。";
export const keywords = [
  "英国AI教育資金2026",
  "政府EdTech投資",
  "英国の学校でのAI",
  "TechFirstプログラム",
  "AI採点ツール",
  "教育技術助成金"
];

export const content = (
  <div>
    <p>4,900万ポンドは複数の発表の合計です。学校がAI利用料を一括で申請できる助成制度ではありません。</p>
    <h2>通信環境と開発</h2>
    <p>英国政府は学校の通信環境に4,500万ポンドを投じると発表しました。それ以前の事業では教育データに300万ポンド、開発者の支援に100万ポンドが充てられました。</p>
    <ul>
      <li><a href="https://www.gov.uk/government/news/no-child-left-behind-in-plans-to-narrow-the-digital-divide-in-education">Department for Education · £45m</a></li>
      <li><a href="https://www.gov.uk/government/speeches/minister-morgans-geis-speech">Department for Education · £3m + £1m</a></li>
    </ul>
    <p><a href="https://www.gov.uk/government/publications/skills-england-annual-skills-report-and-sectoral-skills-needs-assessments-2026/skills-england-annual-skills-report-2026">TechFirst</a> はデジタル技能の育成を支援します。購入前に対象活動、申請資格、調達条件を予算担当者と確認してください。</p>
    <h2>理科の授業で比較する</h2>
    <p>滴定の手技を従来の方法で評価する場合と実験の再生を使う場合で、生徒数をそろえて所要時間、費用、助言の内容を比較します。</p>
    <p><a href="/jp/grants/">学校向け資金調達ガイド</a></p>

    {labFigure('replay', 'ja')}

    <h2>関連記事</h2>
    <ul>
      <li>
        <a href="/jp/blog/ai-assessment-crisis-solution/">
          AI評価：テクノロジーが採点危機にどう対処しているか
        </a>
      </li>
      <li>
        <a href="/jp/blog/ai-science-tutor-classroom-what-works/">
          教室でのAI科学チューター：実際に何が機能するか？
        </a>
      </li>
      <li>
        <a href="/jp/blog/premium-science-education-accessible-grants/">
          学校で仮想実験室を試すための予算の立て方
        </a>
      </li>
    </ul>
  </div>
);
