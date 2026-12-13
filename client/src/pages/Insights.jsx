
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bug,
  LayoutDashboard,
  CircleDot,
  Kanban,
  Activity,
  Settings,
  LogOut,
  Bell,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  TrendingUp,
  ShieldAlert,
  BrainCircuit,
  RefreshCw,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { getIssues } from "../services/api";

const Insights = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadInsights = async () => {
      try {
        const issuesData = await getIssues();
        setIssues(issuesData.issues || []);
      } catch (err) {
        setError(err.message || "Unable to load insights.");
      } finally {
        setLoading(false);
      }
    };

    loadInsights();
  }, []);

  const severityColors = {
    Critical: "#ef4444",
    High: "#f97316",
    Medium: "#f59e0b",
    Low: "#3b82f6",
  };

  const statusColors = {
    Open: "#3b82f6",
    "In Progress": "#f59e0b",
    "Under Review": "#8b5cf6",
    Resolved: "#10b981",
    Reopened: "#ef4444",
  };

  const severityData = ["Critical", "High", "Medium", "Low"].map(
    (severity) => ({
      name: severity,
      value: issues.filter((issue) => issue.severity === severity).length,
      color: severityColors[severity],
    })
  );

  const statusData = [
    "Open",
    "In Progress",
    "Under Review",
    "Resolved",
    "Reopened",
  ].map((status) => ({
    name: status,
    value: issues.filter((issue) => issue.status === status).length,
    color: statusColors[status],
  }));

  const totalIssues = issues.length;

  const resolvedIssues = issues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  const criticalIssues = issues.filter(
    (issue) => issue.severity === "Critical" && issue.status !== "Resolved"
  );

  const openIssues = issues.filter(
    (issue) => issue.status === "Open" || issue.status === "Reopened"
  ).length;

  const resolutionRate =
    totalIssues > 0
      ? Math.round((resolvedIssues / totalIssues) * 100)
      : 0;

  const triageIssues = issues
    .filter(
      (issue) =>
        issue.status !== "Resolved" &&
        typeof issue.triageScore === "number"
    )
    .sort((a, b) => b.triageScore - a.triageScore)
    .slice(0, 5);

  const getTriageLevel = (score) => {
    if (score >= 80) {
      return {
        label: "Critical",
        color: "text-red-400",
        bg: "bg-red-500/10",
      };
    }

    if (score >= 60) {
      return {
        label: "High",
        color: "text-orange-400",
        bg: "bg-orange-500/10",
      };
    }

    if (score >= 35) {
      return {
        label: "Medium",
        color: "text-amber-400",
        bg: "bg-amber-500/10",
      };
    }

    return {
      label: "Low",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    };
  };

  const metricCards = [
    {
      title: "Total Issues",
      value: totalIssues,
      icon: Bug,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
      description: "All reported issues",
    },
    {
      title: "Critical Issues",
      value: criticalIssues.length,
      icon: ShieldAlert,
      color: "text-red-400",
      bg: "bg-red-500/10",
      description: "Unresolved critical issues",
    },
    {
      title: "Resolved Issues",
      value: resolvedIssues,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      description: "Successfully resolved",
    },
    {
      title: "Resolution Rate",
      value: `${resolutionRate}%`,
      icon: TrendingUp,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      description: "Issues resolved overall",
    },
  ];

  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      label: "Issues",
      icon: Bug,
      path: "/issues",
    },
    {
      label: "Board",
      icon: Kanban,
      path: "/board",
    },
    {
      label: "Insights",
      icon: BarChart3,
      path: "/insights",
      active: true,
    },
    {
      label: "Activity",
      icon: Activity,
      path: "/activity",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
            <Bug size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold">DevTrace</h1>
            <p className="text-xs text-zinc-500">Issue Investigation</p>
          </div>
        </div>

        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
          Workspace
        </p>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-violet-600/15 text-violet-400"
                    : "text-zinc-400 hover:bg-white/5"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2">
          <button
            onClick={() => navigate("/settings")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm"
          >
            <Settings size={18} />
            Settings
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
          <div>
            <p className="text-sm text-zinc-500">
              Workspace / Insights
            </p>
            <h2 className="text-xl font-semibold mt-1">
              Insights & Analytics
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-400 hover:text-white">
              <Bell size={19} />
            </button>

            <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-medium">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-zinc-500">
                {user?.email || ""}
              </p>
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10">
          {/* Page Intro */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold">
                Issue Insights
              </h1>

              <p className="text-zinc-400 text-sm mt-2">
                Analyze issue patterns, monitor resolution, and identify risks.
              </p>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-[#111114] hover:bg-white/5 text-sm transition-colors"
            >
              <RefreshCw size={16} />
              Refresh Insights
            </button>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
            {metricCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#111114] p-5"
                >
                  <div className="flex items-center justify-between mb-5">
                    <p className="text-sm text-zinc-400">
                      {card.title}
                    </p>

                    <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold">
                    {loading ? "—" : card.value}
                  </h3>

                  <p className="text-xs text-zinc-500 mt-3">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
            {/* Severity Chart */}
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
              <div className="mb-6">
                <h3 className="font-semibold">
                  Issues by Severity
                </h3>

                <p className="text-xs text-zinc-500 mt-1">
                  Distribution of reported issue severity
                </p>
              </div>

              {loading ? (
                <div className="h-72 flex items-center justify-center text-sm text-zinc-500">
                  Loading chart...
                </div>
              ) : totalIssues === 0 ? (
                <div className="h-72 flex items-center justify-center text-sm text-zinc-500">
                  No issue data available yet.
                </div>
              ) : (
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={severityData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={100}
                        paddingAngle={4}
                      >
                        {severityData.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={entry.color}
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#18181b",
                          border: "1px solid #27272a",
                          borderRadius: "12px",
                          color: "#fff",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 mt-4">
                {severityData.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="text-zinc-400">
                      {item.name}
                    </span>

                    <span className="ml-auto font-semibold">
                      {loading ? "—" : item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Status Chart */}
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
              <div className="mb-6">
                <h3 className="font-semibold">
                  Issues by Status
                </h3>

                <p className="text-xs text-zinc-500 mt-1">
                  Current issue lifecycle distribution
                </p>
              </div>

              {loading ? (
                <div className="h-72 flex items-center justify-center text-sm text-zinc-500">
                  Loading chart...
                </div>
              ) : totalIssues === 0 ? (
                <div className="h-72 flex items-center justify-center text-sm text-zinc-500">
                  No issue data available yet.
                </div>
              ) : (
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={statusData}
                      margin={{
                        top: 10,
                        right: 10,
                        left: -20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#27272a"
                      />

                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#a1a1aa", fontSize: 11 }}
                        axisLine={{ stroke: "#27272a" }}
                        tickLine={false}
                      />

                      <YAxis
                        allowDecimals={false}
                        tick={{ fill: "#a1a1aa", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />

                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#18181b",
                          border: "1px solid #27272a",
                          borderRadius: "12px",
                          color: "#fff",
                        }}
                      />

                      <Bar
                        dataKey="value"
                        name="Issues"
                        radius={[6, 6, 0, 0]}
                      >
                        {statusData.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={entry.color}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          {/* Smart Triage and Critical Issues */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Smart Triage */}
            <div className="rounded-2xl border border-violet-500/20 bg-[#111114] p-5">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
                  <BrainCircuit size={21} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Smart Triage Recommendations
                  </h3>

                  <p className="text-xs text-zinc-500 mt-1">
                    Highest-risk unresolved issues
                  </p>
                </div>
              </div>

              {loading ? (
                <div className="py-8 text-center text-sm text-zinc-500">
                  Loading recommendations...
                </div>
              ) : triageIssues.length === 0 ? (
                <div className="py-8 text-center">
                  <BrainCircuit
                    size={30}
                    className="mx-auto mb-3 text-zinc-600"
                  />

                  <p className="text-sm text-zinc-400">
                    No triage recommendations available.
                  </p>

                  <p className="text-xs text-zinc-500 mt-2">
                    Issues with calculated Smart Triage scores will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {triageIssues.map((issue) => {
                    const triageLevel = getTriageLevel(
                      issue.triageScore
                    );

                    return (
                      <div
                        key={issue._id}
                        className="rounded-xl border border-white/5 bg-[#09090b] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs text-violet-400 mb-1">
                              {issue.issueKey}
                            </p>

                            <p className="text-sm font-medium truncate">
                              {issue.title}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="text-xl font-bold">
                              {issue.triageScore}
                            </p>

                            <span
                              className={`text-xs px-2 py-1 rounded-md ${triageLevel.color} ${triageLevel.bg}`}
                            >
                              {triageLevel.label}
                            </span>
                          </div>
                        </div>

                        {Array.isArray(issue.triageReasons) &&
                          issue.triageReasons.length > 0 && (
                            <p className="text-xs text-zinc-500 mt-3">
                              {issue.triageReasons.join(" · ")}
                            </p>
                          )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Critical Issues */}
            <div className="rounded-2xl border border-red-500/20 bg-[#111114] p-5">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
                  <AlertTriangle size={21} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Critical Issue Highlights
                  </h3>

                  <p className="text-xs text-zinc-500 mt-1">
                    Critical issues requiring attention
                  </p>
                </div>
              </div>

              {loading ? (
                <div className="py-8 text-center text-sm text-zinc-500">
                  Loading critical issues...
                </div>
              ) : criticalIssues.length === 0 ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    size={30}
                    className="mx-auto mb-3 text-emerald-400"
                  />

                  <p className="text-sm text-zinc-400">
                    No unresolved critical issues.
                  </p>

                  <p className="text-xs text-zinc-500 mt-2">
                    Great job keeping your workspace under control!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {criticalIssues.slice(0, 5).map((issue) => (
                    <div
                      key={issue._id}
                      className="rounded-xl border border-red-500/10 bg-[#09090b] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-red-400 mb-1">
                            {issue.issueKey}
                          </p>

                          <p className="text-sm font-medium">
                            {issue.title}
                          </p>
                        </div>

                        <span className="shrink-0 px-2.5 py-1 rounded-md text-xs text-red-400 bg-red-500/10">
                          Critical
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-3 text-xs text-zinc-500">
                        <Clock3 size={13} />
                        {issue.status}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Insights;
