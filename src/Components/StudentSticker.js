import React, { useRef, useState } from 'react';

const cats = {
  circuits: '/images/cat_vr.png',
  'water-displacement': '/images/cat_brain.png',
  titration: '/images/cat_beaker.png',
  microscopy: '/images/cat_desktop.png',
};

// Draw on-device so students can keep the sticker without an account or upload.
function createSticker(cat, label) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 800;
  const ctx = canvas.getContext('2d');
  ctx.translate(400, 400);
  ctx.rotate(-0.08);
  ctx.lineJoin = 'round';
  for (let i = 0; i < 48; i++) {
    const angle = i * Math.PI / 24;
    const radius = i % 2 === 0 ? 375 : 348;
    ctx.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
  }
  ctx.closePath();
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
  ctx.fillStyle = '#201866';
  ctx.fill();
  ctx.drawImage(cat, -191, -272, 382, 382);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#a4f4ff';
  ctx.font = 'bold 58px sans-serif';
  ctx.fillText(label, 0, 147, 540);
  ctx.font = 'bold 37px sans-serif';
  ctx.fillStyle = '#e0c4ff';
  ctx.fillText('WhimsyLabs', 0, 220);
  return canvas.toDataURL('image/png');
}

export default function StudentSticker({ challenge, copy }) {
  const image = useRef(null);
  const [error, setError] = useState(false);

  async function save() {
    try {
      setError(false);
      await image.current.decode();
      const link = document.createElement('a');
      link.href = createSticker(image.current, copy.challenges[challenge].sticker);
      link.download = 'WhimsyCat-' + challenge + '.png';
      link.click();
    } catch {
      setError(true);
    }
  }

  return (
    <div className="student-earned">
      <img ref={image} src={cats[challenge]} width="82" height="82" alt="" role="presentation" />
      <div>
        <p role="status">{copy.unlocked}</p>
        <button type="button" onClick={save}>{copy.download} ↓</button>
        {error && <p role="alert">{copy.downloadError}</p>}
      </div>
    </div>
  );
}
