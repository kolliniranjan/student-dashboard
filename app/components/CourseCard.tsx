import AnimatedCard from "./AnimatedCard";

type Course = {
  id: string;
  title: string;
  progress: number;
};

export default function CourseCard({
  course,
}: {
  course: Course;
}) {
  return (
    <AnimatedCard>
      <article className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
        <h3 className="font-semibold text-lg">
          {course.title}
        </h3>

        <div className="mt-4 h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-cyan-500 rounded-full"
            style={{ width: `${course.progress}%` }}
          />
        </div>

        <p className="mt-2 text-sm text-zinc-400">
          {course.progress}% Complete
        </p>
      </article>
    </AnimatedCard>
  );
}