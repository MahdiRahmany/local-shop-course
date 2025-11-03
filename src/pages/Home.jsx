import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="text-center px-16 py-12">
      <h1>پروژه آموزشی دوره</h1>
      <Link
        to={"/shop"}
        className="inline-block mt-4 bg-home text-white px-2.5 py-4 rounded-2xl no-underline"
      >
        مشاهده دوره ها
      </Link>
    </section>
  );
}
