import { supabase } from "@/lib/supabase";
import Sidebar from "./components/Sidebar";
import { Code } from "lucide-react";

export default async function Home() {
  const { data: courses } = await supabase
    .from("courses")
    .select("*");

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">
      <Sidebar />

      <main className="flex-1 p-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-5xl font-bold">
              Welcome Back 👋
            </h1>

            <p className="text-zinc-400 mt-2">
              12 Day Learning Streak
            </p>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses?.map((course) => (
              <div
                key={course.id}
                className="bg-zinc-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Code className="w-6 h-6 text-cyan-400 mb-4" />

                <h2 className="text-xl font-bold">
                  {course.title}
                </h2>

                <p className="text-zinc-400 mt-2">
                  {course.progress}% complete
                </p>

                <div className="w-full bg-zinc-700 rounded-full h-2 mt-4">
                  <div
                    className="bg-cyan-400 h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}