const CHAT_URL =
  "https://board-ensure-accompanied-domestic.trycloudflare.com/public/index.html";

export default function ChatPage() {
  return (
    <main className="page">
      <div className="card">
        <div className="h1">Chat</div>
        <p className="p">
          Embedded from: <span className="small">{CHAT_URL}</span>
        </p>
        <div className="row" style={{ marginTop: 10 }}>
          <a className="btn" href={CHAT_URL} target="_blank" rel="noreferrer">
            Open Chat in new tab
          </a>
        </div>
      </div>

      <div className="frameWrap">
        <iframe
          className="frame"
          src={CHAT_URL}
          title="Boardroom Chat"
          // allow some useful capabilities without going too permissive
          allow="clipboard-read; clipboard-write; fullscreen"
          referrerPolicy="no-referrer"
        />
      </div>

      <p className="small">
        If you see a blank frame, the chat site may be blocking iframes (CSP /
        X-Frame-Options). In that case use “Open Chat in new tab”.
      </p>
    </main>
  );
}
