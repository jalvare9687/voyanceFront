import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  return (
    <div className="shell">
      <Sidebar />
      <div className="content">
        <Dashboard />
      </div>
    </div>
  );
}
