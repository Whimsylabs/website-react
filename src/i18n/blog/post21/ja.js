import { labFigure } from '../../labFigure';
import React from "react";

export const title = "英国王立協会の学校向け共同研究助成 2027年";
export const description = "英国王立協会の共同研究助成は2027年2月に受付を再開します。生徒主体の研究計画、連携先、対象経費を確認しましょう。";
export const keywords = "Royal Society Partnership Grants, STEM, 英国王立協会の学校向け共同研究助成 2027年";

export const content = (
  <>
    <p>2026年の受付は11月30日に終了しました。2027年2月に再開し、締切は4月下旬、7月上旬、11月下旬の予定です。第1段階の締切も確認してください。</p>
    <p><a href="https://royalsociety.org/grants/partnership-grants/">王立協会の募集日程</a></p>
    <h2>生徒が調べられる問いとは？</h2>
    <p>校内で太陽光パネルを設置する場所を変えると、発電量はどう変わるでしょうか。画面で回路を試した後、校内で測定します。技術者と条件を相談し、学期を通して記録を集めます。</p>
    <div style={{ maxWidth: '700px', margin: '2rem auto' }}>
      <iframe
        src="https://www.youtube-nocookie.com/embed/fQdEVO7fmsI"
        title="WhimsyLabsの授業デモ" loading="lazy"
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: '8px' }}
        allowFullScreen
      />
    </div>
    {labFigure('lamps', 'ja')}

    <h2>連携先を決める</h2>
    <p>5～18歳の児童生徒が在籍する英国の学校などが申請します。条件を満たす現役の科学技術分野の専門家と連携し、生徒自身が1～6学期にわたって新しい研究を行います。</p>
    <p>上限は3,000ポンドで、主に研究に不可欠な機器が対象です。通常の運営費や連携先からの購入は対象外です。連携先は事業から商業的な利益を得られません。VR機器やソフトウェアの費用については王立協会に確認してください。</p>
    <ul>
      <li><a href="https://royalsociety.org/grants/partnership-grants/eligibility/">応募条件と対象経費</a></li>
      <li><a href="/jp/grants/royal-society/">学校向け計画ガイド</a></li>
    </ul>
  </>
);
