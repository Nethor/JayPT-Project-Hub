"use client";

import { useEffect, useMemo, useState } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
};

type Approval = {
  id: string;
  title: string;
  details?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  decidedAt?: string;
};

const LS_TODOS = "jaypt.missioncontrol.todos.v1";
const LS_APPROVALS = "jaypt.missioncontrol.approvals.v1";

function nowIso() {
  return new Date().toISOString();
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function ControlClient() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [approvals, setApprovals] = useState<Approval[]>([]);

  const [todoText, setTodoText] = useState("");
  const [approvalTitle, setApprovalTitle] = useState("");
  const [approvalDetails, setApprovalDetails] = useState("");

  // load
  useEffect(() => {
    const t = safeParse<Todo[]>(localStorage.getItem(LS_TODOS), []);
    const a = safeParse<Approval[]>(localStorage.getItem(LS_APPROVALS), []);
    setTodos(t);
    setApprovals(a);
  }, []);

  // persist
  useEffect(() => {
    localStorage.setItem(LS_TODOS, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem(LS_APPROVALS, JSON.stringify(approvals));
  }, [approvals]);

  const pendingApprovals = useMemo(
    () => approvals.filter((a) => a.status === "pending"),
    [approvals]
  );

  const decidedApprovals = useMemo(
    () => approvals.filter((a) => a.status !== "pending"),
    [approvals]
  );

  return (
    <>
      <div className="row">
        <section className="card" style={{ flex: 1, minWidth: 320 }}>
          <div className="h1">To-do</div>
          <p className="small" style={{ marginTop: 6 }}>
            Personal list (localStorage). Later: shared team list.
          </p>
          <hr className="hr" style={{ margin: "12px 0" }} />

          <div className="row">
            <input
              className="input"
              value={todoText}
              placeholder="Add a todo…"
              onChange={(e) => setTodoText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const text = todoText.trim();
                  if (!text) return;
                  setTodos((prev) => [
                    { id: uid("todo"), text, done: false, createdAt: nowIso() },
                    ...prev,
                  ]);
                  setTodoText("");
                }
              }}
            />
            <button
              className="btn btnPrimary"
              onClick={() => {
                const text = todoText.trim();
                if (!text) return;
                setTodos((prev) => [
                  { id: uid("todo"), text, done: false, createdAt: nowIso() },
                  ...prev,
                ]);
                setTodoText("");
              }}
            >
              Add
            </button>
          </div>

          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            {todos.length === 0 ? (
              <div className="small">No todos yet.</div>
            ) : (
              todos.map((t) => (
                <div
                  key={t.id}
                  className="card"
                  style={{ padding: 10, display: "flex", gap: 10, alignItems: "center" }}
                >
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() =>
                      setTodos((prev) =>
                        prev.map((x) =>
                          x.id === t.id ? { ...x, done: !x.done } : x
                        )
                      )
                    }
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, opacity: t.done ? 0.6 : 1 }}>
                      {t.text}
                    </div>
                    <div className="small">{new Date(t.createdAt).toLocaleString()}</div>
                  </div>
                  <button
                    className="btn"
                    onClick={() => setTodos((prev) => prev.filter((x) => x.id !== t.id))}
                    title="Delete"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>

          {todos.length > 0 && (
            <div className="row" style={{ marginTop: 12 }}>
              <button className="btn" onClick={() => setTodos((prev) => prev.filter((t) => !t.done))}>
                Clear done
              </button>
              <button className="btn" onClick={() => setTodos([])}>
                Clear all
              </button>
            </div>
          )}
        </section>

        <section className="card" style={{ flex: 1, minWidth: 320 }}>
          <div className="h1">Approvals Queue</div>
          <p className="small" style={{ marginTop: 6 }}>
            Capture decisions that need a human “Approve / Reject”.
          </p>
          <hr className="hr" style={{ margin: "12px 0" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <input
              className="input"
              value={approvalTitle}
              placeholder="Approval title…"
              onChange={(e) => setApprovalTitle(e.target.value)}
            />
            <input
              className="input"
              value={approvalDetails}
              placeholder="Details / context (optional)…"
              onChange={(e) => setApprovalDetails(e.target.value)}
            />
            <div className="row">
              <button
                className="btn btnPrimary"
                onClick={() => {
                  const title = approvalTitle.trim();
                  const details = approvalDetails.trim();
                  if (!title) return;
                  setApprovals((prev) => [
                    {
                      id: uid("appr"),
                      title,
                      details: details || undefined,
                      status: "pending",
                      createdAt: nowIso(),
                    },
                    ...prev,
                  ]);
                  setApprovalTitle("");
                  setApprovalDetails("");
                }}
              >
                Add pending
              </button>
              <button className="btn" onClick={() => setApprovals([])}>
                Clear all
              </button>
            </div>
          </div>

          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            {pendingApprovals.length === 0 ? (
              <div className="small">No pending approvals.</div>
            ) : (
              pendingApprovals.map((a) => (
                <div key={a.id} className="card" style={{ padding: 10 }}>
                  <div style={{ fontWeight: 800 }}>{a.title}</div>
                  {a.details ? (
                    <div className="small" style={{ marginTop: 6 }}>
                      {a.details}
                    </div>
                  ) : null}
                  <div className="small" style={{ marginTop: 6 }}>
                    Created: {new Date(a.createdAt).toLocaleString()}
                  </div>
                  <div className="row" style={{ marginTop: 10 }}>
                    <button
                      className="btn btnGood"
                      onClick={() =>
                        setApprovals((prev) =>
                          prev.map((x) =>
                            x.id === a.id
                              ? { ...x, status: "approved", decidedAt: nowIso() }
                              : x
                          )
                        )
                      }
                    >
                      Approve
                    </button>
                    <button
                      className="btn btnBad"
                      onClick={() =>
                        setApprovals((prev) =>
                          prev.map((x) =>
                            x.id === a.id
                              ? { ...x, status: "rejected", decidedAt: nowIso() }
                              : x
                          )
                        )
                      }
                    >
                      Reject
                    </button>
                    <button
                      className="btn"
                      onClick={() => setApprovals((prev) => prev.filter((x) => x.id !== a.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {decidedApprovals.length > 0 && (
            <>
              <hr className="hr" style={{ margin: "12px 0" }} />
              <div className="small" style={{ marginBottom: 8 }}>
                Decided
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {decidedApprovals.slice(0, 10).map((a) => (
                  <div
                    key={a.id}
                    className="card"
                    style={{ padding: 10, opacity: 0.9 }}
                  >
                    <div style={{ fontWeight: 800 }}>
                      {a.title}{" "}
                      <span className="small">({a.status})</span>
                    </div>
                    {a.decidedAt ? (
                      <div className="small" style={{ marginTop: 6 }}>
                        Decided: {new Date(a.decidedAt).toLocaleString()}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </>
  );
}
