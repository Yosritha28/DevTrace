// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import {
// //   Bug,
// //   LayoutDashboard,
// //   Activity,
// //   Settings as SettingsIcon,
// //   LogOut,
// //   User,
// //   Shield,
// //   Bell,
// //   Save,
// //   Lock,
// // } from "lucide-react";
// // import { useAuth } from "../context/AuthContext";

// // const Settings = () => {
// //   const { user, logout } = useAuth();
// //   const navigate = useNavigate();

// //   const [name, setName] = useState(user?.name || "");
// //   const [email] = useState(user?.email || "");
// //   const [notifications, setNotifications] = useState(true);
// //   const [success, setSuccess] = useState("");

// //   const handleSave = (event) => {
// //     event.preventDefault();

// //     // Profile updates require a backend endpoint.
// //     // This page currently handles local UI preferences only.
// //     setSuccess(
// //       "Settings UI is ready. Profile changes require backend integration."
// //     );
// //   };

// //   const handleLogout = () => {
// //     logout();
// //     navigate("/login");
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
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
// //           >
// //             <LayoutDashboard size={18} />
// //             Dashboard
// //           </button>

// //           <button
// //             onClick={() => navigate("/issues")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
// //           >
// //             <Bug size={18} />
// //             Issues
// //           </button>

// //           <button
// //             onClick={() => navigate("/activity")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
// //           >
// //             <Activity size={18} />
// //             Activity
// //           </button>

// //           <button
// //             onClick={() => navigate("/settings")}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
// //           >
// //             <SettingsIcon size={18} />
// //             Settings
// //           </button>
// //         </nav>

// //         <div className="mt-auto">
// //           <button
// //             onClick={handleLogout}
// //             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm transition"
// //           >
// //             <LogOut size={18} />
// //             Logout
// //           </button>
// //         </div>
// //       </aside>

// //       {/* Main Content */}
// //       <main className="flex-1 min-w-0">
// //         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
// //           <div>
// //             <p className="text-sm text-zinc-500">Workspace / Preferences</p>
// //             <h2 className="text-xl font-semibold mt-1">Settings</h2>
// //           </div>

// //           <div className="flex items-center gap-4">
// //             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
// //               {user?.name?.charAt(0)?.toUpperCase() || "U"}
// //             </div>

// //             <div className="hidden sm:block">
// //               <p className="text-sm font-medium">{user?.name || "User"}</p>
// //               <p className="text-xs text-zinc-500">{user?.email || ""}</p>
// //             </div>
// //           </div>
// //         </header>

// //         <div className="p-6 lg:p-10 max-w-5xl">
// //           <div className="mb-8">
// //             <h1 className="text-2xl font-bold">Workspace Settings</h1>
// //             <p className="text-sm text-zinc-400 mt-2">
// //               Manage your profile and application preferences.
// //             </p>
// //           </div>

// //           {success && (
// //             <div className="mb-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
// //               {success}
// //             </div>
// //           )}

// //           <form onSubmit={handleSave} className="space-y-6">
// //             {/* Profile Settings */}
// //             <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
// //               <div className="flex items-center gap-3 mb-6">
// //                 <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
// //                   <User size={20} />
// //                 </div>

// //                 <div>
// //                   <h3 className="font-semibold">Profile Settings</h3>
// //                   <p className="text-xs text-zinc-500 mt-1">
// //                     Your personal account information
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="space-y-5">
// //                 <div>
// //                   <label className="block text-sm text-zinc-300 mb-2">
// //                     Full Name
// //                   </label>

// //                   <input
// //                     value={name}
// //                     onChange={(event) => setName(event.target.value)}
// //                     placeholder="Enter your name"
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm text-zinc-300 mb-2">
// //                     Email Address
// //                   </label>

// //                   <input
// //                     value={email}
// //                     disabled
// //                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-500 outline-none cursor-not-allowed"
// //                   />

// //                   <p className="text-xs text-zinc-600 mt-2">
// //                     Email address cannot be changed here.
// //                   </p>
// //                 </div>
// //               </div>
// //             </section>

// //             {/* Security */}
// //             <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
// //               <div className="flex items-center gap-3 mb-5">
// //                 <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
// //                   <Shield size={20} />
// //                 </div>

// //                 <div>
// //                   <h3 className="font-semibold">Security</h3>
// //                   <p className="text-xs text-zinc-500 mt-1">
// //                     Account security and access
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
// //                 <div className="flex items-center gap-3">
// //                   <Lock size={18} className="text-zinc-400" />

// //                   <div>
// //                     <p className="text-sm font-medium">Password</p>
// //                     <p className="text-xs text-zinc-500 mt-1">
// //                       Password is securely managed through authentication.
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg">
// //                   Protected
// //                 </span>
// //               </div>
// //             </section>

// //             {/* Preferences */}
// //             <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
// //               <div className="flex items-center gap-3 mb-6">
// //                 <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
// //                   <Bell size={20} />
// //                 </div>

// //                 <div>
// //                   <h3 className="font-semibold">Workspace Preferences</h3>
// //                   <p className="text-xs text-zinc-500 mt-1">
// //                     Customize your workspace experience
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="flex items-center justify-between gap-4">
// //                 <div>
// //                   <p className="text-sm font-medium">Notifications</p>
// //                   <p className="text-xs text-zinc-500 mt-1">
// //                     Enable workspace notification preferences.
// //                   </p>
// //                 </div>

// //                 <button
// //                   type="button"
// //                   onClick={() => setNotifications(!notifications)}
// //                   className={`w-12 h-6 rounded-full relative transition ${
// //                     notifications ? "bg-violet-600" : "bg-zinc-700"
// //                   }`}
// //                 >
// //                   <span
// //                     className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${
// //                       notifications ? "left-7" : "left-1"
// //                     }`}
// //                   />
// //                 </button>
// //               </div>
// //             </section>

// //             {/* Save */}
// //             <div className="flex justify-end">
// //               <button
// //                 type="submit"
// //                 className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 transition"
// //               >
// //                 <Save size={17} />
// //                 Save Preferences
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Settings;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Bug,
//   LayoutDashboard,
//   Activity,
//   Kanban,
//   Settings as SettingsIcon,
//   LogOut,
//   User,
//   Shield,
//   Bell,
//   Save,
//   Lock,
// } from "lucide-react";
// import { useAuth } from "../context/AuthContext";

// const Settings = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [name, setName] = useState(user?.name || "");
//   const [email] = useState(user?.email || "");
//   const [notifications, setNotifications] = useState(true);
//   const [success, setSuccess] = useState("");

//   const handleSave = (event) => {
//     event.preventDefault();

//     // Profile updates require a backend endpoint.
//     // This page currently handles local UI preferences only.
//     setSuccess(
//       "Settings UI is ready. Profile changes require backend integration."
//     );
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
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
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
//           >
//             <LayoutDashboard size={18} />
//             Dashboard
//           </button>

//           <button
//             onClick={() => navigate("/issues")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
//           >
//             <Bug size={18} />
//             Issues
//           </button>

//           {/* Board Navigation */}
//           <button
//             onClick={() => navigate("/board")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
//           >
//             <Kanban size={18} />
//             Board
//           </button>

//           <button
//             onClick={() => navigate("/activity")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
//           >
//             <Activity size={18} />
//             Activity
//           </button>

//           <button
//             onClick={() => navigate("/settings")}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
//           >
//             <SettingsIcon size={18} />
//             Settings
//           </button>
//         </nav>

//         <div className="mt-auto">
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm transition"
//           >
//             <LogOut size={18} />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 min-w-0">
//         <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
//           <div>
//             <p className="text-sm text-zinc-500">Workspace / Preferences</p>
//             <h2 className="text-xl font-semibold mt-1">Settings</h2>
//           </div>

//           <div className="flex items-center gap-4">
//             <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
//               {user?.name?.charAt(0)?.toUpperCase() || "U"}
//             </div>

//             <div className="hidden sm:block">
//               <p className="text-sm font-medium">{user?.name || "User"}</p>
//               <p className="text-xs text-zinc-500">{user?.email || ""}</p>
//             </div>
//           </div>
//         </header>

//         <div className="p-6 lg:p-10 max-w-5xl">
//           <div className="mb-8">
//             <h1 className="text-2xl font-bold">Workspace Settings</h1>
//             <p className="text-sm text-zinc-400 mt-2">
//               Manage your profile and application preferences.
//             </p>
//           </div>

//           {success && (
//             <div className="mb-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
//               {success}
//             </div>
//           )}

//           <form onSubmit={handleSave} className="space-y-6">
//             {/* Profile Settings */}
//             <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
//               <div className="flex items-center gap-3 mb-6">
//                 <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
//                   <User size={20} />
//                 </div>

//                 <div>
//                   <h3 className="font-semibold">Profile Settings</h3>
//                   <p className="text-xs text-zinc-500 mt-1">
//                     Your personal account information
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-5">
//                 <div>
//                   <label className="block text-sm text-zinc-300 mb-2">
//                     Full Name
//                   </label>

//                   <input
//                     value={name}
//                     onChange={(event) => setName(event.target.value)}
//                     placeholder="Enter your name"
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm text-zinc-300 mb-2">
//                     Email Address
//                   </label>

//                   <input
//                     value={email}
//                     disabled
//                     className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-500 outline-none cursor-not-allowed"
//                   />

//                   <p className="text-xs text-zinc-600 mt-2">
//                     Email address cannot be changed here.
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* Security */}
//             <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
//               <div className="flex items-center gap-3 mb-5">
//                 <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
//                   <Shield size={20} />
//                 </div>

//                 <div>
//                   <h3 className="font-semibold">Security</h3>
//                   <p className="text-xs text-zinc-500 mt-1">
//                     Account security and access
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
//                 <div className="flex items-center gap-3">
//                   <Lock size={18} className="text-zinc-400" />

//                   <div>
//                     <p className="text-sm font-medium">Password</p>
//                     <p className="text-xs text-zinc-500 mt-1">
//                       Password is securely managed through authentication.
//                     </p>
//                   </div>
//                 </div>

//                 <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg">
//                   Protected
//                 </span>
//               </div>
//             </section>

//             {/* Preferences */}
//             <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
//               <div className="flex items-center gap-3 mb-6">
//                 <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
//                   <Bell size={20} />
//                 </div>

//                 <div>
//                   <h3 className="font-semibold">Workspace Preferences</h3>
//                   <p className="text-xs text-zinc-500 mt-1">
//                     Customize your workspace experience
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center justify-between gap-4">
//                 <div>
//                   <p className="text-sm font-medium">Notifications</p>
//                   <p className="text-xs text-zinc-500 mt-1">
//                     Enable workspace notification preferences.
//                   </p>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setNotifications(!notifications)}
//                   className={`w-12 h-6 rounded-full relative transition ${
//                     notifications ? "bg-violet-600" : "bg-zinc-700"
//                   }`}
//                 >
//                   <span
//                     className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${
//                       notifications ? "left-7" : "left-1"
//                     }`}
//                   />
//                 </button>
//               </div>
//             </section>

//             {/* Save */}
//             <div className="flex justify-end">
//               <button
//                 type="submit"
//                 className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 transition"
//               >
//                 <Save size={17} />
//                 Save Preferences
//               </button>
//             </div>
//           </form>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Settings;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bug,
  LayoutDashboard,
  Activity,
  Kanban,
  Settings as SettingsIcon,
  LogOut,
  User,
  Shield,
  Bell,
  Save,
  Lock,
  BarChart3,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || "");
  const [notifications, setNotifications] = useState(true);
  const [success, setSuccess] = useState("");

  const handleSave = (event) => {
    event.preventDefault();

    // Profile updates require a backend endpoint.
    // This page currently handles local UI preferences only.
    setSuccess(
      "Settings UI is ready. Profile changes require backend integration."
    );
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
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
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <button
            onClick={() => navigate("/issues")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
          >
            <Bug size={18} />
            Issues
          </button>

          {/* Board Navigation */}
          <button
            onClick={() => navigate("/board")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
          >
            <Kanban size={18} />
            Board
          </button>

          {/* Insights Navigation */}
          <button
            onClick={() => navigate("/insights")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
          >
            <BarChart3 size={18} />
            Insights
          </button>

          <button
            onClick={() => navigate("/activity")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 text-sm transition"
          >
            <Activity size={18} />
            Activity
          </button>

          <button
            onClick={() => navigate("/settings")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-600/15 text-violet-400 text-sm font-medium"
          >
            <SettingsIcon size={18} />
            Settings
          </button>
        </nav>

        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-400 text-sm transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-10">
          <div>
            <p className="text-sm text-zinc-500">Workspace / Preferences</p>
            <h2 className="text-xl font-semibold mt-1">Settings</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-sm font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-medium">{user?.name || "User"}</p>
              <p className="text-xs text-zinc-500">{user?.email || ""}</p>
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-5xl">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Workspace Settings</h1>
            <p className="text-sm text-zinc-400 mt-2">
              Manage your profile and application preferences.
            </p>
          </div>

          {success && (
            <div className="mb-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
              {success}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            {/* Profile Settings */}
            <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
                  <User size={20} />
                </div>

                <div>
                  <h3 className="font-semibold">Profile Settings</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Your personal account information
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-zinc-300 mb-2">
                    Full Name
                  </label>

                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-300 mb-2">
                    Email Address
                  </label>

                  <input
                    value={email}
                    disabled
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-zinc-500 outline-none cursor-not-allowed"
                  />

                  <p className="text-xs text-zinc-600 mt-2">
                    Email address cannot be changed here.
                  </p>
                </div>
              </div>
            </section>

            {/* Security */}
            <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                  <Shield size={20} />
                </div>

                <div>
                  <h3 className="font-semibold">Security</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Account security and access
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <div className="flex items-center gap-3">
                  <Lock size={18} className="text-zinc-400" />

                  <div>
                    <p className="text-sm font-medium">Password</p>
                    <p className="text-xs text-zinc-500 mt-1">
                      Password is securely managed through authentication.
                    </p>
                  </div>
                </div>

                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg">
                  Protected
                </span>
              </div>
            </section>

            {/* Preferences */}
            <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                  <Bell size={20} />
                </div>

                <div>
                  <h3 className="font-semibold">Workspace Preferences</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Customize your workspace experience
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">Notifications</p>
                  <p className="text-xs text-zinc-500 mt-1">
                    Enable workspace notification preferences.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 rounded-full relative transition ${
                    notifications ? "bg-violet-600" : "bg-zinc-700"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${
                      notifications ? "left-7" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* Save */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium hover:bg-violet-500 transition"
              >
                <Save size={17} />
                Save Preferences
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Settings;
