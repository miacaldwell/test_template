window.addEventListener('error', () => {
  const root = document.getElementById('root');
  if (root && !root.children.length) {
    root.innerHTML = `
      <style>
        .efl-btn { transition: background .15s; cursor: pointer; font-family: Montserrat, sans-serif }
        .efl-primary:hover { background: rgba(255,255,255,.85) !important }
        .efl-secondary:hover { background: rgba(255,255,255,.2) !important }
      </style>
      <div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#002c35,#2d7093);font-family:Montserrat,sans-serif;z-index:9999">
        <div style="max-width:28rem;width:100%;margin:0 1rem;text-align:center;display:flex;flex-direction:column;align-items:center;gap:1.5rem">
          <div style="width:5rem;height:5rem;border-radius:9999px;background:#fee2e2;display:inline-flex;align-items:center;justify-content:center">
            <svg width="40" height="40" fill="#dc2626" viewBox="0 0 16 16">
              <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
            </svg>
          </div>
          <div>
            <h1 style="font-size:1.5rem;font-weight:700;color:white;margin:0 0 .5rem">Something went wrong</h1>
            <p style="color:rgba(255,255,255,.8);margin:0;font-size:.9375rem;line-height:1.5">The application failed to load. Please try refreshing the page.</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:.75rem;width:100%;max-width:20rem">
            <button class="efl-btn efl-primary" onclick="location.reload()" style="padding:.75rem 1.5rem;border-radius:9999px;background:white;color:#002c35;font-weight:600;border:none;font-size:.9375rem;box-shadow:0 4px 14px rgba(0,0,0,.15)">Reload Page</button>
            <button class="efl-btn efl-secondary" onclick="location.href='/'" style="padding:.75rem 1.5rem;border-radius:9999px;background:rgba(255,255,255,.1);color:white;font-weight:500;border:1px solid rgba(255,255,255,.2);font-size:.9375rem">Go Home</button>
          </div>
        </div>
      </div>`;
  }
});
