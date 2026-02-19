import { ControlClient } from "./ui";

export default function ControlPage() {
  return (
    <main className="page">
      <div className="card">
        <div className="h1">Mission Control</div>
        <p className="p">
          V1 includes a To-do list and an Approvals queue. Data is stored in your
          browser (localStorage) for now.
        </p>
        <p className="small" style={{ marginTop: 8 }}>
          Later we can add shared persistence (Cloudflare D1/KV) + Cloudflare
          Access for authentication.
        </p>
      </div>

      <ControlClient />
    </main>
  );
}
