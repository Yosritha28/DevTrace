
// // // import { useEffect, useMemo, useState } from "react";
// // // import {
// // //   Activity,
// // //   Bug,
// // //   LayoutDashboard,
// // //   Search,
// // //   Plus,
// // //   Pencil,
// // //   Trash2,
// // //   Eye,
// // //   RefreshCw,
// // //   LogOut,
// // //   Settings,
// // //   X,
// // //   AlertTriangle,
// // //   Clock3,
// // //   CheckCircle2,
// // //   CircleDot,
// // // } from "lucide-react";
// // // import { Link, useNavigate } from "react-router-dom";
// // // import { useAuth } from "../context/AuthContext";
// // // import { getIssues, updateIssue, deleteIssue, createIssue } from "../services/api";

// // // const statuses = ["Open", "In Progress", "Under Review", "Resolved", "Reopened"];
// // // const severities = ["Critical", "High", "Medium", "Low"];
// // // const priorities = ["Urgent", "High", "Medium", "Low"];

// // // const statusColors = {
// // //   Open: "text-blue-400 bg-blue-500/10",
// // //   "In Progress": "text-amber-400 bg-amber-500/10",
// // //   "Under Review": "text-violet-400 bg-violet-500/10",
// // //   Resolved: "text-emerald-400 bg-emerald-500/10",
// // //   Reopened: "text-red-400 bg-red-500/10",
// // // };

// // // const severityColors = {
// // //   Critical: "text-red-400 bg-red-500/10",
// // //   High: "text-orange-400 bg-orange-500/10",
// // //   Medium: "text-amber-400 bg-amber-500/10",
// // //   Low: "text-blue-400 bg-blue-500/10",
// // // };

// // // const emptyForm = {
// // //   title: "",
// // //   description: "",
// // //   severity: "Medium",
// // //   priority: "Medium",
// // //   status: "Open",
// // //   environment: "",
// // //   assignee: "",
// // //   affectedUserImpact: "",
// // //   reproductionSteps: "",
// // //   expectedResult: "",
// // //   actualResult: "",
// // // };

// // // const Issues = () => {
// // //   const { user, logout } = useAuth();
// // //   const navigate = useNavigate();

// // //   const [issues, setIssues] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");
// // //   const [success, setSuccess] = useState("");

// // //   const [search, setSearch] = useState("");
// // //   const [statusFilter, setStatusFilter] = useState("");
// // //   const [severityFilter, setSeverityFilter] = useState("");
// // //   const [priorityFilter, setPriorityFilter] = useState("");
// // //   const [sortBy, setSortBy] = useState("recent");

// // //   const [modal, setModal] = useState("");
// // //   const [selectedIssue, setSelectedIssue] = useState(null);
// // //   const [form, setForm] = useState(emptyForm);
// // //   const [saving, setSaving] = useState(false);

// // //   const loadIssues = async () => {
// // //     try {
// // //       setLoading(true);
// // //       setError("");
// // //       const data = await getIssues();
// // //       setIssues(data.issues || []);
// // //     } catch (err) {
// // //       setError(err.message || "Unable to load issues.");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     loadIssues();
// // //   }, []);

// // //   const filteredIssues = useMemo(() => {
// // //     let result = [...issues];

// // //     if (search.trim()) {
// // //       const query = search.toLowerCase();
// // //       result = result.filter(
// // //         (issue) =>
// // //           issue.title?.toLowerCase().includes(query) ||
// // //           issue.issueKey?.toLowerCase().includes(query) ||
// // //           issue.description?.toLowerCase().includes(query)
// // //       );
// // //     }

// // //     if (statusFilter) {
// // //       result = result.filter((issue) => issue.status === statusFilter);
// // //     }

// // //     if (severityFilter) {
// // //       result = result.filter((issue) => issue.severity === severityFilter);
// // //     }

// // //     if (priorityFilter) {
// // //       result = result.filter((issue) => issue.priority === priorityFilter);
// // //     }

// // //     if (sortBy === "recent") {
// // //       result.sort(
// // //         (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
// // //       );
// // //     } else if (sortBy === "oldest") {
// // //       result.sort(
// // //         (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
// // //       );
// // //     } else if (sortBy === "priority") {
// // //       const priorityOrder = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
// // //       result.sort(
// // //         (a, b) =>
// // //           (priorityOrder[a.priority] ?? 4) -
// // //           (priorityOrder[b.priority] ?? 4)
// // //       );
// // //     }

// // //     return result;
// // //   }, [issues, search, statusFilter, severityFilter, priorityFilter, sortBy]);

// // //   const openCreateModal = () => {
// // //     setSelectedIssue(null);
// // //     setForm(emptyForm);
// // //     setError("");
// // //     setSuccess("");
// // //     setModal("create");
// // //   };

// // //   const openEditModal = (issue) => {
// // //     setSelectedIssue(issue);
// // //     setForm({
// // //       ...emptyForm,
// // //       ...issue,
// // //     });
// // //     setError("");
// // //     setSuccess("");
// // //     setModal("edit");
// // //   };

// // //   const openViewModal = (issue) => {
// // //     setSelectedIssue(issue);
// // //     setModal("view");
// // //   };

// // //   const closeModal = () => {
// // //     setModal("");
// // //     setSelectedIssue(null);
// // //     setForm(emptyForm);
// // //   };

// // //   const handleFormChange = (event) => {
// // //     const { name, value } = event.target;
// // //     setForm((previous) => ({
// // //       ...previous,
// // //       [name]: value,
// // //     }));
// // //   };

// // //   const handleSave = async (event) => {
// // //     event.preventDefault();

// // //     if (!form.title.trim() || !form.description.trim()) {
// // //       setError("Issue title and description are required.");
// // //       return;
// // //     }

// // //     try {
// // //       setSaving(true);
// // //       setError("");

// // //       if (modal === "create") {
// // //         await createIssue(form);
// // //         setSuccess("Issue created successfully.");
// // //       } else {
// // //         await updateIssue(selectedIssue._id, form);
// // //         setSuccess("Issue updated successfully.");
// // //       }

// // //       closeModal();
// // //       await loadIssues();
// // //     } catch (err) {
// // //       setError(err.message || "Unable to save issue.");
// // //     } finally {
// // //       setSaving(false);
// // //     }
// // //   };

// // //   const handleStatusChange = async (issue, newStatus) => {
// // //     try {
// // //       setError("");
// // //       await updateIssue(issue._id, { status: newStatus });
// // //       await loadIssues();
// // //       setSuccess(`${issue.issueKey} status updated.`);
// // //     } catch (err) {
// // //       setError(err.message || "Unable to update status.");
// // //     }
// // //   };

// // //   const handleDelete = async (issue) => {
// // //     const confirmed = window.confirm(
// // //       `Are you sure you want to delete ${issue.issueKey} — ${issue.title}?`
// // //     );

// // //     if (!confirmed) return;

// // //     try {
// // //       setError("");
// // //       await deleteIssue(issue._id);
// // //       await loadIssues();
// // //       setSuccess(`${issue.issueKey} deleted successfully.`);
// // //     } catch (err) {
// // //       setError(err.message || "Unable to delete issue.");
// // //     }
// // //   };

// // //   const handleLogout = () => {
// // //     logout();
// // //     navigate("/login");
// // //   };

// // //   const formatDate = (date) => {
// // //     if (!date) return "—";
// // //     return new Date(date).toLocaleDateString("en-US", {
// // //       month: "short",
// // //       day: "numeric",
// // //       year: "numeric",
// // //     });
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-[#09090b] text-white flex">
// // //       {/* Sidebar */}
// // //       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
// // //         <div className="flex items-center gap-3 mb-10">
// // //           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
// // //             <Bug size={21} />
// // //           </div>
// // //           <div>
// // //             <h1 className="text-lg font-bold">DevTrace</h1>
// // //             <p className="text-xs text-slate-500">Issue Investigation</p>
// // //           </div>
// // //         </div>

// // //         <p className="text-xs text-slate-600 tracking-widest mb-4">
// // //           WORKSPACE
// // //         </p>

// // //         <nav className="space-y-2">
// // //           <Link
// // //             to="/dashboard"
// // //             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
// // //           >
// // //             <LayoutDashboard size={18} />
// // //             Dashboard
// // //           </Link>

// // //           <Link
// // //             to="/issues"
// // //             className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/20 text-violet-400"
// // //           >
// // //             <Bug size={18} />
// // //             Issues
// // //           </Link>

// // //           <Link
// // //             to="/activity"
// // //             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
// // //           >
// // //             <Activity size={18} />
// // //             Activity
// // //           </Link>
// // //         </nav>

// // //         <div className="mt-auto space-y-2">
// // //           <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition">
// // //             <Settings size={18} />
// // //             Settings
// // //           </button>

// // //           <button
// // //             onClick={handleLogout}
// // //             className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition"
// // //           >
// // //             <LogOut size={18} />
// // //             Logout
// // //           </button>
// // //         </div>
// // //       </aside>

// // //       {/* Main */}
// // //       <main className="flex-1 min-w-0">
// // //         <header className="h-20 border-b border-white/10 px-6 md:px-10 flex items-center justify-between">
// // //           <div>
// // //             <p className="text-xs text-slate-500">Workspace / Management</p>
// // //             <h2 className="text-xl font-semibold">Issues</h2>
// // //           </div>

// // //           <div className="flex items-center gap-3">
// // //             <div className="hidden sm:block text-right">
// // //               <p className="text-sm font-medium">{user?.name || "User"}</p>
// // //               <p className="text-xs text-slate-500">{user?.email || ""}</p>
// // //             </div>
// // //             <div className="w-10 h-10 rounded-full bg-violet-600/20 text-violet-400 flex items-center justify-center font-semibold">
// // //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// // //             </div>
// // //           </div>
// // //         </header>

// // //         <section className="p-6 md:p-10">
// // //           <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
// // //             <div>
// // //               <h1 className="text-2xl font-bold">Issue Management</h1>
// // //               <p className="text-sm text-slate-500 mt-2">
// // //                 Track, investigate, and manage your bug reports.
// // //               </p>
// // //             </div>

// // //             <button
// // //               onClick={openCreateModal}
// // //               className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 transition"
// // //             >
// // //               <Plus size={18} />
// // //               Create Issue
// // //             </button>
// // //           </div>

// // //           {/* Alerts */}
// // //           {error && !modal && (
// // //             <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
// // //               {error}
// // //             </div>
// // //           )}

// // //           {success && (
// // //             <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400 flex justify-between">
// // //               {success}
// // //               <button onClick={() => setSuccess("")}>
// // //                 <X size={16} />
// // //               </button>
// // //             </div>
// // //           )}

// // //           {/* Filters */}
// // //           <div className="rounded-2xl border border-white/10 bg-[#111114] p-4 mb-6">
// // //             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
// // //               <div className="relative xl:col-span-2">
// // //                 <Search
// // //                   size={17}
// // //                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
// // //                 />
// // //                 <input
// // //                   value={search}
// // //                   onChange={(e) => setSearch(e.target.value)}
// // //                   placeholder="Search by title, key, description..."
// // //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500"
// // //                 />
// // //               </div>

// // //               <select
// // //                 value={statusFilter}
// // //                 onChange={(e) => setStatusFilter(e.target.value)}
// // //                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
// // //               >
// // //                 <option value="">All Statuses</option>
// // //                 {statuses.map((status) => (
// // //                   <option key={status} value={status}>
// // //                     {status}
// // //                   </option>
// // //                 ))}
// // //               </select>

// // //               <select
// // //                 value={severityFilter}
// // //                 onChange={(e) => setSeverityFilter(e.target.value)}
// // //                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
// // //               >
// // //                 <option value="">All Severities</option>
// // //                 {severities.map((severity) => (
// // //                   <option key={severity} value={severity}>
// // //                     {severity}
// // //                   </option>
// // //                 ))}
// // //               </select>

// // //               <select
// // //                 value={priorityFilter}
// // //                 onChange={(e) => setPriorityFilter(e.target.value)}
// // //                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
// // //               >
// // //                 <option value="">All Priorities</option>
// // //                 {priorities.map((priority) => (
// // //                   <option key={priority} value={priority}>
// // //                     {priority}
// // //                   </option>
// // //                 ))}
// // //               </select>
// // //             </div>

// // //             <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
// // //               <p className="text-xs text-slate-500">
// // //                 Showing {filteredIssues.length} of {issues.length} issues
// // //               </p>

// // //               <div className="flex items-center gap-3">
// // //                 <select
// // //                   value={sortBy}
// // //                   onChange={(e) => setSortBy(e.target.value)}
// // //                   className="rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-xs text-slate-300 outline-none"
// // //                 >
// // //                   <option value="recent">Most Recent</option>
// // //                   <option value="oldest">Oldest</option>
// // //                   <option value="priority">Priority</option>
// // //                 </select>

// // //                 <button
// // //                   onClick={loadIssues}
// // //                   className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white transition"
// // //                 >
// // //                   <RefreshCw size={14} />
// // //                   Refresh
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Issues Table */}
// // //           <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
// // //             <div className="border-b border-white/10 px-5 py-4">
// // //               <h3 className="font-semibold">All Issues</h3>
// // //               <p className="text-xs text-slate-500 mt-1">
// // //                 Your reported bugs and investigations
// // //               </p>
// // //             </div>

// // //             {loading ? (
// // //               <div className="p-16 text-center text-slate-500">
// // //                 Loading issues...
// // //               </div>
// // //             ) : filteredIssues.length === 0 ? (
// // //               <div className="p-16 text-center">
// // //                 <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
// // //                   <Bug size={24} />
// // //                 </div>
// // //                 <h3 className="font-semibold">No issues found</h3>
// // //                 <p className="mt-2 text-sm text-slate-500">
// // //                   Try changing your filters or create a new issue.
// // //                 </p>
// // //               </div>
// // //             ) : (
// // //               <div className="overflow-x-auto">
// // //                 <table className="w-full min-w-[900px]">
// // //                   <thead>
// // //                     <tr className="border-b border-white/[0.04] text-xs text-slate-500">
// // //                       <th className="px-5 py-4 text-left font-medium">Issue</th>
// // //                       <th className="px-5 py-4 text-left font-medium">Severity</th>
// // //                       <th className="px-5 py-4 text-left font-medium">Priority</th>
// // //                       <th className="px-5 py-4 text-left font-medium">Status</th>
// // //                       <th className="px-5 py-4 text-left font-medium">Reported</th>
// // //                       <th className="px-5 py-4 text-right font-medium">Actions</th>
// // //                     </tr>
// // //                   </thead>

// // //                   <tbody>
// // //                     {filteredIssues.map((issue) => (
// // //                       <tr
// // //                         key={issue._id}
// // //                         className="border-b border-white/[0.04] transition hover:bg-white/[0.02]"
// // //                       >
// // //                         <td className="px-5 py-4">
// // //                           <div className="flex items-center gap-3">
// // //                             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-slate-400">
// // //                               <Bug size={16} />
// // //                             </div>
// // //                             <div>
// // //                               <p className="text-xs text-violet-400">
// // //                                 {issue.issueKey}
// // //                               </p>
// // //                               <p className="mt-1 max-w-xs truncate text-sm font-medium text-slate-200">
// // //                                 {issue.title}
// // //                               </p>
// // //                             </div>
// // //                           </div>
// // //                         </td>

// // //                         <td className="px-5 py-4">
// // //                           <span
// // //                             className={`rounded-lg px-2.5 py-1 text-xs ${
// // //                               severityColors[issue.severity] ||
// // //                               "text-slate-400 bg-white/5"
// // //                             }`}
// // //                           >
// // //                             {issue.severity}
// // //                           </span>
// // //                         </td>

// // //                         <td className="px-5 py-4 text-sm text-slate-300">
// // //                           {issue.priority}
// // //                         </td>

// // //                         <td className="px-5 py-4">
// // //                           <select
// // //                             value={issue.status}
// // //                             onChange={(e) =>
// // //                               handleStatusChange(issue, e.target.value)
// // //                             }
// // //                             className={`rounded-lg border border-white/5 bg-[#09090b] px-2.5 py-1.5 text-xs outline-none ${
// // //                               statusColors[issue.status] || "text-slate-400"
// // //                             }`}
// // //                           >
// // //                             {statuses.map((status) => (
// // //                               <option key={status} value={status}>
// // //                                 {status}
// // //                               </option>
// // //                             ))}
// // //                           </select>
// // //                         </td>

// // //                         <td className="px-5 py-4 text-xs text-slate-500">
// // //                           {formatDate(issue.createdAt)}
// // //                         </td>

// // //                         <td className="px-5 py-4">
// // //                           <div className="flex justify-end gap-2">
// // //                             <button
// // //                               title="View issue"
// // //                               onClick={() => openViewModal(issue)}
// // //                               className="rounded-lg p-2 text-slate-500 hover:bg-blue-500/10 hover:text-blue-400 transition"
// // //                             >
// // //                               <Eye size={16} />
// // //                             </button>

// // //                             <button
// // //                               title="Edit issue"
// // //                               onClick={() => openEditModal(issue)}
// // //                               className="rounded-lg p-2 text-slate-500 hover:bg-violet-500/10 hover:text-violet-400 transition"
// // //                             >
// // //                               <Pencil size={16} />
// // //                             </button>

// // //                             <button
// // //                               title="Delete issue"
// // //                               onClick={() => handleDelete(issue)}
// // //                               className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition"
// // //                             >
// // //                               <Trash2 size={16} />
// // //                             </button>
// // //                           </div>
// // //                         </td>
// // //                       </tr>
// // //                     ))}
// // //                   </tbody>
// // //                 </table>
// // //               </div>
// // //             )}
// // //           </div>

// // //           <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
// // //             <span>DevTrace · Smart Bug & Issue Investigation Workspace</span>
// // //             <span className="flex items-center gap-2">
// // //               <Activity size={13} />
// // //               Issue management
// // //             </span>
// // //           </footer>
// // //         </section>
// // //       </main>

// // //       {/* Create / Edit Modal */}
// // //       {(modal === "create" || modal === "edit") && (
// // //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
// // //           <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
// // //             <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
// // //               <div>
// // //                 <h2 className="text-lg font-semibold">
// // //                   {modal === "create" ? "Create New Issue" : "Edit Issue"}
// // //                 </h2>
// // //                 <p className="mt-1 text-xs text-slate-500">
// // //                   Enter the issue details below.
// // //                 </p>
// // //               </div>
// // //               <button
// // //                 onClick={closeModal}
// // //                 className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
// // //               >
// // //                 <X size={18} />
// // //               </button>
// // //             </div>

// // //             <form onSubmit={handleSave} className="space-y-5 p-6">
// // //               {error && (
// // //                 <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
// // //                   {error}
// // //                 </div>
// // //               )}

// // //               <div>
// // //                 <label className="mb-2 block text-sm text-slate-300">
// // //                   Issue Title *
// // //                 </label>
// // //                 <input
// // //                   name="title"
// // //                   value={form.title}
// // //                   onChange={handleFormChange}
// // //                   required
// // //                   placeholder="Enter a concise issue title"
// // //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                 />
// // //               </div>

// // //               <div>
// // //                 <label className="mb-2 block text-sm text-slate-300">
// // //                   Description *
// // //                 </label>
// // //                 <textarea
// // //                   name="description"
// // //                   value={form.description}
// // //                   onChange={handleFormChange}
// // //                   required
// // //                   rows={4}
// // //                   placeholder="Describe the issue..."
// // //                   className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                 />
// // //               </div>

// // //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Severity
// // //                   </label>
// // //                   <select
// // //                     name="severity"
// // //                     value={form.severity}
// // //                     onChange={handleFormChange}
// // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
// // //                   >
// // //                     {severities.map((severity) => (
// // //                       <option key={severity} value={severity}>
// // //                         {severity}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>

// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Priority
// // //                   </label>
// // //                   <select
// // //                     name="priority"
// // //                     value={form.priority}
// // //                     onChange={handleFormChange}
// // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
// // //                   >
// // //                     {priorities.map((priority) => (
// // //                       <option key={priority} value={priority}>
// // //                         {priority}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>

// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Status
// // //                   </label>
// // //                   <select
// // //                     name="status"
// // //                     value={form.status}
// // //                     onChange={handleFormChange}
// // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
// // //                   >
// // //                     {statuses.map((status) => (
// // //                       <option key={status} value={status}>
// // //                         {status}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 </div>

// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Environment
// // //                   </label>
// // //                   <input
// // //                     name="environment"
// // //                     value={form.environment}
// // //                     onChange={handleFormChange}
// // //                     placeholder="e.g. Windows 11, Chrome"
// // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                   />
// // //                 </div>

// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Assignee
// // //                   </label>
// // //                   <input
// // //                     name="assignee"
// // //                     value={form.assignee}
// // //                     onChange={handleFormChange}
// // //                     placeholder="Assigned person"
// // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                   />
// // //                 </div>

// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Affected User Impact
// // //                   </label>
// // //                   <input
// // //                     name="affectedUserImpact"
// // //                     value={form.affectedUserImpact}
// // //                     onChange={handleFormChange}
// // //                     placeholder="e.g. Many users"
// // //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                   />
// // //                 </div>
// // //               </div>

// // //               <div>
// // //                 <label className="mb-2 block text-sm text-slate-300">
// // //                   Reproduction Steps
// // //                 </label>
// // //                 <textarea
// // //                   name="reproductionSteps"
// // //                   value={form.reproductionSteps}
// // //                   onChange={handleFormChange}
// // //                   rows={3}
// // //                   placeholder="Steps to reproduce the issue..."
// // //                   className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                 />
// // //               </div>

// // //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Expected Result
// // //                   </label>
// // //                   <textarea
// // //                     name="expectedResult"
// // //                     value={form.expectedResult}
// // //                     onChange={handleFormChange}
// // //                     rows={2}
// // //                     placeholder="What should happen?"
// // //                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                   />
// // //                 </div>

// // //                 <div>
// // //                   <label className="mb-2 block text-sm text-slate-300">
// // //                     Actual Result
// // //                   </label>
// // //                   <textarea
// // //                     name="actualResult"
// // //                     value={form.actualResult}
// // //                     onChange={handleFormChange}
// // //                     rows={2}
// // //                     placeholder="What actually happens?"
// // //                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// // //                   />
// // //                 </div>
// // //               </div>

// // //               <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
// // //                 <button
// // //                   type="button"
// // //                   onClick={closeModal}
// // //                   className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
// // //                 >
// // //                   Cancel
// // //                 </button>
// // //                 <button
// // //                   type="submit"
// // //                   disabled={saving}
// // //                   className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 disabled:opacity-50"
// // //                 >
// // //                   {saving
// // //                     ? "Saving..."
// // //                     : modal === "create"
// // //                     ? "Create Issue"
// // //                     : "Save Changes"}
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* View Issue Modal */}
// // //       {modal === "view" && selectedIssue && (
// // //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
// // //           <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
// // //             <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
// // //               <div>
// // //                 <p className="text-xs text-violet-400">
// // //                   {selectedIssue.issueKey}
// // //                 </p>
// // //                 <h2 className="mt-1 text-lg font-semibold">
// // //                   {selectedIssue.title}
// // //                 </h2>
// // //               </div>
// // //               <button
// // //                 onClick={closeModal}
// // //                 className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
// // //               >
// // //                 <X size={18} />
// // //               </button>
// // //             </div>

// // //             <div className="space-y-5 p-6">
// // //               <div className="flex flex-wrap gap-2">
// // //                 <span
// // //                   className={`rounded-lg px-3 py-1.5 text-xs ${
// // //                     severityColors[selectedIssue.severity]
// // //                   }`}
// // //                 >
// // //                   {selectedIssue.severity} Severity
// // //                 </span>
// // //                 <span
// // //                   className={`rounded-lg px-3 py-1.5 text-xs ${
// // //                     statusColors[selectedIssue.status]
// // //                   }`}
// // //                 >
// // //                   {selectedIssue.status}
// // //                 </span>
// // //                 <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-400">
// // //                   {selectedIssue.priority} Priority
// // //                 </span>
// // //               </div>

// // //               <div>
// // //                 <h3 className="mb-2 text-sm font-medium text-slate-300">
// // //                   Description
// // //                 </h3>
// // //                 <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
// // //                   {selectedIssue.description || "No description provided."}
// // //                 </p>
// // //               </div>

// // //               {[
// // //                 ["Environment", selectedIssue.environment],
// // //                 ["Assignee", selectedIssue.assignee],
// // //                 ["Affected User Impact", selectedIssue.affectedUserImpact],
// // //                 ["Reproduction Steps", selectedIssue.reproductionSteps],
// // //                 ["Expected Result", selectedIssue.expectedResult],
// // //                 ["Actual Result", selectedIssue.actualResult],
// // //               ].map(([label, value]) =>
// // //                 value ? (
// // //                   <div key={label}>
// // //                     <h3 className="mb-2 text-sm font-medium text-slate-300">
// // //                       {label}
// // //                     </h3>
// // //                     <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
// // //                       {value}
// // //                     </p>
// // //                   </div>
// // //                 ) : null
// // //               )}

// // //               <div className="border-t border-white/10 pt-4 text-xs text-slate-500">
// // //                 Reported on {formatDate(selectedIssue.createdAt)}
// // //               </div>

// // //               <div className="flex justify-end gap-3">
// // //                 <button
// // //                   onClick={closeModal}
// // //                   className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
// // //                 >
// // //                   Close
// // //                 </button>
// // //                 <button
// // //                   onClick={() => openEditModal(selectedIssue)}
// // //                   className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500"
// // //                 >
// // //                   <Pencil size={15} />
// // //                   Edit Issue
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Issues;

// // import { useEffect, useMemo, useState } from "react";
// // import {
// //   Activity,
// //   Bug,
// //   LayoutDashboard,
// //   Search,
// //   Plus,
// //   Pencil,
// //   Trash2,
// //   Eye,
// //   RefreshCw,
// //   LogOut,
// //   Settings,
// //   X,
// //   AlertTriangle,
// //   Clock3,
// //   CheckCircle2,
// //   CircleDot,
// // } from "lucide-react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { useAuth } from "../context/AuthContext";
// // import { getIssues, updateIssue, deleteIssue, createIssue, getComments, addComment } from "../services/api";

// // const statuses = ["Open", "In Progress", "Under Review", "Resolved", "Reopened"];
// // const severities = ["Critical", "High", "Medium", "Low"];
// // const priorities = ["Urgent", "High", "Medium", "Low"];

// // const statusColors = {
// //   Open: "text-blue-400 bg-blue-500/10",
// //   "In Progress": "text-amber-400 bg-amber-500/10",
// //   "Under Review": "text-violet-400 bg-violet-500/10",
// //   Resolved: "text-emerald-400 bg-emerald-500/10",
// //   Reopened: "text-red-400 bg-red-500/10",
// // };

// // const severityColors = {
// //   Critical: "text-red-400 bg-red-500/10",
// //   High: "text-orange-400 bg-orange-500/10",
// //   Medium: "text-amber-400 bg-amber-500/10",
// //   Low: "text-blue-400 bg-blue-500/10",
// // };

// // const emptyForm = {
// //   title: "",
// //   description: "",
// //   severity: "Medium",
// //   priority: "Medium",
// //   status: "Open",
// //   environment: "",
// //   assignee: "",
// //   affectedUserImpact: "",
// //   reproductionSteps: "",
// //   expectedResult: "",
// //   actualResult: "",
// // };

// // const Issues = () => {
// //   const { user, logout } = useAuth();
// //   const navigate = useNavigate();

// //   const [issues, setIssues] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");

// //   const [search, setSearch] = useState("");
// //   const [statusFilter, setStatusFilter] = useState("");
// //   const [severityFilter, setSeverityFilter] = useState("");
// //   const [priorityFilter, setPriorityFilter] = useState("");
// //   const [sortBy, setSortBy] = useState("recent");

// //   const [modal, setModal] = useState("");
// //   const [selectedIssue, setSelectedIssue] = useState(null);
// //   const [form, setForm] = useState(emptyForm);
// //   const [saving, setSaving] = useState(false);

// //   // Comments state
// //   const [comments, setComments] = useState([]);
// //   const [commentsLoading, setCommentsLoading] = useState(false);
// //   const [commentsError, setCommentsError] = useState("");
// //   const [commentText, setCommentText] = useState("");
// //   const [commentSubmitting, setCommentSubmitting] = useState(false);

// //   const loadIssues = async () => {
// //     try {
// //       setLoading(true);
// //       setError("");
// //       const data = await getIssues();
// //       setIssues(data.issues || []);
// //     } catch (err) {
// //       setError(err.message || "Unable to load issues.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     loadIssues();
// //   }, []);

// //   const filteredIssues = useMemo(() => {
// //     let result = [...issues];

// //     if (search.trim()) {
// //       const query = search.toLowerCase();
// //       result = result.filter(
// //         (issue) =>
// //           issue.title?.toLowerCase().includes(query) ||
// //           issue.issueKey?.toLowerCase().includes(query) ||
// //           issue.description?.toLowerCase().includes(query)
// //       );
// //     }

// //     if (statusFilter) {
// //       result = result.filter((issue) => issue.status === statusFilter);
// //     }

// //     if (severityFilter) {
// //       result = result.filter((issue) => issue.severity === severityFilter);
// //     }

// //     if (priorityFilter) {
// //       result = result.filter((issue) => issue.priority === priorityFilter);
// //     }

// //     if (sortBy === "recent") {
// //       result.sort(
// //         (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
// //       );
// //     } else if (sortBy === "oldest") {
// //       result.sort(
// //         (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
// //       );
// //     } else if (sortBy === "priority") {
// //       const priorityOrder = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
// //       result.sort(
// //         (a, b) =>
// //           (priorityOrder[a.priority] ?? 4) -
// //           (priorityOrder[b.priority] ?? 4)
// //       );
// //     }

// //     return result;
// //   }, [issues, search, statusFilter, severityFilter, priorityFilter, sortBy]);

// //   const openCreateModal = () => {
// //     setSelectedIssue(null);
// //     setForm(emptyForm);
// //     setError("");
// //     setSuccess("");
// //     setModal("create");
// //   };

// //   const openEditModal = (issue) => {
// //     setSelectedIssue(issue);
// //     setForm({
// //       ...emptyForm,
// //       ...issue,
// //     });
// //     setError("");
// //     setSuccess("");
// //     setModal("edit");
// //   };

// //   const openViewModal = (issue) => {
// //     setSelectedIssue(issue);
// //     setModal("view");
// //     setComments([]);
// //     setCommentText("");
// //     setCommentsError("");
// //     loadComments(issue._id);
// //   };

// //   const loadComments = async (issueId) => {
// //     try {
// //       setCommentsLoading(true);
// //       setCommentsError("");
// //       const response = await getComments(issueId);
// //       setComments(response.comments || []);
// //     } catch (err) {
// //       setCommentsError(err.message || "Unable to load comments.");
// //     } finally {
// //       setCommentsLoading(false);
// //     }
// //   };

// //   const handleAddComment = async (event) => {
// //     event.preventDefault();
// //     const text = commentText.trim();
// //     if (!text || !selectedIssue) return;

// //     try {
// //       setCommentSubmitting(true);
// //       setCommentsError("");
// //       await addComment(selectedIssue._id, text);
// //       setCommentText("");
// //       await loadComments(selectedIssue._id);
// //     } catch (err) {
// //       setCommentsError(err.message || "Unable to add comment.");
// //     } finally {
// //       setCommentSubmitting(false);
// //     }
// //   };

// //   const formatDateTime = (date) => {
// //     if (!date) return "—";
// //     return new Date(date).toLocaleString();
// //   };

// //   const closeModal = () => {
// //     setModal("");
// //     setSelectedIssue(null);
// //     setForm(emptyForm);
// //   };

// //   const handleFormChange = (event) => {
// //     const { name, value } = event.target;
// //     setForm((previous) => ({
// //       ...previous,
// //       [name]: value,
// //     }));
// //   };

// //   const handleSave = async (event) => {
// //     event.preventDefault();

// //     if (!form.title.trim() || !form.description.trim()) {
// //       setError("Issue title and description are required.");
// //       return;
// //     }

// //     try {
// //       setSaving(true);
// //       setError("");

// //       if (modal === "create") {
// //         await createIssue(form);
// //         setSuccess("Issue created successfully.");
// //       } else {
// //         await updateIssue(selectedIssue._id, form);
// //         setSuccess("Issue updated successfully.");
// //       }

// //       closeModal();
// //       await loadIssues();
// //     } catch (err) {
// //       setError(err.message || "Unable to save issue.");
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const handleStatusChange = async (issue, newStatus) => {
// //     try {
// //       setError("");
// //       await updateIssue(issue._id, { status: newStatus });
// //       await loadIssues();
// //       setSuccess(`${issue.issueKey} status updated.`);
// //     } catch (err) {
// //       setError(err.message || "Unable to update status.");
// //     }
// //   };

// //   const handleDelete = async (issue) => {
// //     const confirmed = window.confirm(
// //       `Are you sure you want to delete ${issue.issueKey} — ${issue.title}?`
// //     );

// //     if (!confirmed) return;

// //     try {
// //       setError("");
// //       await deleteIssue(issue._id);
// //       await loadIssues();
// //       setSuccess(`${issue.issueKey} deleted successfully.`);
// //     } catch (err) {
// //       setError(err.message || "Unable to delete issue.");
// //     }
// //   };

// //   const handleLogout = () => {
// //     logout();
// //     navigate("/login");
// //   };

// //   const formatDate = (date) => {
// //     if (!date) return "—";
// //     return new Date(date).toLocaleDateString("en-US", {
// //       month: "short",
// //       day: "numeric",
// //       year: "numeric",
// //     });
// //   };

// //   return (
// //     <div className="min-h-screen bg-[#09090b] text-white flex">
// //       {/* Sidebar */}
// //       <aside className="w-64 hidden md:flex flex-col border-r border-white/10 bg-[#0d0d10] p-5">
// //         <div className="flex items-center gap-3 mb-10">
// //           <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
// //             <Bug size={21} />
// //           </div>
// //           <div>
// //             <h1 className="text-lg font-bold">DevTrace</h1>
// //             <p className="text-xs text-slate-500">Issue Investigation</p>
// //           </div>
// //         </div>

// //         <p className="text-xs text-slate-600 tracking-widest mb-4">
// //           WORKSPACE
// //         </p>

// //         <nav className="space-y-2">
// //           <Link
// //             to="/dashboard"
// //             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
// //           >
// //             <LayoutDashboard size={18} />
// //             Dashboard
// //           </Link>

// //           <Link
// //             to="/issues"
// //             className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/20 text-violet-400"
// //           >
// //             <Bug size={18} />
// //             Issues
// //           </Link>

// //           <Link
// //             to="/activity"
// //             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
// //           >
// //             <Activity size={18} />
// //             Activity
// //           </Link>
// //         </nav>

// //         <div className="mt-auto space-y-2">
// //           <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition">
// //             <Settings size={18} />
// //             Settings
// //           </button>

// //           <button
// //             onClick={handleLogout}
// //             className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition"
// //           >
// //             <LogOut size={18} />
// //             Logout
// //           </button>
// //         </div>
// //       </aside>

// //       {/* Main */}
// //       <main className="flex-1 min-w-0">
// //         <header className="h-20 border-b border-white/10 px-6 md:px-10 flex items-center justify-between">
// //           <div>
// //             <p className="text-xs text-slate-500">Workspace / Management</p>
// //             <h2 className="text-xl font-semibold">Issues</h2>
// //           </div>

// //           <div className="flex items-center gap-3">
// //             <div className="hidden sm:block text-right">
// //               <p className="text-sm font-medium">{user?.name || "User"}</p>
// //               <p className="text-xs text-slate-500">{user?.email || ""}</p>
// //             </div>
// //             <div className="w-10 h-10 rounded-full bg-violet-600/20 text-violet-400 flex items-center justify-center font-semibold">
// //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// //             </div>
// //           </div>
// //         </header>

// //         <section className="p-6 md:p-10">
// //           <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
// //             <div>
// //               <h1 className="text-2xl font-bold">Issue Management</h1>
// //               <p className="text-sm text-slate-500 mt-2">
// //                 Track, investigate, and manage your bug reports.
// //               </p>
// //             </div>

// //             <button
// //               onClick={openCreateModal}
// //               className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 transition"
// //             >
// //               <Plus size={18} />
// //               Create Issue
// //             </button>
// //           </div>

// //           {/* Alerts */}
// //           {error && !modal && (
// //             <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
// //               {error}
// //             </div>
// //           )}

// //           {success && (
// //             <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400 flex justify-between">
// //               {success}
// //               <button onClick={() => setSuccess("")}>
// //                 <X size={16} />
// //               </button>
// //             </div>
// //           )}

// //           {/* Filters */}
// //           <div className="rounded-2xl border border-white/10 bg-[#111114] p-4 mb-6">
// //             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
// //               <div className="relative xl:col-span-2">
// //                 <Search
// //                   size={17}
// //                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
// //                 />
// //                 <input
// //                   value={search}
// //                   onChange={(e) => setSearch(e.target.value)}
// //                   placeholder="Search by title, key, description..."
// //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500"
// //                 />
// //               </div>

// //               <select
// //                 value={statusFilter}
// //                 onChange={(e) => setStatusFilter(e.target.value)}
// //                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
// //               >
// //                 <option value="">All Statuses</option>
// //                 {statuses.map((status) => (
// //                   <option key={status} value={status}>
// //                     {status}
// //                   </option>
// //                 ))}
// //               </select>

// //               <select
// //                 value={severityFilter}
// //                 onChange={(e) => setSeverityFilter(e.target.value)}
// //                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
// //               >
// //                 <option value="">All Severities</option>
// //                 {severities.map((severity) => (
// //                   <option key={severity} value={severity}>
// //                     {severity}
// //                   </option>
// //                 ))}
// //               </select>

// //               <select
// //                 value={priorityFilter}
// //                 onChange={(e) => setPriorityFilter(e.target.value)}
// //                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
// //               >
// //                 <option value="">All Priorities</option>
// //                 {priorities.map((priority) => (
// //                   <option key={priority} value={priority}>
// //                     {priority}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
// //               <p className="text-xs text-slate-500">
// //                 Showing {filteredIssues.length} of {issues.length} issues
// //               </p>

// //               <div className="flex items-center gap-3">
// //                 <select
// //                   value={sortBy}
// //                   onChange={(e) => setSortBy(e.target.value)}
// //                   className="rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-xs text-slate-300 outline-none"
// //                 >
// //                   <option value="recent">Most Recent</option>
// //                   <option value="oldest">Oldest</option>
// //                   <option value="priority">Priority</option>
// //                 </select>

// //                 <button
// //                   onClick={loadIssues}
// //                   className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white transition"
// //                 >
// //                   <RefreshCw size={14} />
// //                   Refresh
// //                 </button>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Issues Table */}
// //           <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
// //             <div className="border-b border-white/10 px-5 py-4">
// //               <h3 className="font-semibold">All Issues</h3>
// //               <p className="text-xs text-slate-500 mt-1">
// //                 Your reported bugs and investigations
// //               </p>
// //             </div>

// //             {loading ? (
// //               <div className="p-16 text-center text-slate-500">
// //                 Loading issues...
// //               </div>
// //             ) : filteredIssues.length === 0 ? (
// //               <div className="p-16 text-center">
// //                 <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
// //                   <Bug size={24} />
// //                 </div>
// //                 <h3 className="font-semibold">No issues found</h3>
// //                 <p className="mt-2 text-sm text-slate-500">
// //                   Try changing your filters or create a new issue.
// //                 </p>
// //               </div>
// //             ) : (
// //               <div className="overflow-x-auto">
// //                 <table className="w-full min-w-[900px]">
// //                   <thead>
// //                     <tr className="border-b border-white/[0.04] text-xs text-slate-500">
// //                       <th className="px-5 py-4 text-left font-medium">Issue</th>
// //                       <th className="px-5 py-4 text-left font-medium">Severity</th>
// //                       <th className="px-5 py-4 text-left font-medium">Priority</th>
// //                       <th className="px-5 py-4 text-left font-medium">Status</th>
// //                       <th className="px-5 py-4 text-left font-medium">Reported</th>
// //                       <th className="px-5 py-4 text-right font-medium">Actions</th>
// //                     </tr>
// //                   </thead>

// //                   <tbody>
// //                     {filteredIssues.map((issue) => (
// //                       <tr
// //                         key={issue._id}
// //                         className="border-b border-white/[0.04] transition hover:bg-white/[0.02]"
// //                       >
// //                         <td className="px-5 py-4">
// //                           <div className="flex items-center gap-3">
// //                             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-slate-400">
// //                               <Bug size={16} />
// //                             </div>
// //                             <div>
// //                               <p className="text-xs text-violet-400">
// //                                 {issue.issueKey}
// //                               </p>
// //                               <p className="mt-1 max-w-xs truncate text-sm font-medium text-slate-200">
// //                                 {issue.title}
// //                               </p>
// //                             </div>
// //                           </div>
// //                         </td>

// //                         <td className="px-5 py-4">
// //                           <span
// //                             className={`rounded-lg px-2.5 py-1 text-xs ${
// //                               severityColors[issue.severity] ||
// //                               "text-slate-400 bg-white/5"
// //                             }`}
// //                           >
// //                             {issue.severity}
// //                           </span>
// //                         </td>

// //                         <td className="px-5 py-4 text-sm text-slate-300">
// //                           {issue.priority}
// //                         </td>

// //                         <td className="px-5 py-4">
// //                           <select
// //                             value={issue.status}
// //                             onChange={(e) =>
// //                               handleStatusChange(issue, e.target.value)
// //                             }
// //                             className={`rounded-lg border border-white/5 bg-[#09090b] px-2.5 py-1.5 text-xs outline-none ${
// //                               statusColors[issue.status] || "text-slate-400"
// //                             }`}
// //                           >
// //                             {statuses.map((status) => (
// //                               <option key={status} value={status}>
// //                                 {status}
// //                               </option>
// //                             ))}
// //                           </select>
// //                         </td>

// //                         <td className="px-5 py-4 text-xs text-slate-500">
// //                           {formatDate(issue.createdAt)}
// //                         </td>

// //                         <td className="px-5 py-4">
// //                           <div className="flex justify-end gap-2">
// //                             <button
// //                               title="View issue"
// //                               onClick={() => openViewModal(issue)}
// //                               className="rounded-lg p-2 text-slate-500 hover:bg-blue-500/10 hover:text-blue-400 transition"
// //                             >
// //                               <Eye size={16} />
// //                             </button>

// //                             <button
// //                               title="Edit issue"
// //                               onClick={() => openEditModal(issue)}
// //                               className="rounded-lg p-2 text-slate-500 hover:bg-violet-500/10 hover:text-violet-400 transition"
// //                             >
// //                               <Pencil size={16} />
// //                             </button>

// //                             <button
// //                               title="Delete issue"
// //                               onClick={() => handleDelete(issue)}
// //                               className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition"
// //                             >
// //                               <Trash2 size={16} />
// //                             </button>
// //                           </div>
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             )}
// //           </div>

// //           <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
// //             <span>DevTrace · Smart Bug & Issue Investigation Workspace</span>
// //             <span className="flex items-center gap-2">
// //               <Activity size={13} />
// //               Issue management
// //             </span>
// //           </footer>
// //         </section>
// //       </main>

// //       {/* Create / Edit Modal */}
// //       {(modal === "create" || modal === "edit") && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
// //           <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
// //             <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
// //               <div>
// //                 <h2 className="text-lg font-semibold">
// //                   {modal === "create" ? "Create New Issue" : "Edit Issue"}
// //                 </h2>
// //                 <p className="mt-1 text-xs text-slate-500">
// //                   Enter the issue details below.
// //                 </p>
// //               </div>
// //               <button
// //                 onClick={closeModal}
// //                 className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
// //               >
// //                 <X size={18} />
// //               </button>
// //             </div>

// //             <form onSubmit={handleSave} className="space-y-5 p-6">
// //               {error && (
// //                 <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
// //                   {error}
// //                 </div>
// //               )}

// //               <div>
// //                 <label className="mb-2 block text-sm text-slate-300">
// //                   Issue Title *
// //                 </label>
// //                 <input
// //                   name="title"
// //                   value={form.title}
// //                   onChange={handleFormChange}
// //                   required
// //                   placeholder="Enter a concise issue title"
// //                   className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                 />
// //               </div>

// //               <div>
// //                 <label className="mb-2 block text-sm text-slate-300">
// //                   Description *
// //                 </label>
// //                 <textarea
// //                   name="description"
// //                   value={form.description}
// //                   onChange={handleFormChange}
// //                   required
// //                   rows={4}
// //                   placeholder="Describe the issue..."
// //                   className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                 />
// //               </div>

// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Severity
// //                   </label>
// //                   <select
// //                     name="severity"
// //                     value={form.severity}
// //                     onChange={handleFormChange}
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
// //                   >
// //                     {severities.map((severity) => (
// //                       <option key={severity} value={severity}>
// //                         {severity}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>

// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Priority
// //                   </label>
// //                   <select
// //                     name="priority"
// //                     value={form.priority}
// //                     onChange={handleFormChange}
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
// //                   >
// //                     {priorities.map((priority) => (
// //                       <option key={priority} value={priority}>
// //                         {priority}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>

// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Status
// //                   </label>
// //                   <select
// //                     name="status"
// //                     value={form.status}
// //                     onChange={handleFormChange}
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
// //                   >
// //                     {statuses.map((status) => (
// //                       <option key={status} value={status}>
// //                         {status}
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>

// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Environment
// //                   </label>
// //                   <input
// //                     name="environment"
// //                     value={form.environment}
// //                     onChange={handleFormChange}
// //                     placeholder="e.g. Windows 11, Chrome"
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Assignee
// //                   </label>
// //                   <input
// //                     name="assignee"
// //                     value={form.assignee}
// //                     onChange={handleFormChange}
// //                     placeholder="Assigned person"
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Affected User Impact
// //                   </label>
// //                   <input
// //                     name="affectedUserImpact"
// //                     value={form.affectedUserImpact}
// //                     onChange={handleFormChange}
// //                     placeholder="e.g. Many users"
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                   />
// //                 </div>
// //               </div>

// //               <div>
// //                 <label className="mb-2 block text-sm text-slate-300">
// //                   Reproduction Steps
// //                 </label>
// //                 <textarea
// //                   name="reproductionSteps"
// //                   value={form.reproductionSteps}
// //                   onChange={handleFormChange}
// //                   rows={3}
// //                   placeholder="Steps to reproduce the issue..."
// //                   className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                 />
// //               </div>

// //               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Expected Result
// //                   </label>
// //                   <textarea
// //                     name="expectedResult"
// //                     value={form.expectedResult}
// //                     onChange={handleFormChange}
// //                     rows={2}
// //                     placeholder="What should happen?"
// //                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="mb-2 block text-sm text-slate-300">
// //                     Actual Result
// //                   </label>
// //                   <textarea
// //                     name="actualResult"
// //                     value={form.actualResult}
// //                     onChange={handleFormChange}
// //                     rows={2}
// //                     placeholder="What actually happens?"
// //                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
// //                 <button
// //                   type="button"
// //                   onClick={closeModal}
// //                   className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
// //                 >
// //                   Cancel
// //                 </button>
// //                 <button
// //                   type="submit"
// //                   disabled={saving}
// //                   className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 disabled:opacity-50"
// //                 >
// //                   {saving
// //                     ? "Saving..."
// //                     : modal === "create"
// //                     ? "Create Issue"
// //                     : "Save Changes"}
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}

// //       {/* View Issue Modal */}
// //       {modal === "view" && selectedIssue && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
// //           <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
// //             <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
// //               <div>
// //                 <p className="text-xs text-violet-400">
// //                   {selectedIssue.issueKey}
// //                 </p>
// //                 <h2 className="mt-1 text-lg font-semibold">
// //                   {selectedIssue.title}
// //                 </h2>
// //               </div>
// //               <button
// //                 onClick={closeModal}
// //                 className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
// //               >
// //                 <X size={18} />
// //               </button>
// //             </div>

// //             <div className="space-y-5 p-6">
// //               <div className="flex flex-wrap gap-2">
// //                 <span
// //                   className={`rounded-lg px-3 py-1.5 text-xs ${
// //                     severityColors[selectedIssue.severity]
// //                   }`}
// //                 >
// //                   {selectedIssue.severity} Severity
// //                 </span>
// //                 <span
// //                   className={`rounded-lg px-3 py-1.5 text-xs ${
// //                     statusColors[selectedIssue.status]
// //                   }`}
// //                 >
// //                   {selectedIssue.status}
// //                 </span>
// //                 <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-400">
// //                   {selectedIssue.priority} Priority
// //                 </span>
// //               </div>

// //               <div>
// //                 <h3 className="mb-2 text-sm font-medium text-slate-300">
// //                   Description
// //                 </h3>
// //                 <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
// //                   {selectedIssue.description || "No description provided."}
// //                 </p>
// //               </div>

// //               {[
// //                 ["Environment", selectedIssue.environment],
// //                 ["Assignee", selectedIssue.assignee],
// //                 ["Affected User Impact", selectedIssue.affectedUserImpact],
// //                 ["Reproduction Steps", selectedIssue.reproductionSteps],
// //                 ["Expected Result", selectedIssue.expectedResult],
// //                 ["Actual Result", selectedIssue.actualResult],
// //               ].map(([label, value]) =>
// //                 value ? (
// //                   <div key={label}>
// //                     <h3 className="mb-2 text-sm font-medium text-slate-300">
// //                       {label}
// //                     </h3>
// //                     <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
// //                       {value}
// //                     </p>
// //                   </div>
// //                 ) : null
// //               )}

// //               {/* Comments */}
// //               <section className="border-t border-white/10 pt-5">
// //                 <div className="flex items-center justify-between mb-4">
// //                   <div>
// //                     <h3 className="text-sm font-semibold text-slate-200">Comments</h3>
// //                     <p className="text-xs text-slate-500 mt-1">Discuss this issue with your workspace.</p>
// //                   </div>
// //                   <button
// //                     type="button"
// //                     onClick={() => loadComments(selectedIssue._id)}
// //                     disabled={commentsLoading}
// //                     className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white disabled:opacity-50"
// //                   >
// //                     <RefreshCw size={13} /> Refresh
// //                   </button>
// //                 </div>

// //                 {commentsError && (
// //                   <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
// //                     {commentsError}
// //                   </div>
// //                 )}

// //                 {commentsLoading ? (
// //                   <div className="py-6 text-center text-sm text-slate-500">Loading comments...</div>
// //                 ) : comments.length === 0 ? (
// //                   <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5 text-center text-sm text-slate-500">
// //                     No comments yet. Be the first to add one.
// //                   </div>
// //                 ) : (
// //                   <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-4">
// //                     {comments.map((comment) => (
// //                       <article key={comment._id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
// //                         <div className="flex items-center justify-between gap-3 mb-2">
// //                           <p className="text-sm font-medium text-violet-300">
// //                             {comment.user?.name || comment.user?.email || "User"}
// //                           </p>
// //                           <time className="text-xs text-slate-500">
// //                             {formatDateTime(comment.createdAt)}
// //                           </time>
// //                         </div>
// //                         <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-300">
// //                           {comment.text}
// //                         </p>
// //                       </article>
// //                     ))}
// //                   </div>
// //                 )}

// //                 <form onSubmit={handleAddComment} className="mt-4 space-y-3">
// //                   <textarea
// //                     value={commentText}
// //                     onChange={(event) => setCommentText(event.target.value)}
// //                     rows={3}
// //                     maxLength={2000}
// //                     placeholder="Write a comment..."
// //                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-slate-200 outline-none focus:border-violet-500"
// //                   />
// //                   <div className="flex items-center justify-between gap-3">
// //                     <p className="text-xs text-slate-600">{commentText.length}/2000</p>
// //                     <button
// //                       type="submit"
// //                       disabled={commentSubmitting || !commentText.trim()}
// //                       className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
// //                     >
// //                       {commentSubmitting ? "Adding..." : "Add Comment"}
// //                     </button>
// //                   </div>
// //                 </form>
// //               </section>

// //               <div className="border-t border-white/10 pt-4 text-xs text-slate-500">
// //                 Reported on {formatDate(selectedIssue.createdAt)}
// //               </div>

// //               <div className="flex justify-end gap-3">
// //                 <button
// //                   onClick={closeModal}
// //                   className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
// //                 >
// //                   Close
// //                 </button>
// //                 <button
// //                   onClick={() => openEditModal(selectedIssue)}
// //                   className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500"
// //                 >
// //                   <Pencil size={15} />
// //                   Edit Issue
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Issues;

// import { useEffect, useMemo, useState } from "react";
// import {
//   Activity,
//   Bug,
//   Kanban,
//   LayoutDashboard,
//   Search,
//   Plus,
//   Pencil,
//   Trash2,
//   Eye,
//   RefreshCw,
//   LogOut,
//   Settings,
//   X,
//   AlertTriangle,
//   Clock3,
//   CheckCircle2,
//   CircleDot,
// } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { getIssues, updateIssue, deleteIssue, createIssue, getComments, addComment } from "../services/api";

// const statuses = ["Open", "In Progress", "Under Review", "Resolved", "Reopened"];
// const severities = ["Critical", "High", "Medium", "Low"];
// const priorities = ["Urgent", "High", "Medium", "Low"];

// const statusColors = {
//   Open: "text-blue-400 bg-blue-500/10",
//   "In Progress": "text-amber-400 bg-amber-500/10",
//   "Under Review": "text-violet-400 bg-violet-500/10",
//   Resolved: "text-emerald-400 bg-emerald-500/10",
//   Reopened: "text-red-400 bg-red-500/10",
// };

// const severityColors = {
//   Critical: "text-red-400 bg-red-500/10",
//   High: "text-orange-400 bg-orange-500/10",
//   Medium: "text-amber-400 bg-amber-500/10",
//   Low: "text-blue-400 bg-blue-500/10",
// };

// const emptyForm = {
//   title: "",
//   description: "",
//   severity: "Medium",
//   priority: "Medium",
//   status: "Open",
//   environment: "",
//   assignee: "",
//   affectedUserImpact: "",
//   reproductionSteps: "",
//   expectedResult: "",
//   actualResult: "",
// };

// const Issues = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [issues, setIssues] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");
//   const [severityFilter, setSeverityFilter] = useState("");
//   const [priorityFilter, setPriorityFilter] = useState("");
//   const [sortBy, setSortBy] = useState("recent");

//   const [modal, setModal] = useState("");
//   const [selectedIssue, setSelectedIssue] = useState(null);
//   const [form, setForm] = useState(emptyForm);
//   const [saving, setSaving] = useState(false);

//   // Comments state
//   const [comments, setComments] = useState([]);
//   const [commentsLoading, setCommentsLoading] = useState(false);
//   const [commentsError, setCommentsError] = useState("");
//   const [commentText, setCommentText] = useState("");
//   const [commentSubmitting, setCommentSubmitting] = useState(false);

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

//   const filteredIssues = useMemo(() => {
//     let result = [...issues];

//     if (search.trim()) {
//       const query = search.toLowerCase();
//       result = result.filter(
//         (issue) =>
//           issue.title?.toLowerCase().includes(query) ||
//           issue.issueKey?.toLowerCase().includes(query) ||
//           issue.description?.toLowerCase().includes(query)
//       );
//     }

//     if (statusFilter) {
//       result = result.filter((issue) => issue.status === statusFilter);
//     }

//     if (severityFilter) {
//       result = result.filter((issue) => issue.severity === severityFilter);
//     }

//     if (priorityFilter) {
//       result = result.filter((issue) => issue.priority === priorityFilter);
//     }

//     if (sortBy === "recent") {
//       result.sort(
//         (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//       );
//     } else if (sortBy === "oldest") {
//       result.sort(
//         (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
//       );
//     } else if (sortBy === "priority") {
//       const priorityOrder = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
//       result.sort(
//         (a, b) =>
//           (priorityOrder[a.priority] ?? 4) -
//           (priorityOrder[b.priority] ?? 4)
//       );
//     }

//     return result;
//   }, [issues, search, statusFilter, severityFilter, priorityFilter, sortBy]);

//   const openCreateModal = () => {
//     setSelectedIssue(null);
//     setForm(emptyForm);
//     setError("");
//     setSuccess("");
//     setModal("create");
//   };

//   const openEditModal = (issue) => {
//     setSelectedIssue(issue);
//     setForm({
//       ...emptyForm,
//       ...issue,
//     });
//     setError("");
//     setSuccess("");
//     setModal("edit");
//   };

//   const openViewModal = (issue) => {
//     setSelectedIssue(issue);
//     setModal("view");
//     setComments([]);
//     setCommentText("");
//     setCommentsError("");
//     loadComments(issue._id);
//   };

//   const loadComments = async (issueId) => {
//     try {
//       setCommentsLoading(true);
//       setCommentsError("");
//       const response = await getComments(issueId);
//       setComments(response.comments || []);
//     } catch (err) {
//       setCommentsError(err.message || "Unable to load comments.");
//     } finally {
//       setCommentsLoading(false);
//     }
//   };

//   const handleAddComment = async (event) => {
//     event.preventDefault();
//     const text = commentText.trim();
//     if (!text || !selectedIssue) return;

//     try {
//       setCommentSubmitting(true);
//       setCommentsError("");
//       await addComment(selectedIssue._id, text);
//       setCommentText("");
//       await loadComments(selectedIssue._id);
//     } catch (err) {
//       setCommentsError(err.message || "Unable to add comment.");
//     } finally {
//       setCommentSubmitting(false);
//     }
//   };

//   const formatDateTime = (date) => {
//     if (!date) return "—";
//     return new Date(date).toLocaleString();
//   };

//   const closeModal = () => {
//     setModal("");
//     setSelectedIssue(null);
//     setForm(emptyForm);
//   };

//   const handleFormChange = (event) => {
//     const { name, value } = event.target;
//     setForm((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleSave = async (event) => {
//     event.preventDefault();

//     if (!form.title.trim() || !form.description.trim()) {
//       setError("Issue title and description are required.");
//       return;
//     }

//     try {
//       setSaving(true);
//       setError("");

//       if (modal === "create") {
//         await createIssue(form);
//         setSuccess("Issue created successfully.");
//       } else {
//         await updateIssue(selectedIssue._id, form);
//         setSuccess("Issue updated successfully.");
//       }

//       closeModal();
//       await loadIssues();
//     } catch (err) {
//       setError(err.message || "Unable to save issue.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleStatusChange = async (issue, newStatus) => {
//     try {
//       setError("");
//       await updateIssue(issue._id, { status: newStatus });
//       await loadIssues();
//       setSuccess(`${issue.issueKey} status updated.`);
//     } catch (err) {
//       setError(err.message || "Unable to update status.");
//     }
//   };

//   const handleDelete = async (issue) => {
//     const confirmed = window.confirm(
//       `Are you sure you want to delete ${issue.issueKey} — ${issue.title}?`
//     );

//     if (!confirmed) return;

//     try {
//       setError("");
//       await deleteIssue(issue._id);
//       await loadIssues();
//       setSuccess(`${issue.issueKey} deleted successfully.`);
//     } catch (err) {
//       setError(err.message || "Unable to delete issue.");
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const formatDate = (date) => {
//     if (!date) return "—";
//     return new Date(date).toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     });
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
//             className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/20 text-violet-400"
//           >
//             <Bug size={18} />
//             Issues
//           </Link>

//           <Link
//             to="/board"
//             className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
//           >
//             <Kanban size={18} />
//             Board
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
//           <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition">
//             <Settings size={18} />
//             Settings
//           </button>

//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition"
//           >
//             <LogOut size={18} />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main */}
//       <main className="flex-1 min-w-0">
//         <header className="h-20 border-b border-white/10 px-6 md:px-10 flex items-center justify-between">
//           <div>
//             <p className="text-xs text-slate-500">Workspace / Management</p>
//             <h2 className="text-xl font-semibold">Issues</h2>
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

//         <section className="p-6 md:p-10">
//           <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
//             <div>
//               <h1 className="text-2xl font-bold">Issue Management</h1>
//               <p className="text-sm text-slate-500 mt-2">
//                 Track, investigate, and manage your bug reports.
//               </p>
//             </div>

//             <button
//               onClick={openCreateModal}
//               className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 transition"
//             >
//               <Plus size={18} />
//               Create Issue
//             </button>
//           </div>

//           {/* Alerts */}
//           {error && !modal && (
//             <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
//               {error}
//             </div>
//           )}

//           {success && (
//             <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400 flex justify-between">
//               {success}
//               <button onClick={() => setSuccess("")}>
//                 <X size={16} />
//               </button>
//             </div>
//           )}

//           {/* Filters */}
//           <div className="rounded-2xl border border-white/10 bg-[#111114] p-4 mb-6">
//             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
//               <div className="relative xl:col-span-2">
//                 <Search
//                   size={17}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
//                 />
//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search by title, key, description..."
//                   className="w-full rounded-xl border border-white/10 bg-[#09090b] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500"
//                 />
//               </div>

//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
//               >
//                 <option value="">All Statuses</option>
//                 {statuses.map((status) => (
//                   <option key={status} value={status}>
//                     {status}
//                   </option>
//                 ))}
//               </select>

//               <select
//                 value={severityFilter}
//                 onChange={(e) => setSeverityFilter(e.target.value)}
//                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
//               >
//                 <option value="">All Severities</option>
//                 {severities.map((severity) => (
//                   <option key={severity} value={severity}>
//                     {severity}
//                   </option>
//                 ))}
//               </select>

//               <select
//                 value={priorityFilter}
//                 onChange={(e) => setPriorityFilter(e.target.value)}
//                 className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
//               >
//                 <option value="">All Priorities</option>
//                 {priorities.map((priority) => (
//                   <option key={priority} value={priority}>
//                     {priority}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
//               <p className="text-xs text-slate-500">
//                 Showing {filteredIssues.length} of {issues.length} issues
//               </p>

//               <div className="flex items-center gap-3">
//                 <select
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className="rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-xs text-slate-300 outline-none"
//                 >
//                   <option value="recent">Most Recent</option>
//                   <option value="oldest">Oldest</option>
//                   <option value="priority">Priority</option>
//                 </select>

//                 <button
//                   onClick={loadIssues}
//                   className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white transition"
//                 >
//                   <RefreshCw size={14} />
//                   Refresh
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Issues Table */}
//           <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
//             <div className="border-b border-white/10 px-5 py-4">
//               <h3 className="font-semibold">All Issues</h3>
//               <p className="text-xs text-slate-500 mt-1">
//                 Your reported bugs and investigations
//               </p>
//             </div>

//             {loading ? (
//               <div className="p-16 text-center text-slate-500">
//                 Loading issues...
//               </div>
//             ) : filteredIssues.length === 0 ? (
//               <div className="p-16 text-center">
//                 <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
//                   <Bug size={24} />
//                 </div>
//                 <h3 className="font-semibold">No issues found</h3>
//                 <p className="mt-2 text-sm text-slate-500">
//                   Try changing your filters or create a new issue.
//                 </p>
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[900px]">
//                   <thead>
//                     <tr className="border-b border-white/[0.04] text-xs text-slate-500">
//                       <th className="px-5 py-4 text-left font-medium">Issue</th>
//                       <th className="px-5 py-4 text-left font-medium">Severity</th>
//                       <th className="px-5 py-4 text-left font-medium">Priority</th>
//                       <th className="px-5 py-4 text-left font-medium">Status</th>
//                       <th className="px-5 py-4 text-left font-medium">Reported</th>
//                       <th className="px-5 py-4 text-right font-medium">Actions</th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {filteredIssues.map((issue) => (
//                       <tr
//                         key={issue._id}
//                         className="border-b border-white/[0.04] transition hover:bg-white/[0.02]"
//                       >
//                         <td className="px-5 py-4">
//                           <div className="flex items-center gap-3">
//                             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-slate-400">
//                               <Bug size={16} />
//                             </div>
//                             <div>
//                               <p className="text-xs text-violet-400">
//                                 {issue.issueKey}
//                               </p>
//                               <p className="mt-1 max-w-xs truncate text-sm font-medium text-slate-200">
//                                 {issue.title}
//                               </p>
//                             </div>
//                           </div>
//                         </td>

//                         <td className="px-5 py-4">
//                           <span
//                             className={`rounded-lg px-2.5 py-1 text-xs ${
//                               severityColors[issue.severity] ||
//                               "text-slate-400 bg-white/5"
//                             }`}
//                           >
//                             {issue.severity}
//                           </span>
//                         </td>

//                         <td className="px-5 py-4 text-sm text-slate-300">
//                           {issue.priority}
//                         </td>

//                         <td className="px-5 py-4">
//                           <select
//                             value={issue.status}
//                             onChange={(e) =>
//                               handleStatusChange(issue, e.target.value)
//                             }
//                             className={`rounded-lg border border-white/5 bg-[#09090b] px-2.5 py-1.5 text-xs outline-none ${
//                               statusColors[issue.status] || "text-slate-400"
//                             }`}
//                           >
//                             {statuses.map((status) => (
//                               <option key={status} value={status}>
//                                 {status}
//                               </option>
//                             ))}
//                           </select>
//                         </td>

//                         <td className="px-5 py-4 text-xs text-slate-500">
//                           {formatDate(issue.createdAt)}
//                         </td>

//                         <td className="px-5 py-4">
//                           <div className="flex justify-end gap-2">
//                             <button
//                               title="View issue"
//                               onClick={() => openViewModal(issue)}
//                               className="rounded-lg p-2 text-slate-500 hover:bg-blue-500/10 hover:text-blue-400 transition"
//                             >
//                               <Eye size={16} />
//                             </button>

//                             <button
//                               title="Edit issue"
//                               onClick={() => openEditModal(issue)}
//                               className="rounded-lg p-2 text-slate-500 hover:bg-violet-500/10 hover:text-violet-400 transition"
//                             >
//                               <Pencil size={16} />
//                             </button>

//                             <button
//                               title="Delete issue"
//                               onClick={() => handleDelete(issue)}
//                               className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition"
//                             >
//                               <Trash2 size={16} />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>

//           <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
//             <span>DevTrace · Smart Bug & Issue Investigation Workspace</span>
//             <span className="flex items-center gap-2">
//               <Activity size={13} />
//               Issue management
//             </span>
//           </footer>
//         </section>
//       </main>

//       {/* Create / Edit Modal */}
//       {(modal === "create" || modal === "edit") && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
//           <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
//             <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
//               <div>
//                 <h2 className="text-lg font-semibold">
//                   {modal === "create" ? "Create New Issue" : "Edit Issue"}
//                 </h2>
//                 <p className="mt-1 text-xs text-slate-500">
//                   Enter the issue details below.
//                 </p>
//               </div>
//               <button
//                 onClick={closeModal}
//                 className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="space-y-5 p-6">
//               {error && (
//                 <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
//                   {error}
//                 </div>
//               )}

//               <div>
//                 <label className="mb-2 block text-sm text-slate-300">
//                   Issue Title *
//                 </label>
//                 <input
//                   name="title"
//                   value={form.title}
//                   onChange={handleFormChange}
//                   required
//                   placeholder="Enter a concise issue title"
//                   className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm text-slate-300">
//                   Description *
//                 </label>
//                 <textarea
//                   name="description"
//                   value={form.description}
//                   onChange={handleFormChange}
//                   required
//                   rows={4}
//                   placeholder="Describe the issue..."
//                   className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Severity
//                   </label>
//                   <select
//                     name="severity"
//                     value={form.severity}
//                     onChange={handleFormChange}
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
//                   >
//                     {severities.map((severity) => (
//                       <option key={severity} value={severity}>
//                         {severity}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Priority
//                   </label>
//                   <select
//                     name="priority"
//                     value={form.priority}
//                     onChange={handleFormChange}
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
//                   >
//                     {priorities.map((priority) => (
//                       <option key={priority} value={priority}>
//                         {priority}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Status
//                   </label>
//                   <select
//                     name="status"
//                     value={form.status}
//                     onChange={handleFormChange}
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
//                   >
//                     {statuses.map((status) => (
//                       <option key={status} value={status}>
//                         {status}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Environment
//                   </label>
//                   <input
//                     name="environment"
//                     value={form.environment}
//                     onChange={handleFormChange}
//                     placeholder="e.g. Windows 11, Chrome"
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Assignee
//                   </label>
//                   <input
//                     name="assignee"
//                     value={form.assignee}
//                     onChange={handleFormChange}
//                     placeholder="Assigned person"
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Affected User Impact
//                   </label>
//                   <input
//                     name="affectedUserImpact"
//                     value={form.affectedUserImpact}
//                     onChange={handleFormChange}
//                     placeholder="e.g. Many users"
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm text-slate-300">
//                   Reproduction Steps
//                 </label>
//                 <textarea
//                   name="reproductionSteps"
//                   value={form.reproductionSteps}
//                   onChange={handleFormChange}
//                   rows={3}
//                   placeholder="Steps to reproduce the issue..."
//                   className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Expected Result
//                   </label>
//                   <textarea
//                     name="expectedResult"
//                     value={form.expectedResult}
//                     onChange={handleFormChange}
//                     rows={2}
//                     placeholder="What should happen?"
//                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm text-slate-300">
//                     Actual Result
//                   </label>
//                   <textarea
//                     name="actualResult"
//                     value={form.actualResult}
//                     onChange={handleFormChange}
//                     rows={2}
//                     placeholder="What actually happens?"
//                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 disabled:opacity-50"
//                 >
//                   {saving
//                     ? "Saving..."
//                     : modal === "create"
//                     ? "Create Issue"
//                     : "Save Changes"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* View Issue Modal */}
//       {modal === "view" && selectedIssue && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
//           <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
//             <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
//               <div>
//                 <p className="text-xs text-violet-400">
//                   {selectedIssue.issueKey}
//                 </p>
//                 <h2 className="mt-1 text-lg font-semibold">
//                   {selectedIssue.title}
//                 </h2>
//               </div>
//               <button
//                 onClick={closeModal}
//                 className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="space-y-5 p-6">
//               <div className="flex flex-wrap gap-2">
//                 <span
//                   className={`rounded-lg px-3 py-1.5 text-xs ${
//                     severityColors[selectedIssue.severity]
//                   }`}
//                 >
//                   {selectedIssue.severity} Severity
//                 </span>
//                 <span
//                   className={`rounded-lg px-3 py-1.5 text-xs ${
//                     statusColors[selectedIssue.status]
//                   }`}
//                 >
//                   {selectedIssue.status}
//                 </span>
//                 <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-400">
//                   {selectedIssue.priority} Priority
//                 </span>
//               </div>

//               <div>
//                 <h3 className="mb-2 text-sm font-medium text-slate-300">
//                   Description
//                 </h3>
//                 <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
//                   {selectedIssue.description || "No description provided."}
//                 </p>
//               </div>

//               {[
//                 ["Environment", selectedIssue.environment],
//                 ["Assignee", selectedIssue.assignee],
//                 ["Affected User Impact", selectedIssue.affectedUserImpact],
//                 ["Reproduction Steps", selectedIssue.reproductionSteps],
//                 ["Expected Result", selectedIssue.expectedResult],
//                 ["Actual Result", selectedIssue.actualResult],
//               ].map(([label, value]) =>
//                 value ? (
//                   <div key={label}>
//                     <h3 className="mb-2 text-sm font-medium text-slate-300">
//                       {label}
//                     </h3>
//                     <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
//                       {value}
//                     </p>
//                   </div>
//                 ) : null
//               )}

//               {/* Comments */}
//               <section className="border-t border-white/10 pt-5">
//                 <div className="flex items-center justify-between mb-4">
//                   <div>
//                     <h3 className="text-sm font-semibold text-slate-200">Comments</h3>
//                     <p className="text-xs text-slate-500 mt-1">Discuss this issue with your workspace.</p>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={() => loadComments(selectedIssue._id)}
//                     disabled={commentsLoading}
//                     className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white disabled:opacity-50"
//                   >
//                     <RefreshCw size={13} /> Refresh
//                   </button>
//                 </div>

//                 {commentsError && (
//                   <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
//                     {commentsError}
//                   </div>
//                 )}

//                 {commentsLoading ? (
//                   <div className="py-6 text-center text-sm text-slate-500">Loading comments...</div>
//                 ) : comments.length === 0 ? (
//                   <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5 text-center text-sm text-slate-500">
//                     No comments yet. Be the first to add one.
//                   </div>
//                 ) : (
//                   <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-4">
//                     {comments.map((comment) => (
//                       <article key={comment._id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
//                         <div className="flex items-center justify-between gap-3 mb-2">
//                           <p className="text-sm font-medium text-violet-300">
//                             {comment.user?.name || comment.user?.email || "User"}
//                           </p>
//                           <time className="text-xs text-slate-500">
//                             {formatDateTime(comment.createdAt)}
//                           </time>
//                         </div>
//                         <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-300">
//                           {comment.text}
//                         </p>
//                       </article>
//                     ))}
//                   </div>
//                 )}

//                 <form onSubmit={handleAddComment} className="mt-4 space-y-3">
//                   <textarea
//                     value={commentText}
//                     onChange={(event) => setCommentText(event.target.value)}
//                     rows={3}
//                     maxLength={2000}
//                     placeholder="Write a comment..."
//                     className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-slate-200 outline-none focus:border-violet-500"
//                   />
//                   <div className="flex items-center justify-between gap-3">
//                     <p className="text-xs text-slate-600">{commentText.length}/2000</p>
//                     <button
//                       type="submit"
//                       disabled={commentSubmitting || !commentText.trim()}
//                       className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       {commentSubmitting ? "Adding..." : "Add Comment"}
//                     </button>
//                   </div>
//                 </form>
//               </section>

//               <div className="border-t border-white/10 pt-4 text-xs text-slate-500">
//                 Reported on {formatDate(selectedIssue.createdAt)}
//               </div>

//               <div className="flex justify-end gap-3">
//                 <button
//                   onClick={closeModal}
//                   className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
//                 >
//                   Close
//                 </button>
//                 <button
//                   onClick={() => openEditModal(selectedIssue)}
//                   className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500"
//                 >
//                   <Pencil size={15} />
//                   Edit Issue
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Issues;

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bug,
  Kanban,
  LayoutDashboard,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  RefreshCw,
  LogOut,
  Settings,
  X,
  AlertTriangle,
  Clock3,
  CheckCircle2,
  CircleDot,
  BarChart3,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getIssues, updateIssue, deleteIssue, createIssue, getComments, addComment } from "../services/api";

const statuses = ["Open", "In Progress", "Under Review", "Resolved", "Reopened"];
const severities = ["Critical", "High", "Medium", "Low"];
const priorities = ["Urgent", "High", "Medium", "Low"];

const statusColors = {
  Open: "text-blue-400 bg-blue-500/10",
  "In Progress": "text-amber-400 bg-amber-500/10",
  "Under Review": "text-violet-400 bg-violet-500/10",
  Resolved: "text-emerald-400 bg-emerald-500/10",
  Reopened: "text-red-400 bg-red-500/10",
};

const severityColors = {
  Critical: "text-red-400 bg-red-500/10",
  High: "text-orange-400 bg-orange-500/10",
  Medium: "text-amber-400 bg-amber-500/10",
  Low: "text-blue-400 bg-blue-500/10",
};

const emptyForm = {
  title: "",
  description: "",
  severity: "Medium",
  priority: "Medium",
  status: "Open",
  environment: "",
  assignee: "",
  affectedUserImpact: "",
  reproductionSteps: "",
  expectedResult: "",
  actualResult: "",
};

const Issues = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const [modal, setModal] = useState("");
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  // Comments state
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentsError, setCommentsError] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentSubmitting, setCommentSubmitting] = useState(false);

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

  const filteredIssues = useMemo(() => {
    let result = [...issues];

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (issue) =>
          issue.title?.toLowerCase().includes(query) ||
          issue.issueKey?.toLowerCase().includes(query) ||
          issue.description?.toLowerCase().includes(query)
      );
    }

    if (statusFilter) {
      result = result.filter((issue) => issue.status === statusFilter);
    }

    if (severityFilter) {
      result = result.filter((issue) => issue.severity === severityFilter);
    }

    if (priorityFilter) {
      result = result.filter((issue) => issue.priority === priorityFilter);
    }

    if (sortBy === "recent") {
      result.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "oldest") {
      result.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sortBy === "priority") {
      const priorityOrder = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
      result.sort(
        (a, b) =>
          (priorityOrder[a.priority] ?? 4) -
          (priorityOrder[b.priority] ?? 4)
      );
    }

    return result;
  }, [issues, search, statusFilter, severityFilter, priorityFilter, sortBy]);

  const openCreateModal = () => {
    setSelectedIssue(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setModal("create");
  };

  const openEditModal = (issue) => {
    setSelectedIssue(issue);
    setForm({
      ...emptyForm,
      ...issue,
    });
    setError("");
    setSuccess("");
    setModal("edit");
  };

  const openViewModal = (issue) => {
    setSelectedIssue(issue);
    setModal("view");
    setComments([]);
    setCommentText("");
    setCommentsError("");
    loadComments(issue._id);
  };

  const loadComments = async (issueId) => {
    try {
      setCommentsLoading(true);
      setCommentsError("");
      const response = await getComments(issueId);
      setComments(response.comments || []);
    } catch (err) {
      setCommentsError(err.message || "Unable to load comments.");
    } finally {
      setCommentsLoading(false);
    }
  };

  const handleAddComment = async (event) => {
    event.preventDefault();
    const text = commentText.trim();
    if (!text || !selectedIssue) return;

    try {
      setCommentSubmitting(true);
      setCommentsError("");
      await addComment(selectedIssue._id, text);
      setCommentText("");
      await loadComments(selectedIssue._id);
    } catch (err) {
      setCommentsError(err.message || "Unable to add comment.");
    } finally {
      setCommentSubmitting(false);
    }
  };

  const formatDateTime = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleString();
  };

  const closeModal = () => {
    setModal("");
    setSelectedIssue(null);
    setForm(emptyForm);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      setError("Issue title and description are required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (modal === "create") {
        await createIssue(form);
        setSuccess("Issue created successfully.");
      } else {
        await updateIssue(selectedIssue._id, form);
        setSuccess("Issue updated successfully.");
      }

      closeModal();
      await loadIssues();
    } catch (err) {
      setError(err.message || "Unable to save issue.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (issue, newStatus) => {
    try {
      setError("");
      await updateIssue(issue._id, { status: newStatus });
      await loadIssues();
      setSuccess(`${issue.issueKey} status updated.`);
    } catch (err) {
      setError(err.message || "Unable to update status.");
    }
  };

  const handleDelete = async (issue) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${issue.issueKey} — ${issue.title}?`
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteIssue(issue._id);
      await loadIssues();
      setSuccess(`${issue.issueKey} deleted successfully.`);
    } catch (err) {
      setError(err.message || "Unable to delete issue.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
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
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/20 text-violet-400"
          >
            <Bug size={18} />
            Issues
          </Link>

          <Link
            to="/board"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/[0.04] hover:text-white transition"
          >
            <Kanban size={18} />
            Board
          </Link>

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
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition">
            <Settings size={18} />
            Settings
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <header className="h-20 border-b border-white/10 px-6 md:px-10 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Workspace / Management</p>
            <h2 className="text-xl font-semibold">Issues</h2>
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

        <section className="p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold">Issue Management</h1>
              <p className="text-sm text-slate-500 mt-2">
                Track, investigate, and manage your bug reports.
              </p>
            </div>

            <button
              onClick={openCreateModal}
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 transition"
            >
              <Plus size={18} />
              Create Issue
            </button>
          </div>

          {/* Alerts */}
          {error && !modal && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400 flex justify-between">
              {success}
              <button onClick={() => setSuccess("")}>
                <X size={16} />
              </button>
            </div>
          )}

          {/* Filters */}
          <div className="rounded-2xl border border-white/10 bg-[#111114] p-4 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
              <div className="relative xl:col-span-2">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title, key, description..."
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
              >
                <option value="">All Statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
              >
                <option value="">All Severities</option>
                {severities.map((severity) => (
                  <option key={severity} value={severity}>
                    {severity}
                  </option>
                ))}
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-3 text-sm text-slate-300 outline-none"
              >
                <option value="">All Priorities</option>
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
              <p className="text-xs text-slate-500">
                Showing {filteredIssues.length} of {issues.length} issues
              </p>

              <div className="flex items-center gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-xs text-slate-300 outline-none"
                >
                  <option value="recent">Most Recent</option>
                  <option value="oldest">Oldest</option>
                  <option value="priority">Priority</option>
                </select>

                <button
                  onClick={loadIssues}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white transition"
                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>
            </div>
          </div>

          {/* Issues Table */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
            <div className="border-b border-white/10 px-5 py-4">
              <h3 className="font-semibold">All Issues</h3>
              <p className="text-xs text-slate-500 mt-1">
                Your reported bugs and investigations
              </p>
            </div>

            {loading ? (
              <div className="p-16 text-center text-slate-500">
                Loading issues...
              </div>
            ) : filteredIssues.length === 0 ? (
              <div className="p-16 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                  <Bug size={24} />
                </div>
                <h3 className="font-semibold">No issues found</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try changing your filters or create a new issue.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px]">
                  <thead>
                    <tr className="border-b border-white/[0.04] text-xs text-slate-500">
                      <th className="px-5 py-4 text-left font-medium">Issue</th>
                      <th className="px-5 py-4 text-left font-medium">Severity</th>
                      <th className="px-5 py-4 text-left font-medium">Priority</th>
                      <th className="px-5 py-4 text-left font-medium">Status</th>
                      <th className="px-5 py-4 text-left font-medium">Reported</th>
                      <th className="px-5 py-4 text-right font-medium">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredIssues.map((issue) => (
                      <tr
                        key={issue._id}
                        className="border-b border-white/[0.04] transition hover:bg-white/[0.02]"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-slate-400">
                              <Bug size={16} />
                            </div>
                            <div>
                              <p className="text-xs text-violet-400">
                                {issue.issueKey}
                              </p>
                              <p className="mt-1 max-w-xs truncate text-sm font-medium text-slate-200">
                                {issue.title}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-lg px-2.5 py-1 text-xs ${
                              severityColors[issue.severity] ||
                              "text-slate-400 bg-white/5"
                            }`}
                          >
                            {issue.severity}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-300">
                          {issue.priority}
                        </td>

                        <td className="px-5 py-4">
                          <select
                            value={issue.status}
                            onChange={(e) =>
                              handleStatusChange(issue, e.target.value)
                            }
                            className={`rounded-lg border border-white/5 bg-[#09090b] px-2.5 py-1.5 text-xs outline-none ${
                              statusColors[issue.status] || "text-slate-400"
                            }`}
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-5 py-4 text-xs text-slate-500">
                          {formatDate(issue.createdAt)}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              title="View issue"
                              onClick={() => openViewModal(issue)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-blue-500/10 hover:text-blue-400 transition"
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              title="Edit issue"
                              onClick={() => openEditModal(issue)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-violet-500/10 hover:text-violet-400 transition"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              title="Delete issue"
                              onClick={() => handleDelete(issue)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400 transition"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <span>DevTrace · Smart Bug & Issue Investigation Workspace</span>
            <span className="flex items-center gap-2">
              <Activity size={13} />
              Issue management
            </span>
          </footer>
        </section>
      </main>

      {/* Create / Edit Modal */}
      {(modal === "create" || modal === "edit") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold">
                  {modal === "create" ? "Create New Issue" : "Edit Issue"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the issue details below.
                </p>
              </div>
              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-6">
              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Issue Title *
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  required
                  placeholder="Enter a concise issue title"
                  className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  required
                  rows={4}
                  placeholder="Describe the issue..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Severity
                  </label>
                  <select
                    name="severity"
                    value={form.severity}
                    onChange={handleFormChange}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
                  >
                    {severities.map((severity) => (
                      <option key={severity} value={severity}>
                        {severity}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleFormChange}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
                  >
                    {priorities.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleFormChange}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Environment
                  </label>
                  <input
                    name="environment"
                    value={form.environment}
                    onChange={handleFormChange}
                    placeholder="e.g. Windows 11, Chrome"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Assignee
                  </label>
                  <input
                    name="assignee"
                    value={form.assignee}
                    onChange={handleFormChange}
                    placeholder="Assigned person"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Affected User Impact
                  </label>
                  <input
                    name="affectedUserImpact"
                    value={form.affectedUserImpact}
                    onChange={handleFormChange}
                    placeholder="e.g. Many users"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Reproduction Steps
                </label>
                <textarea
                  name="reproductionSteps"
                  value={form.reproductionSteps}
                  onChange={handleFormChange}
                  rows={3}
                  placeholder="Steps to reproduce the issue..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Expected Result
                  </label>
                  <textarea
                    name="expectedResult"
                    value={form.expectedResult}
                    onChange={handleFormChange}
                    rows={2}
                    placeholder="What should happen?"
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Actual Result
                  </label>
                  <textarea
                    name="actualResult"
                    value={form.actualResult}
                    onChange={handleFormChange}
                    rows={2}
                    placeholder="What actually happens?"
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : modal === "create"
                    ? "Create Issue"
                    : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Issue Modal */}
      {modal === "view" && selectedIssue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="text-xs text-violet-400">
                  {selectedIssue.issueKey}
                </p>
                <h2 className="mt-1 text-lg font-semibold">
                  {selectedIssue.title}
                </h2>
              </div>
              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-lg px-3 py-1.5 text-xs ${
                    severityColors[selectedIssue.severity]
                  }`}
                >
                  {selectedIssue.severity} Severity
                </span>
                <span
                  className={`rounded-lg px-3 py-1.5 text-xs ${
                    statusColors[selectedIssue.status]
                  }`}
                >
                  {selectedIssue.status}
                </span>
                <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-400">
                  {selectedIssue.priority} Priority
                </span>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-medium text-slate-300">
                  Description
                </h3>
                <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
                  {selectedIssue.description || "No description provided."}
                </p>
              </div>

              {[
                ["Environment", selectedIssue.environment],
                ["Assignee", selectedIssue.assignee],
                ["Affected User Impact", selectedIssue.affectedUserImpact],
                ["Reproduction Steps", selectedIssue.reproductionSteps],
                ["Expected Result", selectedIssue.expectedResult],
                ["Actual Result", selectedIssue.actualResult],
              ].map(([label, value]) =>
                value ? (
                  <div key={label}>
                    <h3 className="mb-2 text-sm font-medium text-slate-300">
                      {label}
                    </h3>
                    <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
                      {value}
                    </p>
                  </div>
                ) : null
              )}

              {/* Comments */}
              <section className="border-t border-white/10 pt-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200">Comments</h3>
                    <p className="text-xs text-slate-500 mt-1">Discuss this issue with your workspace.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadComments(selectedIssue._id)}
                    disabled={commentsLoading}
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white disabled:opacity-50"
                  >
                    <RefreshCw size={13} /> Refresh
                  </button>
                </div>

                {commentsError && (
                  <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                    {commentsError}
                  </div>
                )}

                {commentsLoading ? (
                  <div className="py-6 text-center text-sm text-slate-500">Loading comments...</div>
                ) : comments.length === 0 ? (
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5 text-center text-sm text-slate-500">
                    No comments yet. Be the first to add one.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-4">
                    {comments.map((comment) => (
                      <article key={comment._id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <p className="text-sm font-medium text-violet-300">
                            {comment.user?.name || comment.user?.email || "User"}
                          </p>
                          <time className="text-xs text-slate-500">
                            {formatDateTime(comment.createdAt)}
                          </time>
                        </div>
                        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-300">
                          {comment.text}
                        </p>
                      </article>
                    ))}
                  </div>
                )}

                <form onSubmit={handleAddComment} className="mt-4 space-y-3">
                  <textarea
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    rows={3}
                    maxLength={2000}
                    placeholder="Write a comment..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-slate-200 outline-none focus:border-violet-500"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-slate-600">{commentText.length}/2000</p>
                    <button
                      type="submit"
                      disabled={commentSubmitting || !commentText.trim()}
                      className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {commentSubmitting ? "Adding..." : "Add Comment"}
                    </button>
                  </div>
                </form>
              </section>

              <div className="border-t border-white/10 pt-4 text-xs text-slate-500">
                Reported on {formatDate(selectedIssue.createdAt)}
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={closeModal}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-400 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => openEditModal(selectedIssue)}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500"
                >
                  <Pencil size={15} />
                  Edit Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Issues;
