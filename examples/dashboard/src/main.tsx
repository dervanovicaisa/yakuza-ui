import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Spinner,
  Switch,
  Textarea,
  initTheme,
  setTheme,
} from "yakuza-ui";
import "yakuza-ui/styles.css";
import "./styles.css";

const requestedTheme = new URLSearchParams(window.location.search).get("theme");
initTheme(requestedTheme === "light" || requestedTheme === "dark" ? requestedTheme : "dark");

let axeQueue: Promise<void> = Promise.resolve();

const projects = [
  { name: "Nightdesk web", status: "Active", owner: "Aisa", updated: "Today" },
  { name: "Mobile refresh", status: "Review", owner: "Milan", updated: "Yesterday" },
  { name: "Design system", status: "Planning", owner: "Lea", updated: "3 days ago" },
];

function useAxe() {
  const location = useLocation();
  useEffect(() => {
    if (import.meta.env.DEV) {
      const timer = window.setTimeout(() => {
        axeQueue = axeQueue.then(async () => {
          const { default: axe } = await import("axe-core");
          const result = await axe.run(document);
          if (result.violations.length) {
            console.warn("axe violations", result.violations);
          }
        });
      }, 250);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname]);
}

function Shell({ children }: { children: React.ReactNode }) {
  useAxe();
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand"><span className="brand-mark">Y</span><span>night desk</span></div>
        <nav>
          <NavLink to="/">Overview</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
      </aside>
      <main className="app-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Night desk</p>
            <h1>Workspace</h1>
          </div>
          <Avatar><AvatarFallback>ND</AvatarFallback></Avatar>
        </header>
        {children}
      </main>
    </div>
  );
}

function SignIn() {
  useAxe();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (password !== "nightdesk") setError("The password is incorrect.");
      else window.location.assign("/dashboard");
    }, 650);
  }

  return (
    <main className="signin">
      <Card style={{ width: "min(390px, calc(100vw - 32px))", padding: "24px" }}>
        <div className="signin-heading">
          <span className="brand-mark">Y</span>
          <div>
            <p className="eyebrow">Night desk</p>
            <h1>Sign in</h1>
          </div>
        </div>
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Sign in failed</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <form className="stack" onSubmit={handleSubmit}>
          <div className="field">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="aisa@example.com" fullWidth />
          </div>
          <div className="field">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              fullWidth
            />
          </div>
          <div className="choice">
            <Checkbox id="remember" defaultChecked aria-label="Remember me" />
            <Label htmlFor="remember">Remember me</Label>
          </div>
          <Button type="submit" fullWidth disabled={loading}>
            {loading && <Spinner size="sm" />}
            {loading ? "Signing in" : "Continue"}
          </Button>
        </form>
      </Card>
    </main>
  );
}

function Dashboard() {
  useAxe();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Shell>
      <section className="page">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Overview</p>
            <h2>Good evening</h2>
          </div>
          <Button variant="secondary">New report</Button>
        </div>
        <div className="metric-grid">
          {loading ? [1, 2, 3].map((item) => (
            <Card key={item} style={{ padding: "20px" }}>
              <Skeleton style={{ width: "45%", height: "12px" }} />
              <Skeleton style={{ width: "70%", height: "28px", marginTop: "16px" }} />
            </Card>
          )) : [
            ["Projects", "12", "secondary"],
            ["Active", "8", "default"],
            ["Review", "3", "outline"],
          ].map(([label, value, variant]) => (
            <Card key={label} style={{ padding: "20px" }}>
              <p className="metric-label">{label}</p>
              <div className="metric-row">
                <strong>{value}</strong>
                <Badge variant={variant as "default" | "secondary" | "outline"}>{label}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </Shell>
  );
}

function Projects() {
  useAxe();
  const [items, setItems] = useState(projects);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [success, setSuccess] = useState("");
  const [projectName, setProjectName] = useState("");

  const visible = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()) &&
    (status === "All" || item.status === status)
  );

  function createProject(event: React.FormEvent) {
    event.preventDefault();
    if (!projectName.trim()) return;
    setItems((current) => [
      ...current,
      { name: projectName.trim(), status: "Planning", owner: "Aisa", updated: "Now" },
    ]);
    setProjectName("");
    setSuccess("Project created.");
  }

  return (
    <Shell>
      <section className="page">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Library</p>
            <h2>Projects</h2>
          </div>
        </div>
        {success && (
          <Alert>
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}
        <div className="filters">
          <div className="search">
            <Label htmlFor="project-search">Search</Label>
            <Input id="project-search" value={query} onChange={(event) => setQuery(event.target.value)} fullWidth />
          </div>
          <div className="filter-select">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger aria-label="Filter status"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Review">Review</SelectItem>
                <SelectItem value="Planning">Planning</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="project-grid">
          {visible.map((project) => (
            <Card key={project.name} style={{ padding: "20px" }}>
              <div className="project-heading">
                <h3>{project.name}</h3>
                <Badge variant={project.status === "Active" ? "default" : "secondary"}>{project.status}</Badge>
              </div>
              <p className="muted">{project.owner} · Updated {project.updated}</p>
            </Card>
          ))}
        </div>
        {!visible.length && <Card style={{ padding: "24px" }}><h3>No projects found</h3><p className="muted">Try another filter.</p></Card>}
        <Card style={{ padding: "20px" }}>
          <h3>Create project</h3>
          <form className="create-form" onSubmit={createProject}>
            <div className="field">
              <Label htmlFor="project-name">Project name</Label>
              <Input id="project-name" value={projectName} onChange={(event) => setProjectName(event.target.value)} fullWidth />
            </div>
            <Button type="submit" disabled={!projectName.trim()}>Create project</Button>
          </form>
        </Card>
      </section>
    </Shell>
  );
}

function Settings() {
  useAxe();
  const [theme, setThemeName] = useState<"light" | "dark">("dark");

  function changeTheme(next: "light" | "dark") {
    setThemeName(next);
    setTheme(next);
  }

  return (
    <Shell>
      <section className="page narrow">
        <div className="section-heading">
          <div><p className="eyebrow">Preferences</p><h2>Settings</h2></div>
        </div>
        <Card style={{ padding: "20px" }}>
          <div className="settings-row">
            <div><h3>Appearance</h3><p className="muted">Choose the workspace theme.</p></div>
            <RadioGroup value={theme} onValueChange={(value) => changeTheme(value as "light" | "dark")} aria-label="Theme">
              <div className="choice"><RadioGroupItem value="light" aria-label="Light" /><Label>Light</Label></div>
              <div className="choice"><RadioGroupItem value="dark" aria-label="Dark" /><Label>Dark</Label></div>
            </RadioGroup>
          </div>
          <Separator />
          <div className="settings-row">
            <div><h3>Notifications</h3><p className="muted">Receive status updates.</p></div>
            <Switch aria-label="Notifications" defaultChecked />
          </div>
          <Separator />
          <div className="stack">
            <div className="field">
              <Label htmlFor="timezone">Timezone</Label>
              <Select defaultValue="sarajevo">
                <SelectTrigger id="timezone" aria-label="Timezone"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sarajevo">Sarajevo</SelectItem>
                  <SelectItem value="london">London</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="field">
              <Label htmlFor="profile-note">Profile note</Label>
              <Textarea id="profile-note" rows={4} defaultValue="Working on the Night desk workspace." />
            </div>
            <Button>Save preferences</Button>
          </div>
        </Card>
      </section>
    </Shell>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<SignIn />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>
);
