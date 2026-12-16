import React from "react";

export default function PilotDiscussion({ prefix }) {
  return (
    <>
      <h2>Which procedure would you like to rehearse?</h2>
      <p className={prefix + "-lede"}>
        Ufi VocTech Trust is funding the development of SafeLab with employers.
        Tell us where a new starter needs the most practice. We can use that
        example to explore whether a pilot would suit your site.
      </p>
      <div className={prefix + "-deal"}>
        <div className={prefix + "-deal-col"}>
          <h3>Bring one example</h3>
          <ul>
            <li>Which decision should a trainee be able to make?</li>
            <li>What equipment do they use?</li>
            <li>What would a supervisor look for on the replay?</li>
          </ul>
        </div>
        <div className={prefix + "-deal-col"}>
          <h3>Agree the scope together</h3>
          <ul>
            <li>Which parts of the procedure we can simulate</li>
            <li>Staff time, devices, support and any costs</li>
            <li>How to review results and who can see them</li>
          </ul>
        </div>
      </div>
    </>
  );
}
