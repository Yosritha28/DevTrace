// // // // // import { useEffect, useState } from "react";
// // // // // import {
// // // // //   Bug,
// // // // //   LayoutDashboard,
// // // // //   CircleDot,
// // // // //   CheckCircle2,
// // // // //   Clock3,
// // // // //   Plus,
// // // // //   Search,
// // // // //   Bell,
// // // // //   Settings,
// // // // //   LogOut,
// // // // //   AlertTriangle,
// // // // //   ArrowUpRight,
// // // // //   Activity,
// // // // // } from "lucide-react";
// // // // // import { useAuth } from "../context/AuthContext";
// // // // // import { getDashboardStats, getIssues } from "../services/api";

// // // // // const Dashboard = () => {
// // // // //   const { user, logout } = useAuth();

// // // // //   const [stats, setStats] = useState(null);
// // // // //   const [issues, setIssues] = useState([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [error, setError] = useState("");

// // // // //   useEffect(() => {
// // // // //     const loadDashboard = async () => {
// // // // //       try {
// // // // //         const [statsData, issuesData] = await Promise.all([
// // // // //           getDashboardStats(),
// // // // //           getIssues(),
// // // // //         ]);

// // // // //         setStats(statsData.stats);
// // // // //         setIssues(issuesData.issues || []);
// // // // //       } catch (err) {
// // // // //         setError(err.message || "Unable to load dashboard.");
// // // // //       } finally {
// // // // //         setLoading(false);
// // // // //       }
// // // // //     };

// // // // //     loadDashboard();
// // // // //   }, []);

// // // // //   const statCards = [
// // // // //     {
// // // // //       title: "Total Issues",
// // // // //       value: stats?.totalIssues ?? 0,
// // // // //       icon: Bug,
// // // // //       color: "text-violet-400",
// // // // //       bg: "bg-violet-500/10",
// // // // //     },
// // // // //     {
// // // // //       title: "Open Issues",
// // // // //       value: stats?.openIssues ?? 0,
// // // // //       icon: CircleDot,
// // // // //       color: "text-blue-400",
// // // // //       bg: "bg-blue-500/10",
// // // // //     },
// // // // //     {
// // // // //       title: "In Progress",
// // // // //       value: stats?.inProgressIssues ?? 0,
// // // // //       icon: Clock3,
// // // // //       color: "text-amber-400",
// // // // //       bg: "bg-amber-500/10",
// // // // //     },
// // // // //     {
// // // // //       title: "Resolved",
// // // // //       value: stats?.resolvedIssues ?? 0,
// // // // //       icon: CheckCircle2,
// // // // //       color: "text-emerald-400",
// // // // //       bg: "bg-emerald-500/10",
// // // // //     },
// // // // //   ];

// // // // //   const severityColor = {
// // // // //     Critical: "text-red-400 bg-red-500/10",
// // // // //     High: "text-orange-400 bg-orange-500/10",
// // // // //     Medium: "text-amber-400 bg-amber-500/10",
// // // // //     Low: "text-blue-400 bg-blue-500/10",
// // // // //   };

// // // // //   const statusColor = {
// // // // //     Open: "text-blue-400 bg-blue-500/10",
// // // // //     "In Progress": "text-amber-400 bg-amber-500/10",
// // // // //     "Under Review": "text-violet-400 bg-violet-500/10",
// // // // //     Resolved: "text-emerald-400 bg-emerald-500/10",
// // // // //     Reopened: "text-red-400 bg-red-500/10",
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen bg-[#09090b] text-white flex">
// // // // //       {/* Sidebar */}
// // // // //       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
// // // // //         <div className="flex items-center gap-3 mb-10">
// // // // //           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
// // // // //             <Bug size={22} />
// // // // //           </div>
// // // // //           <div>
// // // // //             <h1 className="text-xl font-bold">DevTrace</h1>
// // // // //             <p className="text-xs text-zinc-500">Issue Investigation</p>
// // // // //           </div>
// // // // //         </div>

// // // // //         <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
// // // // //           Workspace
// // // // //         </p>

// // // // //         <nav className="space-y-2">
// // // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium">
// // // // //             <LayoutDashboard size={18} />
// // // // //             Dashboard
// // // // //           </button>

// // // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm">
// // // // //             <Bug size={18} />
// // // // //             Issues
// // // // //           </button>

// // // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm">
// // // // //             <Activity size={18} />
// // // // //             Activity
// // // // //           </button>
// // // // //         </nav>

// // // // //         <div className="mt-auto space-y-2">
// // // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm">
// // // // //             <Settings size={18} />
// // // // //             Settings
// // // // //           </button>

// // // // //           <button
// // // // //             onClick={logout}
// // // // //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm"
// // // // //           >
// // // // //             <LogOut size={18} />
// // // // //             Logout
// // // // //           </button>
// // // // //         </div>
// // // // //       </aside>

// // // // //       {/* Main content */}
// // // // //       <main className="flex-1 min-w-0">
// // // // //         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
// // // // //           <div>
// // // // //             <p className="text-sm text-zinc-500">Workspace / Overview</p>
// // // // //             <h2 className="text-xl font-semibold mt-1">Dashboard</h2>
// // // // //           </div>

// // // // //           <div className="flex items-center gap-4">
// // // // //             <button className="p-2 text-zinc-400 hover:text-white">
// // // // //               <Bell size={19} />
// // // // //             </button>

// // // // //             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
// // // // //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// // // // //             </div>

// // // // //             <div className="hidden sm:block">
// // // // //               <p className="text-sm font-medium">{user?.name || "User"}</p>
// // // // //               <p className="text-xs text-zinc-500">{user?.email || ""}</p>
// // // // //             </div>
// // // // //           </div>
// // // // //         </header>

// // // // //         <div className="p-6 lg:p-10">
// // // // //           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
// // // // //             <div>
// // // // //               <h1 className="text-2xl font-bold">
// // // // //                 Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
// // // // //               </h1>
// // // // //               <p className="text-zinc-400 text-sm mt-2">
// // // // //                 Here’s what’s happening with your issues today.
// // // // //               </p>
// // // // //             </div>

// // // // //             <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors">
// // // // //               <Plus size={18} />
// // // // //               Create Issue
// // // // //             </button>
// // // // //           </div>

// // // // //           {error && (
// // // // //             <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
// // // // //               {error}
// // // // //             </div>
// // // // //           )}

// // // // //           {/* Statistics */}
// // // // //           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
// // // // //             {statCards.map((card) => {
// // // // //               const Icon = card.icon;

// // // // //               return (
// // // // //                 <div
// // // // //                   key={card.title}
// // // // //                   className="rounded-2xl border border-white/10 bg-[#111114] p-5"
// // // // //                 >
// // // // //                   <div className="flex items-center justify-between mb-5">
// // // // //                     <p className="text-sm text-zinc-400">{card.title}</p>
// // // // //                     <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
// // // // //                       <Icon size={18} />
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   <h3 className="text-3xl font-bold">
// // // // //                     {loading ? "—" : card.value}
// // // // //                   </h3>

// // // // //                   <p className="text-xs text-zinc-500 mt-3">
// // // // //                     <ArrowUpRight size={13} className="inline mr-1" />
// // // // //                     Your workspace overview
// // // // //                   </p>
// // // // //                 </div>
// // // // //               );
// // // // //             })}
// // // // //           </div>

// // // // //           {/* Issues table */}
// // // // //           <div className="rounded-2xl border border-white/10 bg-[#111114] overflow-hidden">
// // // // //             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-white/10">
// // // // //               <div>
// // // // //                 <h3 className="font-semibold">Recent Issues</h3>
// // // // //                 <p className="text-xs text-zinc-500 mt-1">
// // // // //                   Your latest bug reports and investigations
// // // // //                 </p>
// // // // //               </div>

// // // // //               <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#09090b] border border-white/10">
// // // // //                 <Search size={16} className="text-zinc-500" />
// // // // //                 <input
// // // // //                   placeholder="Search issues..."
// // // // //                   className="bg-transparent outline-none text-sm w-36"
// // // // //                 />
// // // // //               </div>
// // // // //             </div>

// // // // //             {loading ? (
// // // // //               <div className="p-10 text-center text-zinc-500 text-sm">
// // // // //                 Loading issues...
// // // // //               </div>
// // // // //             ) : issues.length === 0 ? (
// // // // //               <div className="p-12 text-center">
// // // // //                 <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
// // // // //                   <Bug size={25} />
// // // // //                 </div>
// // // // //                 <h4 className="font-medium">No issues yet</h4>
// // // // //                 <p className="text-sm text-zinc-500 mt-2">
// // // // //                   Create your first issue to start investigating.
// // // // //                 </p>
// // // // //               </div>
// // // // //             ) : (
// // // // //               <div className="overflow-x-auto">
// // // // //                 <table className="w-full text-left">
// // // // //                   <thead>
// // // // //                     <tr className="text-xs text-zinc-500 border-b border-white/5">
// // // // //                       <th className="px-5 py-4 font-medium">Issue</th>
// // // // //                       <th className="px-5 py-4 font-medium">Severity</th>
// // // // //                       <th className="px-5 py-4 font-medium">Priority</th>
// // // // //                       <th className="px-5 py-4 font-medium">Status</th>
// // // // //                     </tr>
// // // // //                   </thead>

// // // // //                   <tbody>
// // // // //                     {issues.slice(0, 8).map((issue) => (
// // // // //                       <tr
// // // // //                         key={issue._id}
// // // // //                         className="border-b border-white/5 hover:bg-white/[0.02]"
// // // // //                       >
// // // // //                         <td className="px-5 py-4">
// // // // //                           <p className="text-xs text-violet-400 mb-1">
// // // // //                             {issue.issueKey}
// // // // //                           </p>
// // // // //                           <p className="text-sm font-medium">{issue.title}</p>
// // // // //                         </td>

// // // // //                         <td className="px-5 py-4">
// // // // //                           <span
// // // // //                             className={`px-2.5 py-1 rounded-md text-xs ${
// // // // //                               severityColor[issue.severity] ||
// // // // //                               "text-zinc-400 bg-white/5"
// // // // //                             }`}
// // // // //                           >
// // // // //                             {issue.severity}
// // // // //                           </span>
// // // // //                         </td>

// // // // //                         <td className="px-5 py-4 text-sm text-zinc-300">
// // // // //                           {issue.priority}
// // // // //                         </td>

// // // // //                         <td className="px-5 py-4">
// // // // //                           <span
// // // // //                             className={`px-2.5 py-1 rounded-md text-xs ${
// // // // //                               statusColor[issue.status] ||
// // // // //                               "text-zinc-400 bg-white/5"
// // // // //                             }`}
// // // // //                           >
// // // // //                             {issue.status}
// // // // //                           </span>
// // // // //                         </td>
// // // // //                       </tr>
// // // // //                     ))}
// // // // //                   </tbody>
// // // // //                 </table>
// // // // //               </div>
// // // // //             )}
// // // // //           </div>

// // // // //           {/* Smart Triage information */}
// // // // //           <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5 flex items-start gap-4">
// // // // //             <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
// // // // //               <AlertTriangle size={20} />
// // // // //             </div>

// // // // //             <div>
// // // // //               <h3 className="font-semibold">Smart Triage</h3>
// // // // //               <p className="text-sm text-zinc-400 mt-1">
// // // // //                 DevTrace evaluates issue severity, priority, environment, and
// // // // //                 impact to help prioritize investigations.
// // // // //               </p>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </main>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Dashboard;


// // // // import { useEffect, useState } from "react";
// // // // import {
// // // //   Bug,
// // // //   LayoutDashboard,
// // // //   CircleDot,
// // // //   CheckCircle2,
// // // //   Clock3,
// // // //   Plus,
// // // //   Search,
// // // //   Bell,
// // // //   Settings,
// // // //   LogOut,
// // // //   AlertTriangle,
// // // //   ArrowUpRight,
// // // //   Activity,
// // // //   X,
// // // // } from "lucide-react";
// // // // import { useAuth } from "../context/AuthContext";
// // // // import {
// // // //   getDashboardStats,
// // // //   getIssues,
// // // //   createIssue,
// // // // } from "../services/api";

// // // // const Dashboard = () => {
// // // //   const { user, logout } = useAuth();

// // // //   const [stats, setStats] = useState(null);
// // // //   const [issues, setIssues] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState("");

// // // //   const [showCreateIssue, setShowCreateIssue] = useState(false);
// // // //   const [creatingIssue, setCreatingIssue] = useState(false);
// // // //   const [createIssueError, setCreateIssueError] = useState("");
// // // //   const [searchTerm, setSearchTerm] = useState("");

// // // //   useEffect(() => {
// // // //     const loadDashboard = async () => {
// // // //       try {
// // // //         const [statsData, issuesData] = await Promise.all([
// // // //           getDashboardStats(),
// // // //           getIssues(),
// // // //         ]);

// // // //         setStats(statsData.stats);
// // // //         setIssues(issuesData.issues || []);
// // // //       } catch (err) {
// // // //         setError(err.message || "Unable to load dashboard.");
// // // //       } finally {
// // // //         setLoading(false);
// // // //       }
// // // //     };

// // // //     loadDashboard();
// // // //   }, []);

// // // //   const handleCreateIssue = async (event) => {
// // // //     event.preventDefault();

// // // //     const formData = new FormData(event.target);

// // // //     const issueData = {
// // // //       title: formData.get("title").trim(),
// // // //       description: formData.get("description").trim(),
// // // //       severity: formData.get("severity"),
// // // //       priority: formData.get("priority"),
// // // //       environment: formData.get("environment").trim(),
// // // //       affectedUserImpact: formData.get("affectedUserImpact"),
// // // //     };

// // // //     try {
// // // //       setCreatingIssue(true);
// // // //       setCreateIssueError("");

// // // //       await createIssue(issueData);

// // // //       const [statsData, issuesData] = await Promise.all([
// // // //         getDashboardStats(),
// // // //         getIssues(),
// // // //       ]);

// // // //       setStats(statsData.stats);
// // // //       setIssues(issuesData.issues || []);
// // // //       setShowCreateIssue(false);
// // // //     } catch (err) {
// // // //       setCreateIssueError(
// // // //         err.message || "Failed to create issue. Please try again."
// // // //       );
// // // //     } finally {
// // // //       setCreatingIssue(false);
// // // //     }
// // // //   };

// // // //   const statCards = [
// // // //     {
// // // //       title: "Total Issues",
// // // //       value: stats?.totalIssues ?? 0,
// // // //       icon: Bug,
// // // //       color: "text-violet-400",
// // // //       bg: "bg-violet-500/10",
// // // //     },
// // // //     {
// // // //       title: "Open Issues",
// // // //       value: stats?.openIssues ?? 0,
// // // //       icon: CircleDot,
// // // //       color: "text-blue-400",
// // // //       bg: "bg-blue-500/10",
// // // //     },
// // // //     {
// // // //       title: "In Progress",
// // // //       value: stats?.inProgressIssues ?? 0,
// // // //       icon: Clock3,
// // // //       color: "text-amber-400",
// // // //       bg: "bg-amber-500/10",
// // // //     },
// // // //     {
// // // //       title: "Resolved",
// // // //       value: stats?.resolvedIssues ?? 0,
// // // //       icon: CheckCircle2,
// // // //       color: "text-emerald-400",
// // // //       bg: "bg-emerald-500/10",
// // // //     },
// // // //   ];

// // // //   const severityColor = {
// // // //     Critical: "text-red-400 bg-red-500/10",
// // // //     High: "text-orange-400 bg-orange-500/10",
// // // //     Medium: "text-amber-400 bg-amber-500/10",
// // // //     Low: "text-blue-400 bg-blue-500/10",
// // // //   };

// // // //   const statusColor = {
// // // //     Open: "text-blue-400 bg-blue-500/10",
// // // //     "In Progress": "text-amber-400 bg-amber-500/10",
// // // //     "Under Review": "text-violet-400 bg-violet-500/10",
// // // //     Resolved: "text-emerald-400 bg-emerald-500/10",
// // // //     Reopened: "text-red-400 bg-red-500/10",
// // // //   };

// // // //   const filteredIssues = issues.filter((issue) => {
// // // //     const search = searchTerm.toLowerCase();

// // // //     return (
// // // //       issue.title?.toLowerCase().includes(search) ||
// // // //       issue.issueKey?.toLowerCase().includes(search) ||
// // // //       issue.description?.toLowerCase().includes(search)
// // // //     );
// // // //   });

// // // //   return (
// // // //     <div className="min-h-screen bg-[#09090b] text-white flex">
// // // //       {/* Sidebar */}
// // // //       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
// // // //         <div className="flex items-center gap-3 mb-10">
// // // //           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
// // // //             <Bug size={22} />
// // // //           </div>

// // // //           <div>
// // // //             <h1 className="text-xl font-bold">DevTrace</h1>
// // // //             <p className="text-xs text-zinc-500">Issue Investigation</p>
// // // //           </div>
// // // //         </div>

// // // //         <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
// // // //           Workspace
// // // //         </p>

// // // //         <nav className="space-y-2">
// // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium">
// // // //             <LayoutDashboard size={18} />
// // // //             Dashboard
// // // //           </button>

// // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm">
// // // //             <Bug size={18} />
// // // //             Issues
// // // //           </button>

// // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm">
// // // //             <Activity size={18} />
// // // //             Activity
// // // //           </button>
// // // //         </nav>

// // // //         <div className="mt-auto space-y-2">
// // // //           <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm">
// // // //             <Settings size={18} />
// // // //             Settings
// // // //           </button>

// // // //           <button
// // // //             onClick={logout}
// // // //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm"
// // // //           >
// // // //             <LogOut size={18} />
// // // //             Logout
// // // //           </button>
// // // //         </div>
// // // //       </aside>

// // // //       {/* Main content */}
// // // //       <main className="flex-1 min-w-0">
// // // //         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
// // // //           <div>
// // // //             <p className="text-sm text-zinc-500">Workspace / Overview</p>
// // // //             <h2 className="text-xl font-semibold mt-1">Dashboard</h2>
// // // //           </div>

// // // //           <div className="flex items-center gap-4">
// // // //             <button className="p-2 text-zinc-400 hover:text-white">
// // // //               <Bell size={19} />
// // // //             </button>

// // // //             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
// // // //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// // // //             </div>

// // // //             <div className="hidden sm:block">
// // // //               <p className="text-sm font-medium">{user?.name || "User"}</p>
// // // //               <p className="text-xs text-zinc-500">{user?.email || ""}</p>
// // // //             </div>
// // // //           </div>
// // // //         </header>

// // // //         <div className="p-6 lg:p-10">
// // // //           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
// // // //             <div>
// // // //               <h1 className="text-2xl font-bold">
// // // //                 Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
// // // //               </h1>

// // // //               <p className="text-zinc-400 text-sm mt-2">
// // // //                 Here’s what’s happening with your issues today.
// // // //               </p>
// // // //             </div>

// // // //             <button
// // // //               onClick={() => {
// // // //                 setCreateIssueError("");
// // // //                 setShowCreateIssue(true);
// // // //               }}
// // // //               className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
// // // //             >
// // // //               <Plus size={18} />
// // // //               Create Issue
// // // //             </button>
// // // //           </div>

// // // //           {error && (
// // // //             <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
// // // //               {error}
// // // //             </div>
// // // //           )}

// // // //           {/* Statistics */}
// // // //           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
// // // //             {statCards.map((card) => {
// // // //               const Icon = card.icon;

// // // //               return (
// // // //                 <div
// // // //                   key={card.title}
// // // //                   className="rounded-2xl border border-white/10 bg-[#111114] p-5"
// // // //                 >
// // // //                   <div className="flex items-center justify-between mb-5">
// // // //                     <p className="text-sm text-zinc-400">{card.title}</p>

// // // //                     <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
// // // //                       <Icon size={18} />
// // // //                     </div>
// // // //                   </div>

// // // //                   <h3 className="text-3xl font-bold">
// // // //                     {loading ? "—" : card.value}
// // // //                   </h3>

// // // //                   <p className="text-xs text-zinc-500 mt-3">
// // // //                     <ArrowUpRight size={13} className="inline mr-1" />
// // // //                     Your workspace overview
// // // //                   </p>
// // // //                 </div>
// // // //               );
// // // //             })}
// // // //           </div>

// // // //           {/* Issues table */}
// // // //           <div className="rounded-2xl border border-white/10 bg-[#111114] overflow-hidden">
// // // //             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-white/10">
// // // //               <div>
// // // //                 <h3 className="font-semibold">Recent Issues</h3>
// // // //                 <p className="text-xs text-zinc-500 mt-1">
// // // //                   Your latest bug reports and investigations
// // // //                 </p>
// // // //               </div>

// // // //               <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#09090b] border border-white/10">
// // // //                 <Search size={16} className="text-zinc-500" />

// // // //                 <input
// // // //                   value={searchTerm}
// // // //                   onChange={(event) => setSearchTerm(event.target.value)}
// // // //                   placeholder="Search issues..."
// // // //                   className="bg-transparent outline-none text-sm w-36"
// // // //                 />
// // // //               </div>
// // // //             </div>

// // // //             {loading ? (
// // // //               <div className="p-10 text-center text-zinc-500 text-sm">
// // // //                 Loading issues...
// // // //               </div>
// // // //             ) : filteredIssues.length === 0 ? (
// // // //               <div className="p-12 text-center">
// // // //                 <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
// // // //                   <Bug size={25} />
// // // //                 </div>

// // // //                 <h4 className="font-medium">
// // // //                   {searchTerm ? "No matching issues" : "No issues yet"}
// // // //                 </h4>

// // // //                 <p className="text-sm text-zinc-500 mt-2">
// // // //                   {searchTerm
// // // //                     ? "Try searching with another keyword."
// // // //                     : "Create your first issue to start investigating."}
// // // //                 </p>
// // // //               </div>
// // // //             ) : (
// // // //               <div className="overflow-x-auto">
// // // //                 <table className="w-full text-left">
// // // //                   <thead>
// // // //                     <tr className="text-xs text-zinc-500 border-b border-white/5">
// // // //                       <th className="px-5 py-4 font-medium">Issue</th>
// // // //                       <th className="px-5 py-4 font-medium">Severity</th>
// // // //                       <th className="px-5 py-4 font-medium">Priority</th>
// // // //                       <th className="px-5 py-4 font-medium">Status</th>
// // // //                     </tr>
// // // //                   </thead>

// // // //                   <tbody>
// // // //                     {filteredIssues.slice(0, 8).map((issue) => (
// // // //                       <tr
// // // //                         key={issue._id}
// // // //                         className="border-b border-white/5 hover:bg-white/[0.02]"
// // // //                       >
// // // //                         <td className="px-5 py-4">
// // // //                           <p className="text-xs text-violet-400 mb-1">
// // // //                             {issue.issueKey}
// // // //                           </p>

// // // //                           <p className="text-sm font-medium">{issue.title}</p>
// // // //                         </td>

// // // //                         <td className="px-5 py-4">
// // // //                           <span
// // // //                             className={`px-2.5 py-1 rounded-md text-xs ${
// // // //                               severityColor[issue.severity] ||
// // // //                               "text-zinc-400 bg-white/5"
// // // //                             }`}
// // // //                           >
// // // //                             {issue.severity}
// // // //                           </span>
// // // //                         </td>

// // // //                         <td className="px-5 py-4 text-sm text-zinc-300">
// // // //                           {issue.priority}
// // // //                         </td>

// // // //                         <td className="px-5 py-4">
// // // //                           <span
// // // //                             className={`px-2.5 py-1 rounded-md text-xs ${
// // // //                               statusColor[issue.status] ||
// // // //                               "text-zinc-400 bg-white/5"
// // // //                             }`}
// // // //                           >
// // // //                             {issue.status}
// // // //                           </span>
// // // //                         </td>
// // // //                       </tr>
// // // //                     ))}
// // // //                   </tbody>
// // // //                 </table>
// // // //               </div>
// // // //             )}
// // // //           </div>

// // // //           {/* Smart Triage information */}
// // // //           <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5 flex items-start gap-4">
// // // //             <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
// // // //               <AlertTriangle size={20} />
// // // //             </div>

// // // //             <div>
// // // //               <h3 className="font-semibold">Smart Triage</h3>

// // // //               <p className="text-sm text-zinc-400 mt-1">
// // // //                 DevTrace evaluates issue severity, priority, environment, and
// // // //                 impact to help prioritize investigations.
// // // //               </p>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </main>

// // // //       {/* Create Issue Modal */}
// // // //       {showCreateIssue && (
// // // //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
// // // //           <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
// // // //             <div className="flex items-center justify-between border-b border-white/10 p-6">
// // // //               <div>
// // // //                 <h2 className="text-xl font-semibold">Create New Issue</h2>

// // // //                 <p className="text-sm text-zinc-500 mt-1">
// // // //                   Report a bug or create an investigation.
// // // //                 </p>
// // // //               </div>

// // // //               <button
// // // //                 type="button"
// // // //                 onClick={() => setShowCreateIssue(false)}
// // // //                 className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
// // // //               >
// // // //                 <X size={20} />
// // // //               </button>
// // // //             </div>

// // // //             <form onSubmit={handleCreateIssue} className="p-6 space-y-5">
// // // //               {createIssueError && (
// // // //                 <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
// // // //                   {createIssueError}
// // // //                 </div>
// // // //               )}

// // // //               <div>
// // // //                 <label className="block text-sm text-zinc-300 mb-2">
// // // //                   Issue Title *
// // // //                 </label>

// // // //                 <input
// // // //                   name="title"
// // // //                   required
// // // //                   maxLength={150}
// // // //                   placeholder="e.g. Login button not responding"
// // // //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label className="block text-sm text-zinc-300 mb-2">
// // // //                   Description *
// // // //                 </label>

// // // //                 <textarea
// // // //                   name="description"
// // // //                   required
// // // //                   rows={4}
// // // //                   placeholder="Describe the issue and how it occurs..."
// // // //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500 resize-none"
// // // //                 />
// // // //               </div>

// // // //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// // // //                 <div>
// // // //                   <label className="block text-sm text-zinc-300 mb-2">
// // // //                     Severity *
// // // //                   </label>

// // // //                   <select
// // // //                     name="severity"
// // // //                     required
// // // //                     defaultValue="Medium"
// // // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // // //                   >
// // // //                     <option value="Critical">Critical</option>
// // // //                     <option value="High">High</option>
// // // //                     <option value="Medium">Medium</option>
// // // //                     <option value="Low">Low</option>
// // // //                   </select>
// // // //                 </div>

// // // //                 <div>
// // // //                   <label className="block text-sm text-zinc-300 mb-2">
// // // //                     Priority *
// // // //                   </label>

// // // //                   <select
// // // //                     name="priority"
// // // //                     required
// // // //                     defaultValue="Medium"
// // // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // // //                   >
// // // //                     <option value="Urgent">Urgent</option>
// // // //                     <option value="High">High</option>
// // // //                     <option value="Medium">Medium</option>
// // // //                     <option value="Low">Low</option>
// // // //                   </select>
// // // //                 </div>
// // // //               </div>

// // // //               <div>
// // // //                 <label className="block text-sm text-zinc-300 mb-2">
// // // //                   Environment
// // // //                 </label>

// // // //                 <input
// // // //                   name="environment"
// // // //                   placeholder="e.g. Windows 11, Chrome"
// // // //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // // //                 />
// // // //               </div>

// // // //               <div>
// // // //                 <label className="block text-sm text-zinc-300 mb-2">
// // // //                   Affected User Impact
// // // //                 </label>

// // // //                 <select
// // // //                   name="affectedUserImpact"
// // // //                   defaultValue=""
// // // //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // // //                 >
// // // //                   <option value="">Select impact</option>
// // // //                   <option value="All users">All users</option>
// // // //                   <option value="Many users">Many users</option>
// // // //                   <option value="Some users">Some users</option>
// // // //                   <option value="Single user">Single user</option>
// // // //                 </select>
// // // //               </div>

// // // //               <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
// // // //                 <button
// // // //                   type="button"
// // // //                   onClick={() => setShowCreateIssue(false)}
// // // //                   className="rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 hover:bg-white/5"
// // // //                 >
// // // //                   Cancel
// // // //                 </button>

// // // //                 <button
// // // //                   type="submit"
// // // //                   disabled={creatingIssue}
// // // //                   className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 disabled:opacity-50"
// // // //                 >
// // // //                   {creatingIssue ? "Creating..." : "Create Issue"}
// // // //                 </button>
// // // //               </div>
// // // //             </form>
// // // //           </div>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Dashboard;


// // // import { useEffect, useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import {
// // //   Bug,
// // //   LayoutDashboard,
// // //   CircleDot,
// // //   CheckCircle2,
// // //   Clock3,
// // //   Plus,
// // //   Search,
// // //   Bell,
// // //   Settings,
// // //   LogOut,
// // //   AlertTriangle,
// // //   ArrowUpRight,
// // //   Activity,
// // // } from "lucide-react";
// // // import { useAuth } from "../context/AuthContext";
// // // import { getDashboardStats, getIssues } from "../services/api";

// // // const Dashboard = () => {
// // //   const { user, logout } = useAuth();
// // //   const navigate = useNavigate();

// // //   const [stats, setStats] = useState(null);
// // //   const [issues, setIssues] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     const loadDashboard = async () => {
// // //       try {
// // //         const [statsData, issuesData] = await Promise.all([
// // //           getDashboardStats(),
// // //           getIssues(),
// // //         ]);

// // //         setStats(statsData.stats);
// // //         setIssues(issuesData.issues || []);
// // //       } catch (err) {
// // //         setError(err.message || "Unable to load dashboard.");
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     loadDashboard();
// // //   }, []);

// // //   const statCards = [
// // //     {
// // //       title: "Total Issues",
// // //       value: stats?.totalIssues ?? 0,
// // //       icon: Bug,
// // //       color: "text-violet-400",
// // //       bg: "bg-violet-500/10",
// // //     },
// // //     {
// // //       title: "Open Issues",
// // //       value: stats?.openIssues ?? 0,
// // //       icon: CircleDot,
// // //       color: "text-blue-400",
// // //       bg: "bg-blue-500/10",
// // //     },
// // //     {
// // //       title: "In Progress",
// // //       value: stats?.inProgressIssues ?? 0,
// // //       icon: Clock3,
// // //       color: "text-amber-400",
// // //       bg: "bg-amber-500/10",
// // //     },
// // //     {
// // //       title: "Resolved",
// // //       value: stats?.resolvedIssues ?? 0,
// // //       icon: CheckCircle2,
// // //       color: "text-emerald-400",
// // //       bg: "bg-emerald-500/10",
// // //     },
// // //   ];

// // //   const severityColor = {
// // //     Critical: "text-red-400 bg-red-500/10",
// // //     High: "text-orange-400 bg-orange-500/10",
// // //     Medium: "text-amber-400 bg-amber-500/10",
// // //     Low: "text-blue-400 bg-blue-500/10",
// // //   };

// // //   const statusColor = {
// // //     Open: "text-blue-400 bg-blue-500/10",
// // //     "In Progress": "text-amber-400 bg-amber-500/10",
// // //     "Under Review": "text-violet-400 bg-violet-500/10",
// // //     Resolved: "text-emerald-400 bg-emerald-500/10",
// // //     Reopened: "text-red-400 bg-red-500/10",
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-[#09090b] text-white flex">
// // //       {/* Sidebar */}
// // //       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
// // //         <div className="flex items-center gap-3 mb-10">
// // //           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
// // //             <Bug size={22} />
// // //           </div>

// // //           <div>
// // //             <h1 className="text-xl font-bold">DevTrace</h1>
// // //             <p className="text-xs text-zinc-500">Issue Investigation</p>
// // //           </div>
// // //         </div>

// // //         <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
// // //           Workspace
// // //         </p>

// // //         <nav className="space-y-2">
// // //           <button
// // //             onClick={() => navigate("/dashboard")}
// // //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
// // //           >
// // //             <LayoutDashboard size={18} />
// // //             Dashboard
// // //           </button>

// // //           {/* Issues navigation */}
// // //           <button
// // //             onClick={() => navigate("/issues")}
// // //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
// // //           >
// // //             <Bug size={18} />
// // //             Issues
// // //           </button>

// // //           <button
// // //             onClick={() => navigate("/activity")}
// // //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
// // //           >
// // //             <Activity size={18} />
// // //             Activity
// // //           </button>
// // //         </nav>

// // //         <div className="mt-auto space-y-2">
// // //           <button
// // //             onClick={() => navigate("/settings")}
// // //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm"
// // //           >
// // //             <Settings size={18} />
// // //             Settings
// // //           </button>

// // //           <button
// // //             onClick={logout}
// // //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm"
// // //           >
// // //             <LogOut size={18} />
// // //             Logout
// // //           </button>
// // //         </div>
// // //       </aside>

// // //       {/* Main content */}
// // //       <main className="flex-1 min-w-0">
// // //         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
// // //           <div>
// // //             <p className="text-sm text-zinc-500">Workspace / Overview</p>
// // //             <h2 className="text-xl font-semibold mt-1">Dashboard</h2>
// // //           </div>

// // //           <div className="flex items-center gap-4">
// // //             <button className="p-2 text-zinc-400 hover:text-white">
// // //               <Bell size={19} />
// // //             </button>

// // //             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
// // //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// // //             </div>

// // //             <div className="hidden sm:block">
// // //               <p className="text-sm font-medium">{user?.name || "User"}</p>
// // //               <p className="text-xs text-zinc-500">{user?.email || ""}</p>
// // //             </div>
// // //           </div>
// // //         </header>

// // //         <div className="p-6 lg:p-10">
// // //           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
// // //             <div>
// // //               <h1 className="text-2xl font-bold">
// // //                 Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
// // //               </h1>

// // //               <p className="text-zinc-400 text-sm mt-2">
// // //                 Here’s what’s happening with your issues today.
// // //               </p>
// // //             </div>

// // //             <button
// // //               onClick={() => navigate("/issues")}
// // //               className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
// // //             >
// // //               <Plus size={18} />
// // //               Create Issue
// // //             </button>
// // //           </div>

// // //           {error && (
// // //             <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
// // //               {error}
// // //             </div>
// // //           )}

// // //           {/* Statistics */}
// // //           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
// // //             {statCards.map((card) => {
// // //               const Icon = card.icon;

// // //               return (
// // //                 <div
// // //                   key={card.title}
// // //                   className="rounded-2xl border border-white/10 bg-[#111114] p-5"
// // //                 >
// // //                   <div className="flex items-center justify-between mb-5">
// // //                     <p className="text-sm text-zinc-400">{card.title}</p>

// // //                     <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
// // //                       <Icon size={18} />
// // //                     </div>
// // //                   </div>

// // //                   <h3 className="text-3xl font-bold">
// // //                     {loading ? "—" : card.value}
// // //                   </h3>

// // //                   <p className="text-xs text-zinc-500 mt-3">
// // //                     <ArrowUpRight size={13} className="inline mr-1" />
// // //                     Your workspace overview
// // //                   </p>
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>

// // //           {/* Issues table */}
// // //           <div className="rounded-2xl border border-white/10 bg-[#111114] overflow-hidden">
// // //             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-white/10">
// // //               <div>
// // //                 <h3 className="font-semibold">Recent Issues</h3>
// // //                 <p className="text-xs text-zinc-500 mt-1">
// // //                   Your latest bug reports and investigations
// // //                 </p>
// // //               </div>

// // //               <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#09090b] border border-white/10">
// // //                 <Search size={16} className="text-zinc-500" />

// // //                 <input
// // //                   placeholder="Search issues..."
// // //                   className="bg-transparent outline-none text-sm w-36"
// // //                 />
// // //               </div>
// // //             </div>

// // //             {loading ? (
// // //               <div className="p-10 text-center text-zinc-500 text-sm">
// // //                 Loading issues...
// // //               </div>
// // //             ) : issues.length === 0 ? (
// // //               <div className="p-12 text-center">
// // //                 <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
// // //                   <Bug size={25} />
// // //                 </div>

// // //                 <h4 className="font-medium">No issues yet</h4>

// // //                 <p className="text-sm text-zinc-500 mt-2">
// // //                   Create your first issue to start investigating.
// // //                 </p>
// // //               </div>
// // //             ) : (
// // //               <div className="overflow-x-auto">
// // //                 <table className="w-full text-left">
// // //                   <thead>
// // //                     <tr className="text-xs text-zinc-500 border-b border-white/5">
// // //                       <th className="px-5 py-4 font-medium">Issue</th>
// // //                       <th className="px-5 py-4 font-medium">Severity</th>
// // //                       <th className="px-5 py-4 font-medium">Priority</th>
// // //                       <th className="px-5 py-4 font-medium">Status</th>
// // //                     </tr>
// // //                   </thead>

// // //                   <tbody>
// // //                     {issues.slice(0, 8).map((issue) => (
// // //                       <tr
// // //                         key={issue._id}
// // //                         className="border-b border-white/5 hover:bg-white/[0.02]"
// // //                       >
// // //                         <td className="px-5 py-4">
// // //                           <p className="text-xs text-violet-400 mb-1">
// // //                             {issue.issueKey}
// // //                           </p>

// // //                           <p className="text-sm font-medium">{issue.title}</p>
// // //                         </td>

// // //                         <td className="px-5 py-4">
// // //                           <span
// // //                             className={`px-2.5 py-1 rounded-md text-xs ${
// // //                               severityColor[issue.severity] ||
// // //                               "text-zinc-400 bg-white/5"
// // //                             }`}
// // //                           >
// // //                             {issue.severity}
// // //                           </span>
// // //                         </td>

// // //                         <td className="px-5 py-4 text-sm text-zinc-300">
// // //                           {issue.priority}
// // //                         </td>

// // //                         <td className="px-5 py-4">
// // //                           <span
// // //                             className={`px-2.5 py-1 rounded-md text-xs ${
// // //                               statusColor[issue.status] ||
// // //                               "text-zinc-400 bg-white/5"
// // //                             }`}
// // //                           >
// // //                             {issue.status}
// // //                           </span>
// // //                         </td>
// // //                       </tr>
// // //                     ))}
// // //                   </tbody>
// // //                 </table>
// // //               </div>
// // //             )}
// // //           </div>

// // //           {/* Smart Triage information */}
// // //           <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5 flex items-start gap-4">
// // //             <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
// // //               <AlertTriangle size={20} />
// // //             </div>

// // //             <div>
// // //               <h3 className="font-semibold">Smart Triage</h3>

// // //               <p className="text-sm text-zinc-400 mt-1">
// // //                 DevTrace evaluates issue severity, priority, environment, and
// // //                 impact to help prioritize investigations.
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   );
// // // };

// // // export default Dashboard;

// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import {
// //   Bug,
// //   LayoutDashboard,
// //   CircleDot,
// //   CheckCircle2,
// //   Clock3,
// //   Plus,
// //   Search,
// //   Bell,
// //   Settings,
// //   LogOut,
// //   AlertTriangle,
// //   ArrowUpRight,
// //   Activity,
// // } from "lucide-react";
// // import { useAuth } from "../context/AuthContext";
// // import { getDashboardStats, getIssues } from "../services/api";

// // const Dashboard = () => {
// //   const { user, logout } = useAuth();
// //   const navigate = useNavigate();

// //   const [stats, setStats] = useState(null);
// //   const [issues, setIssues] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   // Dashboard search state
// //   const [searchTerm, setSearchTerm] = useState("");

// //   useEffect(() => {
// //     const loadDashboard = async () => {
// //       try {
// //         const [statsData, issuesData] = await Promise.all([
// //           getDashboardStats(),
// //           getIssues(),
// //         ]);

// //         setStats(statsData.stats);
// //         setIssues(issuesData.issues || []);
// //       } catch (err) {
// //         setError(err.message || "Unable to load dashboard.");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadDashboard();
// //   }, []);

// //   // Filter issues based on search term
// //   const filteredIssues = issues.filter((issue) => {
// //     const search = searchTerm.trim().toLowerCase();

// //     return (
// //       issue.title?.toLowerCase().includes(search) ||
// //       issue.issueKey?.toLowerCase().includes(search) ||
// //       issue.description?.toLowerCase().includes(search)
// //     );
// //   });

// //   const statCards = [
// //     {
// //       title: "Total Issues",
// //       value: stats?.totalIssues ?? 0,
// //       icon: Bug,
// //       color: "text-violet-400",
// //       bg: "bg-violet-500/10",
// //     },
// //     {
// //       title: "Open Issues",
// //       value: stats?.openIssues ?? 0,
// //       icon: CircleDot,
// //       color: "text-blue-400",
// //       bg: "bg-blue-500/10",
// //     },
// //     {
// //       title: "In Progress",
// //       value: stats?.inProgressIssues ?? 0,
// //       icon: Clock3,
// //       color: "text-amber-400",
// //       bg: "bg-amber-500/10",
// //     },
// //     {
// //       title: "Resolved",
// //       value: stats?.resolvedIssues ?? 0,
// //       icon: CheckCircle2,
// //       color: "text-emerald-400",
// //       bg: "bg-emerald-500/10",
// //     },
// //   ];

// //   const severityColor = {
// //     Critical: "text-red-400 bg-red-500/10",
// //     High: "text-orange-400 bg-orange-500/10",
// //     Medium: "text-amber-400 bg-amber-500/10",
// //     Low: "text-blue-400 bg-blue-500/10",
// //   };

// //   const statusColor = {
// //     Open: "text-blue-400 bg-blue-500/10",
// //     "In Progress": "text-amber-400 bg-amber-500/10",
// //     "Under Review": "text-violet-400 bg-violet-500/10",
// //     Resolved: "text-emerald-400 bg-emerald-500/10",
// //     Reopened: "text-red-400 bg-red-500/10",
// //   };

// //   return (
// //     <div className="min-h-screen bg-[#09090b] text-white flex">
// //       {/* Sidebar */}
// //       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
// //         <div className="flex items-center gap-3 mb-10">
// //           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
// //             <Bug size={22} />
// //           </div>

// //           <div>
// //             <h1 className="text-xl font-bold">DevTrace</h1>
// //             <p className="text-xs text-zinc-500">Issue Investigation</p>
// //           </div>
// //         </div>

// //         <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
// //           Workspace
// //         </p>

// //         <nav className="space-y-2">
// //           <button
// //             onClick={() => navigate("/dashboard")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
// //           >
// //             <LayoutDashboard size={18} />
// //             Dashboard
// //           </button>

// //           {/* Issues navigation */}
// //           <button
// //             onClick={() => navigate("/issues")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
// //           >
// //             <Bug size={18} />
// //             Issues
// //           </button>

// //           <button
// //             onClick={() => navigate("/activity")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
// //           >
// //             <Activity size={18} />
// //             Activity
// //           </button>
// //         </nav>

// //         <div className="mt-auto space-y-2">
// //           <button
// //             onClick={() => navigate("/settings")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm"
// //           >
// //             <Settings size={18} />
// //             Settings
// //           </button>

// //           <button
// //             onClick={logout}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm"
// //           >
// //             <LogOut size={18} />
// //             Logout
// //           </button>
// //         </div>
// //       </aside>

// //       {/* Main content */}
// //       <main className="flex-1 min-w-0">
// //         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
// //           <div>
// //             <p className="text-sm text-zinc-500">Workspace / Overview</p>
// //             <h2 className="text-xl font-semibold mt-1">Dashboard</h2>
// //           </div>

// //           <div className="flex items-center gap-4">
// //             <button className="p-2 text-zinc-400 hover:text-white">
// //               <Bell size={19} />
// //             </button>

// //             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
// //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// //             </div>

// //             <div className="hidden sm:block">
// //               <p className="text-sm font-medium">{user?.name || "User"}</p>
// //               <p className="text-xs text-zinc-500">{user?.email || ""}</p>
// //             </div>
// //           </div>
// //         </header>

// //         <div className="p-6 lg:p-10">
// //           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
// //             <div>
// //               <h1 className="text-2xl font-bold">
// //                 Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
// //               </h1>

// //               <p className="text-zinc-400 text-sm mt-2">
// //                 Here’s what’s happening with your issues today.
// //               </p>
// //             </div>

// //             <button
// //               onClick={() => navigate("/issues")}
// //               className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
// //             >
// //               <Plus size={18} />
// //               Create Issue
// //             </button>
// //           </div>

// //           {error && (
// //             <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
// //               {error}
// //             </div>
// //           )}

// //           {/* Statistics */}
// //           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
// //             {statCards.map((card) => {
// //               const Icon = card.icon;

// //               return (
// //                 <div
// //                   key={card.title}
// //                   className="rounded-2xl border border-white/10 bg-[#111114] p-5"
// //                 >
// //                   <div className="flex items-center justify-between mb-5">
// //                     <p className="text-sm text-zinc-400">{card.title}</p>

// //                     <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
// //                       <Icon size={18} />
// //                     </div>
// //                   </div>

// //                   <h3 className="text-3xl font-bold">
// //                     {loading ? "—" : card.value}
// //                   </h3>

// //                   <p className="text-xs text-zinc-500 mt-3">
// //                     <ArrowUpRight size={13} className="inline mr-1" />
// //                     Your workspace overview
// //                   </p>
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           {/* Issues table */}
// //           <div className="rounded-2xl border border-white/10 bg-[#111114] overflow-hidden">
// //             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-white/10">
// //               <div>
// //                 <h3 className="font-semibold">Recent Issues</h3>
// //                 <p className="text-xs text-zinc-500 mt-1">
// //                   Your latest bug reports and investigations
// //                 </p>
// //               </div>

// //               {/* Search input */}
// //               <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#09090b] border border-white/10">
// //                 <Search size={16} className="text-zinc-500" />

// //                 <input
// //                   value={searchTerm}
// //                   onChange={(event) => setSearchTerm(event.target.value)}
// //                   placeholder="Search issues..."
// //                   className="bg-transparent outline-none text-sm w-36"
// //                 />
// //               </div>
// //             </div>

// //             {loading ? (
// //               <div className="p-10 text-center text-zinc-500 text-sm">
// //                 Loading issues...
// //               </div>
// //             ) : filteredIssues.length === 0 ? (
// //               <div className="p-12 text-center">
// //                 <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
// //                   <Bug size={25} />
// //                 </div>

// //                 <h4 className="font-medium">
// //                   {searchTerm.trim() ? "No matching issues" : "No issues yet"}
// //                 </h4>

// //                 <p className="text-sm text-zinc-500 mt-2">
// //                   {searchTerm.trim()
// //                     ? "Try searching with a different keyword."
// //                     : "Create your first issue to start investigating."}
// //                 </p>
// //               </div>
// //             ) : (
// //               <div className="overflow-x-auto">
// //                 <table className="w-full text-left">
// //                   <thead>
// //                     <tr className="text-xs text-zinc-500 border-b border-white/5">
// //                       <th className="px-5 py-4 font-medium">Issue</th>
// //                       <th className="px-5 py-4 font-medium">Severity</th>
// //                       <th className="px-5 py-4 font-medium">Priority</th>
// //                       <th className="px-5 py-4 font-medium">Status</th>
// //                     </tr>
// //                   </thead>

// //                   <tbody>
// //                     {filteredIssues.slice(0, 8).map((issue) => (
// //                       <tr
// //                         key={issue._id}
// //                         className="border-b border-white/5 hover:bg-white/[0.02]"
// //                       >
// //                         <td className="px-5 py-4">
// //                           <p className="text-xs text-violet-400 mb-1">
// //                             {issue.issueKey}
// //                           </p>

// //                           <p className="text-sm font-medium">{issue.title}</p>
// //                         </td>

// //                         <td className="px-5 py-4">
// //                           <span
// //                             className={`px-2.5 py-1 rounded-md text-xs ${
// //                               severityColor[issue.severity] ||
// //                               "text-zinc-400 bg-white/5"
// //                             }`}
// //                           >
// //                             {issue.severity}
// //                           </span>
// //                         </td>

// //                         <td className="px-5 py-4 text-sm text-zinc-300">
// //                           {issue.priority}
// //                         </td>

// //                         <td className="px-5 py-4">
// //                           <span
// //                             className={`px-2.5 py-1 rounded-md text-xs ${
// //                               statusColor[issue.status] ||
// //                               "text-zinc-400 bg-white/5"
// //                             }`}
// //                           >
// //                             {issue.status}
// //                           </span>
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             )}
// //           </div>

// //           {/* Smart Triage information */}
// //           <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5 flex items-start gap-4">
// //             <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
// //               <AlertTriangle size={20} />
// //             </div>

// //             <div>
// //               <h3 className="font-semibold">Smart Triage</h3>

// //               <p className="text-sm text-zinc-400 mt-1">
// //                 DevTrace evaluates issue severity, priority, environment, and
// //                 impact to help prioritize investigations.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Dashboard;


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Bug,
//   LayoutDashboard,
//   CircleDot,
//   CheckCircle2,
//   Clock3,
//   Plus,
//   Search,
//   Bell,
//   Settings,
//   LogOut,
//   AlertTriangle,
//   ArrowUpRight,
//   Activity,
//   Kanban,
// } from "lucide-react";
// import { useAuth } from "../context/AuthContext";
// import { getDashboardStats, getIssues } from "../services/api";

// const Dashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [stats, setStats] = useState(null);
//   const [issues, setIssues] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     const loadDashboard = async () => {
//       try {
//         const [statsData, issuesData] = await Promise.all([
//           getDashboardStats(),
//           getIssues(),
//         ]);

//         setStats(statsData.stats);
//         setIssues(issuesData.issues || []);
//       } catch (err) {
//         setError(err.message || "Unable to load dashboard.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadDashboard();
//   }, []);

//   const filteredIssues = issues.filter((issue) => {
//     const search = searchTerm.trim().toLowerCase();

//     return (
//       issue.title?.toLowerCase().includes(search) ||
//       issue.issueKey?.toLowerCase().includes(search) ||
//       issue.description?.toLowerCase().includes(search)
//     );
//   });

//   const statCards = [
//     {
//       title: "Total Issues",
//       value: stats?.totalIssues ?? 0,
//       icon: Bug,
//       color: "text-violet-400",
//       bg: "bg-violet-500/10",
//     },
//     {
//       title: "Open Issues",
//       value: stats?.openIssues ?? 0,
//       icon: CircleDot,
//       color: "text-blue-400",
//       bg: "bg-blue-500/10",
//     },
//     {
//       title: "In Progress",
//       value: stats?.inProgressIssues ?? 0,
//       icon: Clock3,
//       color: "text-amber-400",
//       bg: "bg-amber-500/10",
//     },
//     {
//       title: "Resolved",
//       value: stats?.resolvedIssues ?? 0,
//       icon: CheckCircle2,
//       color: "text-emerald-400",
//       bg: "bg-emerald-500/10",
//     },
//   ];

//   const severityColor = {
//     Critical: "text-red-400 bg-red-500/10",
//     High: "text-orange-400 bg-orange-500/10",
//     Medium: "text-amber-400 bg-amber-500/10",
//     Low: "text-blue-400 bg-blue-500/10",
//   };

//   const statusColor = {
//     Open: "text-blue-400 bg-blue-500/10",
//     "In Progress": "text-amber-400 bg-amber-500/10",
//     "Under Review": "text-violet-400 bg-violet-500/10",
//     Resolved: "text-emerald-400 bg-emerald-500/10",
//     Reopened: "text-red-400 bg-red-500/10",
//   };

//   return (
//     <div className="min-h-screen bg-[#09090b] text-white flex">
//       {/* Sidebar */}
//       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
//         <div className="flex items-center gap-3 mb-10">
//           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
//             <Bug size={22} />
//           </div>

//           <div>
//             <h1 className="text-xl font-bold">DevTrace</h1>
//             <p className="text-xs text-zinc-500">Issue Investigation</p>
//           </div>
//         </div>

//         <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
//           Workspace
//         </p>

//         <nav className="space-y-2">
//           <button
//             onClick={() => navigate("/dashboard")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
//           >
//             <LayoutDashboard size={18} />
//             Dashboard
//           </button>

//           <button
//             onClick={() => navigate("/issues")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
//           >
//             <Bug size={18} />
//             Issues
//           </button>

//           {/* Kanban Board navigation */}
//           <button
//             onClick={() => navigate("/board")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
//           >
//             <Kanban size={18} />
//             Board
//           </button>

//           <button
//             onClick={() => navigate("/activity")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
//           >
//             <Activity size={18} />
//             Activity
//           </button>
//         </nav>

//         <div className="mt-auto space-y-2">
//           <button
//             onClick={() => navigate("/settings")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm"
//           >
//             <Settings size={18} />
//             Settings
//           </button>

//           <button
//             onClick={logout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm"
//           >
//             <LogOut size={18} />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main content */}
//       <main className="flex-1 min-w-0">
//         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
//           <div>
//             <p className="text-sm text-zinc-500">Workspace / Overview</p>
//             <h2 className="text-xl font-semibold mt-1">Dashboard</h2>
//           </div>

//           <div className="flex items-center gap-4">
//             <button className="p-2 text-zinc-400 hover:text-white">
//               <Bell size={19} />
//             </button>

//             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
//               {user?.name?.charAt(0)?.toUpperCase() || "U"}
//             </div>

//             <div className="hidden sm:block">
//               <p className="text-sm font-medium">{user?.name || "User"}</p>
//               <p className="text-xs text-zinc-500">{user?.email || ""}</p>
//             </div>
//           </div>
//         </header>

//         <div className="p-6 lg:p-10">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl font-bold">
//                 Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
//               </h1>

//               <p className="text-zinc-400 text-sm mt-2">
//                 Here’s what’s happening with your issues today.
//               </p>
//             </div>

//             <button
//               onClick={() => navigate("/issues")}
//               className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
//             >
//               <Plus size={18} />
//               Create Issue
//             </button>
//           </div>

//           {error && (
//             <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
//               {error}
//             </div>
//           )}

//           {/* Statistics */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
//             {statCards.map((card) => {
//               const Icon = card.icon;

//               return (
//                 <div
//                   key={card.title}
//                   className="rounded-2xl border border-white/10 bg-[#111114] p-5"
//                 >
//                   <div className="flex items-center justify-between mb-5">
//                     <p className="text-sm text-zinc-400">{card.title}</p>

//                     <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
//                       <Icon size={18} />
//                     </div>
//                   </div>

//                   <h3 className="text-3xl font-bold">
//                     {loading ? "—" : card.value}
//                   </h3>

//                   <p className="text-xs text-zinc-500 mt-3">
//                     <ArrowUpRight size={13} className="inline mr-1" />
//                     Your workspace overview
//                   </p>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Issues table */}
//           <div className="rounded-2xl border border-white/10 bg-[#111114] overflow-hidden">
//             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-white/10">
//               <div>
//                 <h3 className="font-semibold">Recent Issues</h3>
//                 <p className="text-xs text-zinc-500 mt-1">
//                   Your latest bug reports and investigations
//                 </p>
//               </div>

//               <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#09090b] border border-white/10">
//                 <Search size={16} className="text-zinc-500" />

//                 <input
//                   value={searchTerm}
//                   onChange={(event) => setSearchTerm(event.target.value)}
//                   placeholder="Search issues..."
//                   className="bg-transparent outline-none text-sm w-36"
//                 />
//               </div>
//             </div>

//             {loading ? (
//               <div className="p-10 text-center text-zinc-500 text-sm">
//                 Loading issues...
//               </div>
//             ) : filteredIssues.length === 0 ? (
//               <div className="p-12 text-center">
//                 <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
//                   <Bug size={25} />
//                 </div>

//                 <h4 className="font-medium">
//                   {searchTerm.trim() ? "No matching issues" : "No issues yet"}
//                 </h4>

//                 <p className="text-sm text-zinc-500 mt-2">
//                   {searchTerm.trim()
//                     ? "Try searching with a different keyword."
//                     : "Create your first issue to start investigating."}
//                 </p>
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full text-left">
//                   <thead>
//                     <tr className="text-xs text-zinc-500 border-b border-white/5">
//                       <th className="px-5 py-4 font-medium">Issue</th>
//                       <th className="px-5 py-4 font-medium">Severity</th>
//                       <th className="px-5 py-4 font-medium">Priority</th>
//                       <th className="px-5 py-4 font-medium">Status</th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {filteredIssues.slice(0, 8).map((issue) => (
//                       <tr
//                         key={issue._id}
//                         className="border-b border-white/5 hover:bg-white/[0.02]"
//                       >
//                         <td className="px-5 py-4">
//                           <p className="text-xs text-violet-400 mb-1">
//                             {issue.issueKey}
//                           </p>

//                           <p className="text-sm font-medium">{issue.title}</p>
//                         </td>

//                         <td className="px-5 py-4">
//                           <span
//                             className={`px-2.5 py-1 rounded-md text-xs ${
//                               severityColor[issue.severity] ||
//                               "text-zinc-400 bg-white/5"
//                             }`}
//                           >
//                             {issue.severity}
//                           </span>
//                         </td>

//                         <td className="px-5 py-4 text-sm text-zinc-300">
//                           {issue.priority}
//                         </td>

//                         <td className="px-5 py-4">
//                           <span
//                             className={`px-2.5 py-1 rounded-md text-xs ${
//                               statusColor[issue.status] ||
//                               "text-zinc-400 bg-white/5"
//                             }`}
//                           >
//                             {issue.status}
//                           </span>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>

//           {/* Smart Triage information */}
//           <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5 flex items-start gap-4">
//             <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
//               <AlertTriangle size={20} />
//             </div>

//             <div>
//               <h3 className="font-semibold">Smart Triage</h3>

//               <p className="text-sm text-zinc-400 mt-1">
//                 DevTrace evaluates issue severity, priority, environment, and
//                 impact to help prioritize investigations.
//               </p>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Dashboard;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bug,
  LayoutDashboard,
  CircleDot,
  CheckCircle2,
  Clock3,
  Plus,
  Search,
  Bell,
  Settings,
  LogOut,
  AlertTriangle,
  ArrowUpRight,
  Activity,
  Kanban,
  BarChart3,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats, getIssues } from "../services/api";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsData, issuesData] = await Promise.all([
          getDashboardStats(),
          getIssues(),
        ]);

        setStats(statsData.stats);
        setIssues(issuesData.issues || []);
      } catch (err) {
        setError(err.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const filteredIssues = issues.filter((issue) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      issue.title?.toLowerCase().includes(search) ||
      issue.issueKey?.toLowerCase().includes(search) ||
      issue.description?.toLowerCase().includes(search)
    );
  });

  const statCards = [
    {
      title: "Total Issues",
      value: stats?.totalIssues ?? 0,
      icon: Bug,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      title: "Open Issues",
      value: stats?.openIssues ?? 0,
      icon: CircleDot,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "In Progress",
      value: stats?.inProgressIssues ?? 0,
      icon: Clock3,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      title: "Resolved",
      value: stats?.resolvedIssues ?? 0,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  const severityColor = {
    Critical: "text-red-400 bg-red-500/10",
    High: "text-orange-400 bg-orange-500/10",
    Medium: "text-amber-400 bg-amber-500/10",
    Low: "text-blue-400 bg-blue-500/10",
  };

  const statusColor = {
    Open: "text-blue-400 bg-blue-500/10",
    "In Progress": "text-amber-400 bg-amber-500/10",
    "Under Review": "text-violet-400 bg-violet-500/10",
    Resolved: "text-emerald-400 bg-emerald-500/10",
    Reopened: "text-red-400 bg-red-500/10",
  };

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
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <button
            onClick={() => navigate("/issues")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
          >
            <Bug size={18} />
            Issues
          </button>

          {/* Kanban Board navigation */}
          <button
            onClick={() => navigate("/board")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
          >
            <Kanban size={18} />
            Board
          </button>

          {/* Insights navigation */}
          <button
            onClick={() => navigate("/insights")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
          >
            <BarChart3 size={18} />
            Insights
          </button>

          <button
            onClick={() => navigate("/activity")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
          >
            <Activity size={18} />
            Activity
          </button>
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

      {/* Main content */}
      <main className="flex-1 min-w-0">
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
          <div>
            <p className="text-sm text-zinc-500">Workspace / Overview</p>
            <h2 className="text-xl font-semibold mt-1">Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-zinc-400 hover:text-white">
              <Bell size={19} />
            </button>

            <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-medium">{user?.name || "User"}</p>
              <p className="text-xs text-zinc-500">{user?.email || ""}</p>
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold">
                Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
              </h1>

              <p className="text-zinc-400 text-sm mt-2">
                Here’s what’s happening with your issues today.
              </p>
            </div>

            <button
              onClick={() => navigate("/issues")}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-medium transition-colors"
            >
              <Plus size={18} />
              Create Issue
            </button>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
            {statCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#111114] p-5"
                >
                  <div className="flex items-center justify-between mb-5">
                    <p className="text-sm text-zinc-400">{card.title}</p>

                    <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold">
                    {loading ? "—" : card.value}
                  </h3>

                  <p className="text-xs text-zinc-500 mt-3">
                    <ArrowUpRight size={13} className="inline mr-1" />
                    Your workspace overview
                  </p>
                </div>
              );
            })}
          </div>

          {/* Issues table */}
          <div className="rounded-2xl border border-white/10 bg-[#111114] overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-white/10">
              <div>
                <h3 className="font-semibold">Recent Issues</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Your latest bug reports and investigations
                </p>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#09090b] border border-white/10">
                <Search size={16} className="text-zinc-500" />

                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search issues..."
                  className="bg-transparent outline-none text-sm w-36"
                />
              </div>
            </div>

            {loading ? (
              <div className="p-10 text-center text-zinc-500 text-sm">
                Loading issues...
              </div>
            ) : filteredIssues.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
                  <Bug size={25} />
                </div>

                <h4 className="font-medium">
                  {searchTerm.trim() ? "No matching issues" : "No issues yet"}
                </h4>

                <p className="text-sm text-zinc-500 mt-2">
                  {searchTerm.trim()
                    ? "Try searching with a different keyword."
                    : "Create your first issue to start investigating."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-xs text-zinc-500 border-b border-white/5">
                      <th className="px-5 py-4 font-medium">Issue</th>
                      <th className="px-5 py-4 font-medium">Severity</th>
                      <th className="px-5 py-4 font-medium">Priority</th>
                      <th className="px-5 py-4 font-medium">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredIssues.slice(0, 8).map((issue) => (
                      <tr
                        key={issue._id}
                        className="border-b border-white/5 hover:bg-white/[0.02]"
                      >
                        <td className="px-5 py-4">
                          <p className="text-xs text-violet-400 mb-1">
                            {issue.issueKey}
                          </p>

                          <p className="text-sm font-medium">{issue.title}</p>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-md text-xs ${
                              severityColor[issue.severity] ||
                              "text-zinc-400 bg-white/5"
                            }`}
                          >
                            {issue.severity}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-sm text-zinc-300">
                          {issue.priority}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-md text-xs ${
                              statusColor[issue.status] ||
                              "text-zinc-400 bg-white/5"
                            }`}
                          >
                            {issue.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Smart Triage information */}
          <div className="mt-6 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5 flex items-start gap-4">
            <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
              <AlertTriangle size={20} />
            </div>

            <div>
              <h3 className="font-semibold">Smart Triage</h3>

              <p className="text-sm text-zinc-400 mt-1">
                DevTrace evaluates issue severity, priority, environment, and
                impact to help prioritize investigations.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
