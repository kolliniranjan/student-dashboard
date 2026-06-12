import AnimatedCard from "./AnimatedCard";

export default function ActivityTile() {
  return (
    <AnimatedCard>
      <section className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 hover:border-green-500 transition-colors">
        Activity Chart
      </section>
    </AnimatedCard>
  );
}