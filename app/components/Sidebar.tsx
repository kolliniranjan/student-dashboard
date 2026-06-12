import { LayoutDashboard, BookOpen, BarChart3, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-zinc-900 border-r border-zinc-800 p-6">
      <h1 className="text-2xl font-bold text-cyan-400">
        Student Dashboard
      </h1>

      <nav className="mt-10 space-y-3">
        <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-zinc-800">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-zinc-800">
          <BookOpen size={20} />
          Courses
        </button>

        <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-zinc-800">
          <BarChart3 size={20} />
          Analytics
        </button>

        <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-zinc-800">
          <Settings size={20} />
          Settings
        </button>
      </nav>
    </aside>
  );
}