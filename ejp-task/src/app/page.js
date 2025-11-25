import Image from "next/image";
import Hero from "./components/Hero";
import NewsLtetter from "./components/NewsLtetter";
import Testimonials from "./components/Reviewa";
import LatestBlog from "./components/LatestBlog";

export default function Home() {
  return (
    <div className="w-11/12 mx-auto">
      <main className="">
        <Hero/>
        <LatestBlog/>
        <Testimonials/>
        <NewsLtetter/>
      </main>
    </div>
  );
}
