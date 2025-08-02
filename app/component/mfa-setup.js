"use client";
import { useEffect, useState } from 'react';

export default function MFASetup() {
  const [qr, setQr] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/api/mfa/setup/', { credentials: 'include' });
    fetch('http://localhost:8000/api/mfa/qr/', { credentials: 'include' })
      .then(res => res.blob())
      .then(blob => setQr(URL.createObjectURL(blob)));
  }, []);

  return (
    <div>
      <h2>Scan this QR Code</h2>
      {qr && <img src={qr} alt="MFA QR" />}
    </div>
  );
}