import AnimatedCard from "./AnimatedCard";

export default function HeroTile() {
  return (
    <AnimatedCard>
      <section className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 hover:border-purple-500 transition-colors">
        <h1 className="text-3xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="mt-2 text-zinc-400">
          12 Day Learning Streak
        </p>
      </section>
    </AnimatedCard>
  );
}