// // // // // // // // import { useState } from 'react'
// // // // // // // // import heroImg from './assets/hero.png'
// // // // // // // // import reactLogo from './assets/react.svg'
// // // // // // // // import viteLogo from './assets/vite.svg'
// // // // // // // // import './App.css'

// // // // // // // // function App() {
// // // // // // // //   const [count, setCount] = useState(0)

// // // // // // // //   return (
// // // // // // // //     <>
// // // // // // // //       <section id="center">
// // // // // // // //         <div className="hero">
// // // // // // // //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// // // // // // // //           <img src={reactLogo} className="framework" alt="React logo" />
// // // // // // // //           <img src={viteLogo} className="vite" alt="Vite logo" />
// // // // // // // //         </div>
// // // // // // // //         <div>
// // // // // // // //           <h1>Get started</h1>
// // // // // // // //           <p>
// // // // // // // //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// // // // // // // //           </p>
// // // // // // // //         </div>
// // // // // // // //         <button
// // // // // // // //           type="button"
// // // // // // // //           className="counter"
// // // // // // // //           onClick={() => setCount((count) => count + 1)}
// // // // // // // //         >
// // // // // // // //           Count is {count}
// // // // // // // //         </button>
// // // // // // // //       </section>

// // // // // // // //       <div className="ticks"></div>

// // // // // // // //       <section id="next-steps">
// // // // // // // //         <div id="docs">
// // // // // // // //           <svg className="icon" role="presentation" aria-hidden="true">
// // // // // // // //             <use href="/icons.svg#documentation-icon"></use>
// // // // // // // //           </svg>
// // // // // // // //           <h2>Documentation</h2>
// // // // // // // //           <p>Your questions, answered</p>
// // // // // // // //           <ul>
// // // // // // // //             <li>
// // // // // // // //               <a href="https://vite.dev/" target="_blank">
// // // // // // // //                 <img className="logo" src={viteLogo} alt="" />
// // // // // // // //                 Explore Vite
// // // // // // // //               </a>
// // // // // // // //             </li>
// // // // // // // //             <li>
// // // // // // // //               <a href="https://react.dev/" target="_blank">
// // // // // // // //                 <img className="button-icon" src={reactLogo} alt="" />
// // // // // // // //                 Learn more
// // // // // // // //               </a>
// // // // // // // //             </li>
// // // // // // // //           </ul>
// // // // // // // //         </div>
// // // // // // // //         <div id="social">
// // // // // // // //           <svg className="icon" role="presentation" aria-hidden="true">
// // // // // // // //             <use href="/icons.svg#social-icon"></use>
// // // // // // // //           </svg>
// // // // // // // //           <h2>Connect with us</h2>
// // // // // // // //           <p>Join the Vite community</p>
// // // // // // // //           <ul>
// // // // // // // //             <li>
// // // // // // // //               <a href="https://github.com/vitejs/vite" target="_blank">
// // // // // // // //                 <svg
// // // // // // // //                   className="button-icon"
// // // // // // // //                   role="presentation"
// // // // // // // //                   aria-hidden="true"
// // // // // // // //                 >
// // // // // // // //                   <use href="/icons.svg#github-icon"></use>
// // // // // // // //                 </svg>
// // // // // // // //                 GitHub
// // // // // // // //               </a>
// // // // // // // //             </li>
// // // // // // // //             <li>
// // // // // // // //               <a href="https://chat.vite.dev/" target="_blank">
// // // // // // // //                 <svg
// // // // // // // //                   className="button-icon"
// // // // // // // //                   role="presentation"
// // // // // // // //                   aria-hidden="true"
// // // // // // // //                 >
// // // // // // // //                   <use href="/icons.svg#discord-icon"></use>
// // // // // // // //                 </svg>
// // // // // // // //                 Discord
// // // // // // // //               </a>
// // // // // // // //             </li>
// // // // // // // //             <li>
// // // // // // // //               <a href="https://x.com/vite_js" target="_blank">
// // // // // // // //                 <svg
// // // // // // // //                   className="button-icon"
// // // // // // // //                   role="presentation"
// // // // // // // //                   aria-hidden="true"
// // // // // // // //                 >
// // // // // // // //                   <use href="/icons.svg#x-icon"></use>
// // // // // // // //                 </svg>
// // // // // // // //                 X.com
// // // // // // // //               </a>
// // // // // // // //             </li>
// // // // // // // //             <li>
// // // // // // // //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// // // // // // // //                 <svg
// // // // // // // //                   className="button-icon"
// // // // // // // //                   role="presentation"
// // // // // // // //                   aria-hidden="true"
// // // // // // // //                 >
// // // // // // // //                   <use href="/icons.svg#bluesky-icon"></use>
// // // // // // // //                 </svg>
// // // // // // // //                 Bluesky
// // // // // // // //               </a>
// // // // // // // //             </li>
// // // // // // // //           </ul>
// // // // // // // //         </div>
// // // // // // // //       </section>

// // // // // // // //       <div className="ticks"></div>
// // // // // // // //       <section id="spacer"></section>
// // // // // // // //     </>
// // // // // // // //   )
// // // // // // // // }

// // // // // // // // export default App


// // // // // // // import { useState } from 'react'
// // // // // // // import { motion } from 'framer-motion'
// // // // // // // import {
// // // // // // //   Activity,
// // // // // // //   AlertCircle,
// // // // // // //   ArrowDownRight,
// // // // // // //   ArrowUpRight,
// // // // // // //   Bell,
// // // // // // //   Bug,
// // // // // // //   CheckCircle2,
// // // // // // //   ChevronDown,
// // // // // // //   CircleHelp,
// // // // // // //   Clock3,
// // // // // // //   LayoutDashboard,
// // // // // // //   ListTodo,
// // // // // // //   Search,
// // // // // // //   Settings,
// // // // // // //   ShieldAlert,
// // // // // // //   Sparkles,
// // // // // // //   Users,
// // // // // // // } from 'lucide-react'

// // // // // // // const navigation = [
// // // // // // //   { name: 'Dashboard', icon: LayoutDashboard },
// // // // // // //   { name: 'Issues', icon: Bug },
// // // // // // //   { name: 'Kanban Board', icon: ListTodo },
// // // // // // //   { name: 'Insights', icon: Activity },
// // // // // // // ]

// // // // // // // const issues = [
// // // // // // //   {
// // // // // // //     id: 'DEV-104',
// // // // // // //     title: 'Login fails after session timeout',
// // // // // // //     project: 'Authentication',
// // // // // // //     severity: 'Critical',
// // // // // // //     status: 'Open',
// // // // // // //     date: 'Dec 11, 2026',
// // // // // // //   },
// // // // // // //   {
// // // // // // //     id: 'DEV-103',
// // // // // // //     title: 'Dashboard charts not loading',
// // // // // // //     project: 'Analytics',
// // // // // // //     severity: 'High',
// // // // // // //     status: 'In Progress',
// // // // // // //     date: 'Dec 10, 2026',
// // // // // // //   },
// // // // // // //   {
// // // // // // //     id: 'DEV-102',
// // // // // // //     title: 'Incorrect user profile avatar',
// // // // // // //     project: 'User Management',
// // // // // // //     severity: 'Medium',
// // // // // // //     status: 'Under Review',
// // // // // // //     date: 'Dec 10, 2026',
// // // // // // //   },
// // // // // // //   {
// // // // // // //     id: 'DEV-101',
// // // // // // //     title: 'Export button alignment issue',
// // // // // // //     project: 'Reports',
// // // // // // //     severity: 'Low',
// // // // // // //     status: 'Resolved',
// // // // // // //     date: 'Dec 09, 2026',
// // // // // // //   },
// // // // // // // ]

// // // // // // // const stats = [
// // // // // // //   {
// // // // // // //     label: 'Total Issues',
// // // // // // //     value: '248',
// // // // // // //     change: '+12.5%',
// // // // // // //     positive: true,
// // // // // // //     icon: Bug,
// // // // // // //     iconColor: 'text-violet-400',
// // // // // // //     iconBg: 'bg-violet-500/10',
// // // // // // //   },
// // // // // // //   {
// // // // // // //     label: 'Open Issues',
// // // // // // //     value: '64',
// // // // // // //     change: '+8.2%',
// // // // // // //     positive: false,
// // // // // // //     icon: AlertCircle,
// // // // // // //     iconColor: 'text-orange-400',
// // // // // // //     iconBg: 'bg-orange-500/10',
// // // // // // //   },
// // // // // // //   {
// // // // // // //     label: 'In Progress',
// // // // // // //     value: '38',
// // // // // // //     change: '+4.3%',
// // // // // // //     positive: true,
// // // // // // //     icon: Clock3,
// // // // // // //     iconColor: 'text-blue-400',
// // // // // // //     iconBg: 'bg-blue-500/10',
// // // // // // //   },
// // // // // // //   {
// // // // // // //     label: 'Resolved',
// // // // // // //     value: '146',
// // // // // // //     change: '+18.6%',
// // // // // // //     positive: true,
// // // // // // //     icon: CheckCircle2,
// // // // // // //     iconColor: 'text-emerald-400',
// // // // // // //     iconBg: 'bg-emerald-500/10',
// // // // // // //   },
// // // // // // // ]

// // // // // // // function SeverityBadge({ severity }) {
// // // // // // //   const styles = {
// // // // // // //     Critical: 'bg-red-500/10 text-red-400 border-red-500/20',
// // // // // // //     High: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
// // // // // // //     Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
// // // // // // //     Low: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <span
// // // // // // //       className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${styles[severity]}`}
// // // // // // //     >
// // // // // // //       {severity}
// // // // // // //     </span>
// // // // // // //   )
// // // // // // // }

// // // // // // // function StatusBadge({ status }) {
// // // // // // //   const styles = {
// // // // // // //     Open: 'bg-red-500/10 text-red-400',
// // // // // // //     'In Progress': 'bg-blue-500/10 text-blue-400',
// // // // // // //     'Under Review': 'bg-yellow-500/10 text-yellow-400',
// // // // // // //     Resolved: 'bg-emerald-500/10 text-emerald-400',
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <span
// // // // // // //       className={`inline-flex rounded-md px-2.5 py-1 text-xs font-medium ${styles[status]}`}
// // // // // // //     >
// // // // // // //       {status}
// // // // // // //     </span>
// // // // // // //   )
// // // // // // // }

// // // // // // // function App() {
// // // // // // //   const [activePage, setActivePage] = useState('Dashboard')

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen bg-[#0b0d12] text-slate-100">
// // // // // // //       <div className="flex min-h-screen">
// // // // // // //         {/* Sidebar */}
// // // // // // //         <aside className="hidden w-64 shrink-0 border-r border-white/[0.06] bg-[#0e1017] lg:flex lg:flex-col">
// // // // // // //           <div className="flex h-20 items-center gap-3 border-b border-white/[0.06] px-6">
// // // // // // //             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 shadow-lg shadow-violet-600/20">
// // // // // // //               <Bug size={22} className="text-white" />
// // // // // // //             </div>
// // // // // // //             <div>
// // // // // // //               <h1 className="text-lg font-bold tracking-tight">DevTrace</h1>
// // // // // // //               <p className="text-xs text-slate-500">Issue Investigation</p>
// // // // // // //             </div>
// // // // // // //           </div>

// // // // // // //           <div className="px-4 pt-7">
// // // // // // //             <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
// // // // // // //               Workspace
// // // // // // //             </p>

// // // // // // //             <nav className="space-y-1">
// // // // // // //               {navigation.map((item) => {
// // // // // // //                 const Icon = item.icon
// // // // // // //                 const isActive = activePage === item.name

// // // // // // //                 return (
// // // // // // //                   <button
// // // // // // //                     key={item.name}
// // // // // // //                     onClick={() => setActivePage(item.name)}
// // // // // // //                     className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
// // // // // // //                       isActive
// // // // // // //                         ? 'bg-violet-600/15 font-medium text-violet-300'
// // // // // // //                         : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
// // // // // // //                     }`}
// // // // // // //                   >
// // // // // // //                     <Icon size={18} />
// // // // // // //                     {item.name}
// // // // // // //                     {item.name === 'Issues' && (
// // // // // // //                       <span className="ml-auto rounded-md bg-white/[0.06] px-2 py-0.5 text-xs text-slate-400">
// // // // // // //                         64
// // // // // // //                       </span>
// // // // // // //                     )}
// // // // // // //                   </button>
// // // // // // //                 )
// // // // // // //               })}
// // // // // // //             </nav>
// // // // // // //           </div>

// // // // // // //           <div className="mt-8 px-4">
// // // // // // //             <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
// // // // // // //               General
// // // // // // //             </p>
// // // // // // //             <button
// // // // // // //               onClick={() => setActivePage('Settings')}
// // // // // // //               className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
// // // // // // //                 activePage === 'Settings'
// // // // // // //                   ? 'bg-violet-600/15 text-violet-300'
// // // // // // //                   : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
// // // // // // //               }`}
// // // // // // //             >
// // // // // // //               <Settings size={18} />
// // // // // // //               Settings
// // // // // // //             </button>
// // // // // // //             <button
// // // // // // //               onClick={() => setActivePage('Help & Support')}
// // // // // // //               className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 transition-all hover:bg-white/[0.04] hover:text-slate-200"
// // // // // // //             >
// // // // // // //               <CircleHelp size={18} />
// // // // // // //               Help & Support
// // // // // // //             </button>
// // // // // // //           </div>

// // // // // // //           <div className="mt-auto p-4">
// // // // // // //             <div className="rounded-xl border border-violet-500/15 bg-gradient-to-br from-violet-500/[0.10] to-indigo-500/[0.04] p-4">
// // // // // // //               <div className="mb-3 flex items-center gap-2">
// // // // // // //                 <Sparkles size={16} className="text-violet-400" />
// // // // // // //                 <span className="text-sm font-semibold text-slate-200">
// // // // // // //                   Smart Triage
// // // // // // //                 </span>
// // // // // // //               </div>
// // // // // // //               <p className="mb-4 text-xs leading-5 text-slate-400">
// // // // // // //                 Prioritize issues intelligently with risk scoring.
// // // // // // //               </p>
// // // // // // //               <button
// // // // // // //                 onClick={() => setActivePage('Insights')}
// // // // // // //                 className="w-full rounded-lg bg-violet-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-violet-500"
// // // // // // //               >
// // // // // // //                 Explore Insights
// // // // // // //               </button>
// // // // // // //             </div>

// // // // // // //             <div className="mt-4 flex items-center gap-3 border-t border-white/[0.06] pt-4">
// // // // // // //               <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold">
// // // // // // //                 Y
// // // // // // //               </div>
// // // // // // //               <div className="min-w-0 flex-1">
// // // // // // //                 <p className="truncate text-sm font-medium">Yosritha</p>
// // // // // // //                 <p className="truncate text-xs text-slate-500">Developer</p>
// // // // // // //               </div>
// // // // // // //               <ChevronDown size={16} className="text-slate-500" />
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </aside>

// // // // // // //         {/* Main content */}
// // // // // // //         <main className="min-w-0 flex-1">
// // // // // // //           {/* Topbar */}
// // // // // // //           <header className="flex h-20 items-center justify-between border-b border-white/[0.06] px-5 sm:px-8">
// // // // // // //             <div>
// // // // // // //               <p className="text-xs text-slate-500">Workspace / Overview</p>
// // // // // // //               <h2 className="mt-1 text-lg font-semibold tracking-tight">
// // // // // // //                 {activePage}
// // // // // // //               </h2>
// // // // // // //             </div>

// // // // // // //             <div className="flex items-center gap-3">
// // // // // // //               <div className="hidden items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 sm:flex">
// // // // // // //                 <Search size={16} className="text-slate-500" />
// // // // // // //                 <input
// // // // // // //                   placeholder="Search issues..."
// // // // // // //                   className="w-36 bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-600"
// // // // // // //                 />
// // // // // // //                 <span className="rounded border border-white/[0.08] px-1.5 py-0.5 text-[10px] text-slate-500">
// // // // // // //                   /
// // // // // // //                 </span>
// // // // // // //               </div>

// // // // // // //               <button
// // // // // // //                 aria-label="Notifications"
// // // // // // //                 className="relative rounded-lg border border-white/[0.08] p-2.5 text-slate-400 transition hover:bg-white/[0.04] hover:text-white"
// // // // // // //               >
// // // // // // //                 <Bell size={18} />
// // // // // // //                 <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-400" />
// // // // // // //               </button>

// // // // // // //               <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold">
// // // // // // //                 Y
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </header>

// // // // // // //           {/* Dashboard */}
// // // // // // //           <div className="mx-auto max-w-[1600px] p-5 sm:p-8">
// // // // // // //             <motion.div
// // // // // // //               initial={{ opacity: 0, y: 12 }}
// // // // // // //               animate={{ opacity: 1, y: 0 }}
// // // // // // //               transition={{ duration: 0.35 }}
// // // // // // //             >
// // // // // // //               <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
// // // // // // //                 <div>
// // // // // // //                   <h2 className="text-2xl font-semibold tracking-tight">
// // // // // // //                     Welcome back, Yosritha
// // // // // // //                   </h2>
// // // // // // //                   <p className="mt-1 text-sm text-slate-400">
// // // // // // //                     Here&apos;s what&apos;s happening with your issues today.
// // // // // // //                   </p>
// // // // // // //                 </div>

// // // // // // //                 <button
// // // // // // //                   onClick={() => setActivePage('Issues')}
// // // // // // //                   className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-600/10 transition hover:bg-violet-500"
// // // // // // //                 >
// // // // // // //                   <Bug size={16} />
// // // // // // //                   View All Issues
// // // // // // //                 </button>
// // // // // // //               </div>

// // // // // // //               {/* Stats */}
// // // // // // //               <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
// // // // // // //                 {stats.map((stat, index) => {
// // // // // // //                   const Icon = stat.icon

// // // // // // //                   return (
// // // // // // //                     <motion.div
// // // // // // //                       key={stat.label}
// // // // // // //                       initial={{ opacity: 0, y: 10 }}
// // // // // // //                       animate={{ opacity: 1, y: 0 }}
// // // // // // //                       transition={{ delay: index * 0.07, duration: 0.3 }}
// // // // // // //                       className="rounded-xl border border-white/[0.06] bg-[#11141c] p-5 transition hover:border-white/[0.10]"
// // // // // // //                     >
// // // // // // //                       <div className="flex items-center justify-between">
// // // // // // //                         <p className="text-sm text-slate-400">{stat.label}</p>
// // // // // // //                         <div
// // // // // // //                           className={`rounded-lg p-2 ${stat.iconBg} ${stat.iconColor}`}
// // // // // // //                         >
// // // // // // //                           <Icon size={18} />
// // // // // // //                         </div>
// // // // // // //                       </div>

// // // // // // //                       <div className="mt-4 flex items-end justify-between">
// // // // // // //                         <p className="text-3xl font-semibold tracking-tight">
// // // // // // //                           {stat.value}
// // // // // // //                         </p>
// // // // // // //                         <span
// // // // // // //                           className={`mb-1 flex items-center gap-1 text-xs font-medium ${
// // // // // // //                             stat.positive
// // // // // // //                               ? 'text-emerald-400'
// // // // // // //                               : 'text-orange-400'
// // // // // // //                           }`}
// // // // // // //                         >
// // // // // // //                           {stat.positive ? (
// // // // // // //                             <ArrowUpRight size={14} />
// // // // // // //                           ) : (
// // // // // // //                             <ArrowDownRight size={14} />
// // // // // // //                           )}
// // // // // // //                           {stat.change}
// // // // // // //                         </span>
// // // // // // //                       </div>
// // // // // // //                       <p className="mt-2 text-xs text-slate-600">
// // // // // // //                         Compared to last month
// // // // // // //                       </p>
// // // // // // //                     </motion.div>
// // // // // // //                   )
// // // // // // //                 })}
// // // // // // //               </div>

// // // // // // //               {/* Highlights */}
// // // // // // //               <div className="mb-8 grid grid-cols-1 gap-4 xl:grid-cols-3">
// // // // // // //                 <div className="rounded-xl border border-white/[0.06] bg-[#11141c] p-5 xl:col-span-2">
// // // // // // //                   <div className="mb-5 flex items-center justify-between">
// // // // // // //                     <div>
// // // // // // //                       <h3 className="font-semibold">Issue Activity</h3>
// // // // // // //                       <p className="mt-1 text-xs text-slate-500">
// // // // // // //                         Overview of issue resolution
// // // // // // //                       </p>
// // // // // // //                     </div>
// // // // // // //                     <span className="rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs text-slate-400">
// // // // // // //                       Last 7 days
// // // // // // //                     </span>
// // // // // // //                   </div>

// // // // // // //                   <div className="flex h-40 items-end justify-between gap-3 border-b border-white/[0.06] px-2">
// // // // // // //                     {[38, 58, 45, 75, 52, 88, 66].map((height, index) => (
// // // // // // //                       <div
// // // // // // //                         key={index}
// // // // // // //                         className="flex h-full flex-1 items-end justify-center"
// // // // // // //                       >
// // // // // // //                         <div
// // // // // // //                           style={{ height: `${height}%` }}
// // // // // // //                           className="w-full max-w-12 rounded-t-md bg-gradient-to-t from-violet-700/60 to-violet-400/90 transition hover:from-violet-500 hover:to-violet-300"
// // // // // // //                         />
// // // // // // //                       </div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                   <div className="mt-3 flex justify-between text-xs text-slate-500">
// // // // // // //                     {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
// // // // // // //                       (day) => (
// // // // // // //                         <span key={day}>{day}</span>
// // // // // // //                       ),
// // // // // // //                     )}
// // // // // // //                   </div>
// // // // // // //                 </div>

// // // // // // //                 <div className="rounded-xl border border-red-500/10 bg-[#11141c] p-5">
// // // // // // //                   <div className="mb-5 flex items-center gap-2">
// // // // // // //                     <ShieldAlert size={18} className="text-red-400" />
// // // // // // //                     <h3 className="font-semibold">Critical Issues</h3>
// // // // // // //                   </div>

// // // // // // //                   <div className="flex items-center gap-3 rounded-lg border border-red-500/10 bg-red-500/[0.04] p-4">
// // // // // // //                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
// // // // // // //                       <AlertCircle size={20} className="text-red-400" />
// // // // // // //                     </div>
// // // // // // //                     <div>
// // // // // // //                       <p className="text-2xl font-semibold">12</p>
// // // // // // //                       <p className="text-xs text-slate-500">
// // // // // // //                         Require immediate attention
// // // // // // //                       </p>
// // // // // // //                     </div>
// // // // // // //                   </div>

// // // // // // //                   <button
// // // // // // //                     onClick={() => setActivePage('Issues')}
// // // // // // //                     className="mt-4 w-full rounded-lg border border-white/[0.08] px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/[0.04]"
// // // // // // //                   >
// // // // // // //                     Investigate Issues
// // // // // // //                   </button>
// // // // // // //                 </div>
// // // // // // //               </div>

// // // // // // //               {/* Recent issues */}
// // // // // // //               <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#11141c]">
// // // // // // //                 <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] p-5">
// // // // // // //                   <div>
// // // // // // //                     <h3 className="font-semibold">Recent Issues</h3>
// // // // // // //                     <p className="mt-1 text-xs text-slate-500">
// // // // // // //                       Latest reported bugs and investigations
// // // // // // //                     </p>
// // // // // // //                   </div>
// // // // // // //                   <button
// // // // // // //                     onClick={() => setActivePage('Issues')}
// // // // // // //                     className="text-sm font-medium text-violet-400 transition hover:text-violet-300"
// // // // // // //                   >
// // // // // // //                     View all →
// // // // // // //                   </button>
// // // // // // //                 </div>

// // // // // // //                 <div className="overflow-x-auto">
// // // // // // //                   <table className="w-full min-w-[700px] text-left">
// // // // // // //                     <thead>
// // // // // // //                       <tr className="border-b border-white/[0.04] text-xs text-slate-500">
// // // // // // //                         <th className="px-5 py-3 font-medium">Issue</th>
// // // // // // //                         <th className="px-5 py-3 font-medium">Project</th>
// // // // // // //                         <th className="px-5 py-3 font-medium">Severity</th>
// // // // // // //                         <th className="px-5 py-3 font-medium">Status</th>
// // // // // // //                         <th className="px-5 py-3 font-medium">Reported</th>
// // // // // // //                       </tr>
// // // // // // //                     </thead>
// // // // // // //                     <tbody>
// // // // // // //                       {issues.map((issue) => (
// // // // // // //                         <tr
// // // // // // //                           key={issue.id}
// // // // // // //                           className="border-b border-white/[0.04] transition hover:bg-white/[0.02]"
// // // // // // //                         >
// // // // // // //                           <td className="px-5 py-4">
// // // // // // //                             <div className="flex items-center gap-3">
// // // // // // //                               <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04]">
// // // // // // //                                 <Bug size={15} className="text-slate-400" />
// // // // // // //                               </div>
// // // // // // //                               <div>
// // // // // // //                                 <p className="text-sm font-medium text-slate-200">
// // // // // // //                                   {issue.title}
// // // // // // //                                 </p>
// // // // // // //                                 <p className="mt-1 text-xs text-slate-500">
// // // // // // //                                   {issue.id}
// // // // // // //                                 </p>
// // // // // // //                               </div>
// // // // // // //                             </div>
// // // // // // //                           </td>
// // // // // // //                           <td className="px-5 py-4 text-sm text-slate-400">
// // // // // // //                             {issue.project}
// // // // // // //                           </td>
// // // // // // //                           <td className="px-5 py-4">
// // // // // // //                             <SeverityBadge severity={issue.severity} />
// // // // // // //                           </td>
// // // // // // //                           <td className="px-5 py-4">
// // // // // // //                             <StatusBadge status={issue.status} />
// // // // // // //                           </td>
// // // // // // //                           <td className="px-5 py-4 text-xs text-slate-500">
// // // // // // //                             {issue.date}
// // // // // // //                           </td>
// // // // // // //                         </tr>
// // // // // // //                       ))}
// // // // // // //                     </tbody>
// // // // // // //                   </table>
// // // // // // //                 </div>
// // // // // // //               </div>

// // // // // // //               <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
// // // // // // //                 <span>DevTrace · Smart Bug & Issue Investigation Workspace</span>
// // // // // // //                 <span className="flex items-center gap-2">
// // // // // // //                   <Users size={13} />
// // // // // // //                   Workspace overview
// // // // // // //                 </span>
// // // // // // //               </footer>
// // // // // // //             </motion.div>
// // // // // // //           </div>
// // // // // // //         </main>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   )
// // // // // // // }

// // // // // // // export default App

// // // // // // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// // // // // // import { AuthProvider } from "./context/AuthContext";
// // // // // // import ProtectedRoute from "./components/ProtectedRoute";

// // // // // // import Login from "./pages/Login";
// // // // // // import Register from "./pages/Register";
// // // // // // import Dashboard from "./pages/Dashboard";

// // // // // // function App() {
// // // // // //   return (
// // // // // //     <BrowserRouter>
// // // // // //       <AuthProvider>
// // // // // //         <Routes>
// // // // // //           {/* Public routes */}
// // // // // //           <Route path="/login" element={<Login />} />
// // // // // //           <Route path="/register" element={<Register />} />

// // // // // //           {/* Protected routes */}
// // // // // //           <Route element={<ProtectedRoute />}>
// // // // // //             <Route path="/dashboard" element={<Dashboard />} />
// // // // // //           </Route>

// // // // // //           {/* Default route */}
// // // // // //           <Route path="/" element={<Navigate to="/dashboard" replace />} />

// // // // // //           {/* Unknown routes */}
// // // // // //           <Route path="*" element={<Navigate to="/dashboard" replace />} />
// // // // // //         </Routes>
// // // // // //       </AuthProvider>
// // // // // //     </BrowserRouter>
// // // // // //   );
// // // // // // }

// // // // // // export default App;


// // // // // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// // // // // import { AuthProvider } from "./context/AuthContext";
// // // // // import ProtectedRoute from "./components/ProtectedRoute";

// // // // // import Login from "./pages/Login";
// // // // // import Register from "./pages/Register";
// // // // // import Dashboard from "./pages/Dashboard";
// // // // // import Issues from "./pages/Issues";

// // // // // function App() {
// // // // //   return (
// // // // //     <BrowserRouter>
// // // // //       <AuthProvider>
// // // // //         <Routes>
// // // // //           {/* Public routes */}
// // // // //           <Route path="/login" element={<Login />} />
// // // // //           <Route path="/register" element={<Register />} />

// // // // //           {/* Protected routes */}
// // // // //           <Route element={<ProtectedRoute />}>
// // // // //             <Route path="/dashboard" element={<Dashboard />} />
// // // // //             <Route path="/issues" element={<Issues />} />
// // // // //           </Route>

// // // // //           {/* Default route */}
// // // // //           <Route path="/" element={<Navigate to="/dashboard" replace />} />

// // // // //           {/* Unknown routes */}
// // // // //           <Route path="*" element={<Navigate to="/dashboard" replace />} />
// // // // //         </Routes>
// // // // //       </AuthProvider>
// // // // //     </BrowserRouter>
// // // // //   );
// // // // // }

// // // // // export default App;

// // // // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// // // // import { AuthProvider } from "./context/AuthContext";
// // // // import ProtectedRoute from "./components/ProtectedRoute";

// // // // import Login from "./pages/Login";
// // // // import Register from "./pages/Register";
// // // // import Dashboard from "./pages/Dashboard";
// // // // import Issues from "./pages/Issues";
// // // // import Activity from "./pages/Activity";

// // // // function App() {
// // // //   return (
// // // //     <BrowserRouter>
// // // //       <AuthProvider>
// // // //         <Routes>
// // // //           {/* Public routes */}
// // // //           <Route path="/login" element={<Login />} />
// // // //           <Route path="/register" element={<Register />} />

// // // //           {/* Protected routes */}
// // // //           <Route element={<ProtectedRoute />}>
// // // //             <Route path="/dashboard" element={<Dashboard />} />
// // // //             <Route path="/issues" element={<Issues />} />
// // // //             <Route path="/activity" element={<Activity />} />
// // // //           </Route>

// // // //           {/* Default route */}
// // // //           <Route path="/" element={<Navigate to="/dashboard" replace />} />

// // // //           {/* Unknown routes */}
// // // //           <Route path="*" element={<Navigate to="/dashboard" replace />} />
// // // //         </Routes>
// // // //       </AuthProvider>
// // // //     </BrowserRouter>
// // // //   );
// // // // }

// // // // export default App;

// // // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// // // import { AuthProvider } from "./context/AuthContext";
// // // import ProtectedRoute from "./components/ProtectedRoute";

// // // import Login from "./pages/Login";
// // // import Register from "./pages/Register";
// // // import Dashboard from "./pages/Dashboard";
// // // import Settings from "./pages/Settings";

// // // function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <AuthProvider>
// // //         <Routes>
// // //           {/* Public routes */}
// // //           <Route path="/login" element={<Login />} />
// // //           <Route path="/register" element={<Register />} />

// // //           {/* Protected routes */}
// // //           <Route element={<ProtectedRoute />}>
// // //             <Route path="/dashboard" element={<Dashboard />} />
// // //             <Route path="/settings" element={<Settings />} />
// // //           </Route>

// // //           {/* Default route */}
// // //           <Route path="/" element={<Navigate to="/dashboard" replace />} />

// // //           {/* Unknown routes */}
// // //           <Route path="*" element={<Navigate to="/dashboard" replace />} />
// // //         </Routes>
// // //       </AuthProvider>
// // //     </BrowserRouter>
// // //   );
// // // }

// // // export default App;

// // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// // import { AuthProvider } from "./context/AuthContext";
// // import ProtectedRoute from "./components/ProtectedRoute";

// // import Login from "./pages/Login";
// // import Register from "./pages/Register";
// // import Dashboard from "./pages/Dashboard";
// // import Issues from "./pages/Issues";
// // import Activity from "./pages/Activity";
// // import Settings from "./pages/Settings";

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <AuthProvider>
// //         <Routes>
// //           {/* Public routes */}
// //           <Route path="/login" element={<Login />} />
// //           <Route path="/register" element={<Register />} />

// //           {/* Protected routes */}
// //           <Route element={<ProtectedRoute />}>
// //             <Route path="/dashboard" element={<Dashboard />} />
// //             <Route path="/issues" element={<Issues />} />
// //             <Route path="/activity" element={<Activity />} />
// //             <Route path="/settings" element={<Settings />} />
// //           </Route>

// //           {/* Default route */}
// //           <Route path="/" element={<Navigate to="/dashboard" replace />} />

// //           {/* Unknown routes */}
// //           <Route path="*" element={<Navigate to="/dashboard" replace />} />
// //         </Routes>
// //       </AuthProvider>
// //     </BrowserRouter>
// //   );
// // }

// // export default App;

// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import { AuthProvider } from "./context/AuthContext";
// import ProtectedRoute from "./components/ProtectedRoute";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Issues from "./pages/Issues";
// import Board from "./pages/Board";
// import Activity from "./pages/Activity";
// import Settings from "./pages/Settings";

// function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <Routes>
//           {/* Public routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* Protected routes */}
//           <Route element={<ProtectedRoute />}>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/issues" element={<Issues />} />
//             <Route path="/board" element={<Board />} />
//             <Route path="/activity" element={<Activity />} />
//             <Route path="/settings" element={<Settings />} />
//           </Route>

//           {/* Default route */}
//           <Route
//             path="/"
//             element={<Navigate to="/dashboard" replace />}
//           />

//           {/* Unknown routes */}
//           <Route
//             path="*"
//             element={<Navigate to="/dashboard" replace />}
//           />
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";
import Board from "./pages/Board";
import Insights from "./pages/Insights";
import Activity from "./pages/Activity";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/issues" element={<Issues />} />
            <Route path="/board" element={<Board />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Default route */}
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          {/* Unknown routes */}
          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
