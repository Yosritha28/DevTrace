
// import { useEffect, useState } from "react";
// import {
//   Bug,
//   LayoutDashboard,
//   Activity,
//   Settings,
//   LogOut,
//   RefreshCw,
//   CircleDot,
//   Clock3,
//   CheckCircle2,
//   AlertTriangle,
// } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { getIssues, updateIssue } from "../services/api";

// const statuses = [
//   "Open",
//   "In Progress",
//   "Under Review",
//   "Resolved",
//   "Reopened",
// ];

// const statusColors = {
//   Open: "border-blue-500/30 text-blue-400",
//   "In Progress": "border-amber-500/30 text-amber-400",
//   "Under Review": "border-violet-500/30 text-violet-400",
//   Resolved: "border-emerald-500/30 text-emerald-400",
//   Reopened: "border-red-500/30 text-red-400",
// };

// const priorityColors = {
//   Urgent: "text-red-400 bg-red-500/10",
//   High: "text-orange-400 bg-orange-500/10",
//   Medium: "text-amber-400 bg-amber-500/10",
//   Low: "text-blue-400 bg-blue-500/10",
// };

// const Board = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [issues, setIssues] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [updatingIssue, setUpdatingIssue] = useState(null);

//   const loadIssues = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const data = await getIssues();
//       setIssues(data.issues || []);
//     } catch (err) {
//       setError(err.message || "Unable to load issues.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadIssues();
//   }, []);

//   const handleDragStart = (event, issue) => {
//     event.dataTransfer.setData("issueId", issue._id);
//     event.dataTransfer.effectAllowed = "move";
//   };

//   const handleDragOver = (event) => {
//     event.preventDefault();
//     event.dataTransfer.dropEffect = "move";
//   };

//   const handleDrop = async (event, newStatus) => {
//     event.preventDefault();

//     const issueId = event.dataTransfer.getData("issueId");
//     const issue = issues.find((item) => item._id === issueId);

//     if (!issue || issue.status === newStatus) return;

//     try {
//       setError("");
//       setSuccess("");
//       setUpdatingIssue(issueId);

//       await updateIssue(issueId, { status: newStatus });

//       setIssues((previous) =>
//         previous.map((item) =>
//           item._id === issueId
//             ? { ...item, status: newStatus }
//             : item
//         )
//       );

//       setSuccess(`${issue.issueKey} moved to ${newStatus}.`);
//     } catch (err) {
//       setError(err.message || "Unable to update issue status.");
//     } finally {
//       setUpdatingIssue(null);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const getStatusIcon = (status) => {
//     if (status === "Resolved") return <CheckCircle2 size={16} />;
//     if (status === "In Progress") return <Clock3 size={16} />;
//     if (status === "Reopened") return <AlertTriangle size={16} />;
//     if (status === "Under Review") return <CircleDot size={16} />;
//     return <Bug size={16} />;
//   };

//   return (
//     <div className="min-h-screen bg-[#09090b] text-white flex">
//       {/* Sidebar */}
//       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
//         <div className="flex items-center gap-3 mb-10">
//           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
//             <Bug size={21} />
//           </div>
//           <div>
//             <h1 className="text-lg font-bold">DevTrace</h1>
//             <p className="text-xs text-slate-500">Issue Investigation</p>
//           </div>
//         </div>

//         <p className="text-xs text-slate-600 tracking-widest mb-4">
//           WORKSPACE
//         </p>

//         <nav className="space-y-2">
//           <Link
//             to="/dashboard"
//             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
//           >
//             <LayoutDashboard size={18} />
//             Dashboard
//           </Link>

//           <Link
//             to="/issues"
//             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
//           >
//             <Bug size={18} />
//             Issues
//           </Link>

//           <Link
//             to="/board"
//             className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/20 text-violet-400"
//           >
//             <CircleDot size={18} />
//             Kanban Board
//           </Link>

//           <Link
//             to="/activity"
//             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
//           >
//             <Activity size={18} />
//             Activity
//           </Link>
//         </nav>

//         <div className="mt-auto space-y-2">
//           <Link
//             to="/settings"
//             className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition"
//           >
//             <Settings size={18} />
//             Settings
//           </Link>

//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition"
//           >
//             <LogOut size={18} />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 min-w-0">
//         <header className="h-20 border-b border-white/10 px-6 md:px-10 flex items-center justify-between">
//           <div>
//             <p className="text-xs text-slate-500">Workspace / Workflow</p>
//             <h2 className="text-xl font-semibold">Kanban Board</h2>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="hidden sm:block text-right">
//               <p className="text-sm font-medium">{user?.name || "User"}</p>
//               <p className="text-xs text-slate-500">{user?.email || ""}</p>
//             </div>

//             <div className="w-10 h-10 rounded-full bg-violet-600/20 text-violet-400 flex items-center justify-center font-semibold">
//               {user?.name?.charAt(0)?.toUpperCase() || "U"}
//             </div>
//           </div>
//         </header>

//         <section className="p-6 md:p-8">
//           <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
//             <div>
//               <h1 className="text-2xl font-bold">Issue Workflow</h1>
//               <p className="text-sm text-slate-500 mt-2">
//                 Drag and drop issues between statuses to update their progress.
//               </p>
//             </div>

//             <button
//               onClick={loadIssues}
//               disabled={loading}
//               className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-400 hover:text-white transition disabled:opacity-50"
//             >
//               <RefreshCw size={16} />
//               Refresh
//             </button>
//           </div>

//           {error && (
//             <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
//               {error}
//             </div>
//           )}

//           {success && (
//             <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
//               {success}
//             </div>
//           )}

//           {loading ? (
//             <div className="p-16 text-center text-slate-500">
//               Loading board...
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
//               {statuses.map((status) => {
//                 const columnIssues = issues.filter(
//                   (issue) => issue.status === status
//                 );

//                 return (
//                   <div
//                     key={status}
//                     onDragOver={handleDragOver}
//                     onDrop={(event) => handleDrop(event, status)}
//                     className="min-h-[450px] rounded-2xl border border-white/10 bg-[#111114] p-3"
//                   >
//                     {/* Column Header */}
//                     <div className="flex items-center justify-between mb-4 px-1">
//                       <div className="flex items-center gap-2">
//                         <span className={statusColors[status]}>
//                           {getStatusIcon(status)}
//                         </span>
//                         <h3 className="text-sm font-semibold">{status}</h3>
//                       </div>

//                       <span className="rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-400">
//                         {columnIssues.length}
//                       </span>
//                     </div>

//                     {/* Issue Cards */}
//                     <div className="space-y-3">
//                       {columnIssues.map((issue) => (
//                         <div
//                           key={issue._id}
//                           draggable={updatingIssue !== issue._id}
//                           onDragStart={(event) =>
//                             handleDragStart(event, issue)
//                           }
//                           className={`rounded-xl border border-white/10 bg-[#09090b] p-4 cursor-grab active:cursor-grabbing hover:border-violet-500/40 transition ${
//                             updatingIssue === issue._id
//                               ? "opacity-50"
//                               : ""
//                           }`}
//                         >
//                           <p className="text-xs text-violet-400 mb-2">
//                             {issue.issueKey}
//                           </p>

//                           <h4 className="text-sm font-medium text-slate-200 leading-5">
//                             {issue.title}
//                           </h4>

//                           <p className="mt-2 text-xs text-slate-500 line-clamp-3">
//                             {issue.description}
//                           </p>

//                           <div className="flex flex-wrap items-center gap-2 mt-4">
//                             <span
//                               className={`rounded-md px-2 py-1 text-[10px] font-medium ${
//                                 priorityColors[issue.priority] ||
//                                 "text-slate-400 bg-white/5"
//                               }`}
//                             >
//                               {issue.priority}
//                             </span>

//                             <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-slate-400">
//                               {issue.severity}
//                             </span>
//                           </div>

//                           {issue.assignee && (
//                             <div className="mt-3 border-t border-white/5 pt-3">
//                               <p className="text-xs text-slate-500">
//                                 Assignee:{" "}
//                                 <span className="text-slate-300">
//                                   {issue.assignee}
//                                 </span>
//                               </p>
//                             </div>
//                           )}
//                         </div>
//                       ))}

//                       {columnIssues.length === 0 && (
//                         <div className="rounded-xl border border-dashed border-white/10 p-6 text-center text-xs text-slate-600">
//                           Drop issues here
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}

//           <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
//             <span>DevTrace · Smart Bug & Issue Investigation Workspace</span>
//             <span>{issues.length} total issues</span>
//           </footer>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default Board;


import { useEffect, useState } from "react";
import {
  Bug,
  LayoutDashboard,
  Activity,
  Settings,
  LogOut,
  RefreshCw,
  CircleDot,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getIssues, updateIssue } from "../services/api";

const statuses = [
  "Open",
  "In Progress",
  "Under Review",
  "Resolved",
  "Reopened",
];

const statusColors = {
  Open: "border-blue-500/30 text-blue-400",
  "In Progress": "border-amber-500/30 text-amber-400",
  "Under Review": "border-violet-500/30 text-violet-400",
  Resolved: "border-emerald-500/30 text-emerald-400",
  Reopened: "border-red-500/30 text-red-400",
};

const priorityColors = {
  Urgent: "text-red-400 bg-red-500/10",
  High: "text-orange-400 bg-orange-500/10",
  Medium: "text-amber-400 bg-amber-500/10",
  Low: "text-blue-400 bg-blue-500/10",
};

const Board = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingIssue, setUpdatingIssue] = useState(null);

  const loadIssues = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getIssues();
      setIssues(data.issues || []);
    } catch (err) {
      setError(err.message || "Unable to load issues.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIssues();
  }, []);

  const handleDragStart = (event, issue) => {
    event.dataTransfer.setData("issueId", issue._id);
    event.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const handleDrop = async (event, newStatus) => {
    event.preventDefault();

    const issueId = event.dataTransfer.getData("issueId");
    const issue = issues.find((item) => item._id === issueId);

    if (!issue || issue.status === newStatus) return;

    try {
      setError("");
      setSuccess("");
      setUpdatingIssue(issueId);

      await updateIssue(issueId, { status: newStatus });

      setIssues((previous) =>
        previous.map((item) =>
          item._id === issueId
            ? { ...item, status: newStatus }
            : item
        )
      );

      setSuccess(`${issue.issueKey} moved to ${newStatus}.`);
    } catch (err) {
      setError(err.message || "Unable to update issue status.");
    } finally {
      setUpdatingIssue(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getStatusIcon = (status) => {
    if (status === "Resolved") return <CheckCircle2 size={16} />;
    if (status === "In Progress") return <Clock3 size={16} />;
    if (status === "Reopened") return <AlertTriangle size={16} />;
    if (status === "Under Review") return <CircleDot size={16} />;
    return <Bug size={16} />;
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
            <Bug size={21} />
          </div>
          <div>
            <h1 className="text-lg font-bold">DevTrace</h1>
            <p className="text-xs text-slate-500">Issue Investigation</p>
          </div>
        </div>

        <p className="text-xs text-slate-600 tracking-widest mb-4">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link
            to="/issues"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
          >
            <Bug size={18} />
            Issues
          </Link>

          <Link
            to="/board"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/20 text-violet-400"
          >
            <CircleDot size={18} />
            Kanban Board
          </Link>

          {/* Insights Navigation */}
          <Link
            to="/insights"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
          >
            <BarChart3 size={18} />
            Insights
          </Link>

          <Link
            to="/activity"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
          >
            <Activity size={18} />
            Activity
          </Link>
        </nav>

        <div className="mt-auto space-y-2">
          <Link
            to="/settings"
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition"
          >
            <Settings size={18} />
            Settings
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <header className="h-20 border-b border-white/10 px-6 md:px-10 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Workspace / Workflow</p>
            <h2 className="text-xl font-semibold">Kanban Board</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium">{user?.name || "User"}</p>
              <p className="text-xs text-slate-500">{user?.email || ""}</p>
            </div>

            <div className="w-10 h-10 rounded-full bg-violet-600/20 text-violet-400 flex items-center justify-center font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
          </div>
        </header>

        <section className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold">Issue Workflow</h1>
              <p className="text-sm text-slate-500 mt-2">
                Drag and drop issues between statuses to update their progress.
              </p>
            </div>

            <button
              onClick={loadIssues}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-400 hover:text-white transition disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
              {success}
            </div>
          )}

          {loading ? (
            <div className="p-16 text-center text-slate-500">
              Loading board...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
              {statuses.map((status) => {
                const columnIssues = issues.filter(
                  (issue) => issue.status === status
                );

                return (
                  <div
                    key={status}
                    onDragOver={handleDragOver}
                    onDrop={(event) => handleDrop(event, status)}
                    className="min-h-[450px] rounded-2xl border border-white/10 bg-[#111114] p-3"
                  >
                    {/* Column Header */}
                    <div className="flex items-center justify-between mb-4 px-1">
                      <div className="flex items-center gap-2">
                        <span className={statusColors[status]}>
                          {getStatusIcon(status)}
                        </span>
                        <h3 className="text-sm font-semibold">{status}</h3>
                      </div>

                      <span className="rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-400">
                        {columnIssues.length}
                      </span>
                    </div>

                    {/* Issue Cards */}
                    <div className="space-y-3">
                      {columnIssues.map((issue) => (
                        <div
                          key={issue._id}
                          draggable={updatingIssue !== issue._id}
                          onDragStart={(event) =>
                            handleDragStart(event, issue)
                          }
                          className={`rounded-xl border border-white/10 bg-[#09090b] p-4 cursor-grab active:cursor-grabbing hover:border-violet-500/40 transition ${
                            updatingIssue === issue._id
                              ? "opacity-50"
                              : ""
                          }`}
                        >
                          <p className="text-xs text-violet-400 mb-2">
                            {issue.issueKey}
                          </p>

                          <h4 className="text-sm font-medium text-slate-200 leading-5">
                            {issue.title}
                          </h4>

                          <p className="mt-2 text-xs text-slate-500 line-clamp-3">
                            {issue.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 mt-4">
                            <span
                              className={`rounded-md px-2 py-1 text-[10px] font-medium ${
                                priorityColors[issue.priority] ||
                                "text-slate-400 bg-white/5"
                              }`}
                            >
                              {issue.priority}
                            </span>

                            <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-slate-400">
                              {issue.severity}
                            </span>
                          </div>

                          {issue.assignee && (
                            <div className="mt-3 border-t border-white/5 pt-3">
                              <p className="text-xs text-slate-500">
                                Assignee:{" "}
                                <span className="text-slate-300">
                                  {issue.assignee}
                                </span>
                              </p>
                            </div>
                          )}
                        </div>
                      ))}

                      {columnIssues.length === 0 && (
                        <div className="rounded-xl border border-dashed border-white/10 p-6 text-center text-xs text-slate-600">
                          Drop issues here
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <span>DevTrace · Smart Bug & Issue Investigation Workspace</span>
            <span>{issues.length} total issues</span>
          </footer>
        </section>
      </main>
    </div>
  );
};

export default Board;
