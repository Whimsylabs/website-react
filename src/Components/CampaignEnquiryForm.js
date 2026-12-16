import React, { useEffect, useState } from 'react';

// Static pages cannot handle a native submission. Until React attaches the
// campaign's Web3Forms handler, offer email without collecting any details.
export default function CampaignEnquiryForm({ className, onSubmit, children }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  if (!ready) {
    return (
      <div className={className}>
        <a href="mailto:inquiries@whimsylabs.ai">inquiries@whimsylabs.ai</a>
      </div>
    );
  }
  return <form className={className} method="post" onSubmit={onSubmit}>{children}</form>;
}
