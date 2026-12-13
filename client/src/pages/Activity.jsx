// // // import { useEffect, useState } from "react";
// // // import { Activity as ActivityIcon, Clock, Bug, MessageSquare, RefreshCw } from "lucide-react";
// // // import { getIssues, getIssueActivity } from "../services/api";

// // // const Activity = () => {
// // //   const [activities, setActivities] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   const fetchActivity = async () => {
// // //     try {
// // //       setLoading(true);
// // //       setError("");

// // //       const issuesResponse = await getIssues();
// // //       const issues = issuesResponse.issues || [];

// // //       const activityResponses = await Promise.all(
// // //         issues.map((issue) => getIssueActivity(issue._id))
// // //       );

// // //       const allActivities = activityResponses.flatMap(
// // //         (response) => response.activities || []
// // //       );

// // //       allActivities.sort(
// // //         (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
// // //       );

// // //       setActivities(allActivities);
// // //     } catch (err) {
// // //       setError(err.message || "Unable to load activity history.");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchActivity();
// // //   }, []);

// // //   const getActivityIcon = (action) => {
// // //     switch (action) {
// // //       case "created":
// // //         return <Bug size={18} />;
// // //       case "comment_added":
// // //         return <MessageSquare size={18} />;
// // //       case "status_changed":
// // //         return <RefreshCw size={18} />;
// // //       default:
// // //         return <ActivityIcon size={18} />;
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-[#08080b] text-white p-6 md:p-8">
// // //       <div className="max-w-7xl mx-auto">
// // //         <div className="mb-8">
// // //           <p className="text-sm text-gray-500 mb-2">
// // //             Workspace / Monitoring
// // //           </p>

// // //           <h1 className="text-3xl font-bold">Activity History</h1>

// // //           <p className="text-gray-400 mt-2">
// // //             Track every change, update, and investigation across your issues.
// // //           </p>
// // //         </div>

// // //         <div className="bg-[#111114] border border-[#27272a] rounded-2xl p-6">
// // //           <div className="flex items-center justify-between mb-6">
// // //             <div>
// // //               <h2 className="text-lg font-semibold">Recent Activity</h2>
// // //               <p className="text-sm text-gray-500 mt-1">
// // //                 Your latest workspace events
// // //               </p>
// // //             </div>

// // //             <button
// // //               onClick={fetchActivity}
// // //               className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#27272a] text-gray-300 hover:bg-[#1c1c20] transition"
// // //             >
// // //               <RefreshCw size={16} />
// // //               Refresh
// // //             </button>
// // //           </div>

// // //           {loading ? (
// // //             <div className="text-center py-12 text-gray-400">
// // //               Loading activity history...
// // //             </div>
// // //           ) : error ? (
// // //             <div className="text-center py-12 text-red-400">
// // //               {error}
// // //             </div>
// // //           ) : activities.length === 0 ? (
// // //             <div className="text-center py-16">
// // //               <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
// // //                 <ActivityIcon size={26} />
// // //               </div>

// // //               <h3 className="text-lg font-semibold">No activity yet</h3>

// // //               <p className="text-gray-500 mt-2">
// // //                 Create or update an issue to see activity here.
// // //               </p>
// // //             </div>
// // //           ) : (
// // //             <div className="space-y-5">
// // //               {activities.map((activity) => (
// // //                 <div
// // //                   key={activity._id}
// // //                   className="flex gap-4 border-b border-[#27272a] pb-5 last:border-0"
// // //                 >
// // //                   <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
// // //                     {getActivityIcon(activity.action)}
// // //                   </div>

// // //                   <div className="flex-1 min-w-0">
// // //                     <p className="text-gray-200">
// // //                       {activity.description}
// // //                     </p>

// // //                     <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
// // //                       <Clock size={13} />

// // //                       {new Date(activity.createdAt).toLocaleString()}
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           )}
// // //         </div>

// // //         <div className="mt-6 text-xs text-gray-600">
// // //           DevTrace · Smart Bug & Issue Investigation Workspace
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Activity;


// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import {
// //   Activity as ActivityIcon,
// //   Clock,
// //   Bug,
// //   MessageSquare,
// //   RefreshCw,
// //   LayoutDashboard,
// //   Settings,
// //   LogOut,
// // } from "lucide-react";
// // import { useAuth } from "../context/AuthContext";
// // import { getIssues, getIssueActivity } from "../services/api";

// // const Activity = () => {
// //   const { user, logout } = useAuth();
// //   const navigate = useNavigate();

// //   const [activities, setActivities] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const fetchActivity = async () => {
// //     try {
// //       setLoading(true);
// //       setError("");

// //       const issuesResponse = await getIssues();
// //       const issues = issuesResponse.issues || [];

// //       const activityResponses = await Promise.all(
// //         issues.map((issue) => getIssueActivity(issue._id))
// //       );

// //       const allActivities = activityResponses.flatMap(
// //         (response) => response.activities || []
// //       );

// //       allActivities.sort(
// //         (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
// //       );

// //       setActivities(allActivities);
// //     } catch (err) {
// //       setError(err.message || "Unable to load activity history.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchActivity();
// //   }, []);

// //   const getActivityIcon = (action) => {
// //     switch (action) {
// //       case "created":
// //         return <Bug size={18} />;
// //       case "comment_added":
// //         return <MessageSquare size={18} />;
// //       case "status_changed":
// //         return <RefreshCw size={18} />;
// //       default:
// //         return <ActivityIcon size={18} />;
// //     }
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
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
// //           >
// //             <LayoutDashboard size={18} />
// //             Dashboard
// //           </button>

// //           <button
// //             onClick={() => navigate("/issues")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
// //           >
// //             <Bug size={18} />
// //             Issues
// //           </button>

// //           <button
// //             onClick={() => navigate("/activity")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
// //           >
// //             <ActivityIcon size={18} />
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

// //       {/* Main Content */}
// //       <main className="flex-1 min-w-0">
// //         {/* Header */}
// //         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
// //           <div>
// //             <p className="text-sm text-zinc-500">
// //               Workspace / Monitoring
// //             </p>
// //             <h2 className="text-xl font-semibold mt-1">
// //               Activity History
// //             </h2>
// //           </div>

// //           <div className="flex items-center gap-3">
// //             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
// //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// //             </div>

// //             <div className="hidden sm:block">
// //               <p className="text-sm font-medium">
// //                 {user?.name || "User"}
// //               </p>
// //               <p className="text-xs text-zinc-500">
// //                 {user?.email || ""}
// //               </p>
// //             </div>
// //           </div>
// //         </header>

// //         {/* Activity History */}
// //         <div className="p-6 md:p-8 lg:p-10">
// //           <div className="mb-8">
// //             <h1 className="text-3xl font-bold">
// //               Activity History
// //             </h1>

// //             <p className="text-gray-400 mt-2">
// //               Track every change, update, and investigation across your issues.
// //             </p>
// //           </div>

// //           <div className="bg-[#111114] border border-[#27272a] rounded-2xl p-6">
// //             <div className="flex items-center justify-between mb-6">
// //               <div>
// //                 <h2 className="text-lg font-semibold">
// //                   Recent Activity
// //                 </h2>

// //                 <p className="text-sm text-gray-500 mt-1">
// //                   Your latest workspace events
// //                 </p>
// //               </div>

// //               <button
// //                 onClick={fetchActivity}
// //                 className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#27272a] text-gray-300 hover:bg-[#1c1c20] transition"
// //               >
// //                 <RefreshCw size={16} />
// //                 Refresh
// //               </button>
// //             </div>

// //             {loading ? (
// //               <div className="text-center py-12 text-gray-400">
// //                 Loading activity history...
// //               </div>
// //             ) : error ? (
// //               <div className="text-center py-12 text-red-400">
// //                 {error}
// //               </div>
// //             ) : activities.length === 0 ? (
// //               <div className="text-center py-16">
// //                 <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
// //                   <ActivityIcon size={26} />
// //                 </div>

// //                 <h3 className="text-lg font-semibold">
// //                   No activity yet
// //                 </h3>

// //                 <p className="text-gray-500 mt-2">
// //                   Create or update an issue to see activity here.
// //                 </p>
// //               </div>
// //             ) : (
// //               <div className="space-y-5">
// //                 {activities.map((activity) => (
// //                   <div
// //                     key={activity._id}
// //                     className="flex gap-4 border-b border-[#27272a] pb-5 last:border-0"
// //                   >
// //                     <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
// //                       {getActivityIcon(activity.action)}
// //                     </div>

// //                     <div className="flex-1 min-w-0">
// //                       <p className="text-gray-200">
// //                         {activity.description}
// //                       </p>

// //                       <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
// //                         <Clock size={13} />

// //                         {new Date(activity.createdAt).toLocaleString()}
// //                       </div>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             )}
// //           </div>

// //           <div className="mt-6 text-xs text-gray-600">
// //             DevTrace · Smart Bug & Issue Investigation Workspace
// //           </div>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Activity;


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Activity as ActivityIcon,
//   Clock,
//   Bug,
//   MessageSquare,
//   RefreshCw,
//   LayoutDashboard,
//   Settings,
//   LogOut,
//   Kanban,
// } from "lucide-react";
// import { useAuth } from "../context/AuthContext";
// import { getIssues, getIssueActivity } from "../services/api";

// const Activity = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchActivity = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const issuesResponse = await getIssues();
//       const issues = issuesResponse.issues || [];

//       const activityResponses = await Promise.all(
//         issues.map((issue) => getIssueActivity(issue._id))
//       );

//       const allActivities = activityResponses.flatMap(
//         (response) => response.activities || []
//       );

//       allActivities.sort(
//         (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//       );

//       setActivities(allActivities);
//     } catch (err) {
//       setError(err.message || "Unable to load activity history.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchActivity();
//   }, []);

//   const getActivityIcon = (action) => {
//     switch (action) {
//       case "created":
//         return <Bug size={18} />;
//       case "comment_added":
//         return <MessageSquare size={18} />;
//       case "status_changed":
//         return <RefreshCw size={18} />;
//       default:
//         return <ActivityIcon size={18} />;
//     }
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
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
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
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
//           >
//             <ActivityIcon size={18} />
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

//       {/* Main Content */}
//       <main className="flex-1 min-w-0">
//         {/* Header */}
//         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
//           <div>
//             <p className="text-sm text-zinc-500">
//               Workspace / Monitoring
//             </p>
//             <h2 className="text-xl font-semibold mt-1">
//               Activity History
//             </h2>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
//               {user?.name?.charAt(0)?.toUpperCase() || "U"}
//             </div>

//             <div className="hidden sm:block">
//               <p className="text-sm font-medium">
//                 {user?.name || "User"}
//               </p>
//               <p className="text-xs text-zinc-500">
//                 {user?.email || ""}
//               </p>
//             </div>
//           </div>
//         </header>

//         {/* Activity History */}
//         <div className="p-6 md:p-8 lg:p-10">
//           <div className="mb-8">
//             <h1 className="text-3xl font-bold">
//               Activity History
//             </h1>

//             <p className="text-gray-400 mt-2">
//               Track every change, update, and investigation across your issues.
//             </p>
//           </div>

//           <div className="bg-[#111114] border border-[#27272a] rounded-2xl p-6">
//             <div className="flex items-center justify-between mb-6">
//               <div>
//                 <h2 className="text-lg font-semibold">
//                   Recent Activity
//                 </h2>

//                 <p className="text-sm text-gray-500 mt-1">
//                   Your latest workspace events
//                 </p>
//               </div>

//               <button
//                 onClick={fetchActivity}
//                 className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#27272a] text-gray-300 hover:bg-[#1c1c20] transition"
//               >
//                 <RefreshCw size={16} />
//                 Refresh
//               </button>
//             </div>

//             {loading ? (
//               <div className="text-center py-12 text-gray-400">
//                 Loading activity history...
//               </div>
//             ) : error ? (
//               <div className="text-center py-12 text-red-400">
//                 {error}
//               </div>
//             ) : activities.length === 0 ? (
//               <div className="text-center py-16">
//                 <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
//                   <ActivityIcon size={26} />
//                 </div>

//                 <h3 className="text-lg font-semibold">
//                   No activity yet
//                 </h3>

//                 <p className="text-gray-500 mt-2">
//                   Create or update an issue to see activity here.
//                 </p>
//               </div>
//             ) : (
//               <div className="space-y-5">
//                 {activities.map((activity) => (
//                   <div
//                     key={activity._id}
//                     className="flex gap-4 border-b border-[#27272a] pb-5 last:border-0"
//                   >
//                     <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
//                       {getActivityIcon(activity.action)}
//                     </div>

//                     <div className="flex-1 min-w-0">
//                       <p className="text-gray-200">
//                         {activity.description}
//                       </p>

//                       <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
//                         <Clock size={13} />

//                         {new Date(activity.createdAt).toLocaleString()}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="mt-6 text-xs text-gray-600">
//             DevTrace · Smart Bug & Issue Investigation Workspace
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Activity;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity as ActivityIcon,
  Clock,
  Bug,
  MessageSquare,
  RefreshCw,
  LayoutDashboard,
  Settings,
  LogOut,
  Kanban,
  BarChart3,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getIssues, getIssueActivity } from "../services/api";

const Activity = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchActivity = async () => {
    try {
      setLoading(true);
      setError("");

      const issuesResponse = await getIssues();
      const issues = issuesResponse.issues || [];

      const activityResponses = await Promise.all(
        issues.map((issue) => getIssueActivity(issue._id))
      );

      const allActivities = activityResponses.flatMap(
        (response) => response.activities || []
      );

      allActivities.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setActivities(allActivities);
    } catch (err) {
      setError(err.message || "Unable to load activity history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  const getActivityIcon = (action) => {
    switch (action) {
      case "created":
        return <Bug size={18} />;
      case "comment_added":
        return <MessageSquare size={18} />;
      case "status_changed":
        return <RefreshCw size={18} />;
      default:
        return <ActivityIcon size={18} />;
    }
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
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition-colors"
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
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
          >
            <ActivityIcon size={18} />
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

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Header */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
          <div>
            <p className="text-sm text-zinc-500">
              Workspace / Monitoring
            </p>
            <h2 className="text-xl font-semibold mt-1">
              Activity History
            </h2>
          </div>

          <div className="flex items-center gap-3">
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

        {/* Activity History */}
        <div className="p-6 md:p-8 lg:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">
              Activity History
            </h1>

            <p className="text-gray-400 mt-2">
              Track every change, update, and investigation across your issues.
            </p>
          </div>

          <div className="bg-[#111114] border border-[#27272a] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold">
                  Recent Activity
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Your latest workspace events
                </p>
              </div>

              <button
                onClick={fetchActivity}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#27272a] text-gray-300 hover:bg-[#1c1c20] transition"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12 text-gray-400">
                Loading activity history...
              </div>
            ) : error ? (
              <div className="text-center py-12 text-red-400">
                {error}
              </div>
            ) : activities.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <ActivityIcon size={26} />
                </div>

                <h3 className="text-lg font-semibold">
                  No activity yet
                </h3>

                <p className="text-gray-500 mt-2">
                  Create or update an issue to see activity here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {activities.map((activity) => (
                  <div
                    key={activity._id}
                    className="flex gap-4 border-b border-[#27272a] pb-5 last:border-0"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                      {getActivityIcon(activity.action)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-gray-200">
                        {activity.description}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                        <Clock size={13} />

                        {new Date(activity.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 text-xs text-gray-600">
            DevTrace · Smart Bug & Issue Investigation Workspace
          </div>
        </div>
      </main>
    </div>
  );
};

export default Activity;