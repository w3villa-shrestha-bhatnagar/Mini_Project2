import React, { useEffect, useRef, useState } from 'react';

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
let onCredential;

export function GoogleSignIn({ onSuccess, loading }) {
  const container = useRef(null);
  const [error, setError] = useState('');

  useEffect(() => {
    onCredential = onSuccess;
    return () => { onCredential = undefined; };
  }, [onSuccess]);

  useEffect(() => {
    if (!clientId || /^(your_|placeholder_)/.test(clientId)) {
      setError('Google sign-in is not configured.');
      return;
    }
    const script = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    const fail = () => setError('Google sign-in could not load. Refresh the page to retry.');
    const timeout = setTimeout(fail, 15000);
    function render() {
      clearTimeout(timeout);
      try {
        const id = window.google.accounts.id;
        id.initialize({ client_id: clientId, callback: response => onCredential?.(response) });
        container.current.replaceChildren();
        id.renderButton(container.current, { size: 'large', text: 'continue_with', shape: 'pill' });
        setError('');
      } catch {
        fail();
      }
    }
    if (window.google?.accounts?.id) render();
    else {
      script?.addEventListener('load', render);
      script?.addEventListener('error', fail);
    }
    return () => {
      clearTimeout(timeout);
      script?.removeEventListener('load', render);
      script?.removeEventListener('error', fail);
    };
  }, []);

  return <>
    {error && <span role="alert">{error}</span>}
    <div ref={container} hidden={loading} style={{ alignSelf: 'center' }} />
  </>;
}
