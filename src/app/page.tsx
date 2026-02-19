export default function Home() {
  return (
    <main className="page">
      <div className="card">
        <div className="h1">Boardroom</div>
        <p className="p">
          Use the tabs above. If you just deployed this and want to sanity-check
          the routes:
        </p>
        <div className="row" style={{ marginTop: 10 }}>
          <a className="btn btnPrimary" href="/chat/">
            Open Chat
          </a>
          <a className="btn" href="/control/">
            Open Control
          </a>
        </div>
        <p className="small" style={{ marginTop: 10 }}>
          Tip: If the Chat iframe is blocked by browser security headers, the
          Chat page includes a direct “Open in new tab” link.
        </p>
      </div>
    </main>
  );
}
