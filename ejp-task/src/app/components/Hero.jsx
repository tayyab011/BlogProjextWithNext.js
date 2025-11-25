import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div>
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage:
            "url(https://cdn1.vectorstock.com/i/1000x1000/58/95/blogging-letter-banner-flat-vector-23865895.jpg)",
        }}
      >
        <div className="hero-overlay bg-opacity-60"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-2xl">
            <h1 className="mb-5 text-5xl sm:text-6xl font-bold">
              Discover, Learn & Grow
            </h1>
            <p className="mb-5 text-lg sm:text-xl">
              Explore insightful articles, tutorials, and stories from experts
              around the world. Stay updated and enhance your skills with our
              carefully curated blogs.
            </p>
            <button className="btn btn-primary btn-lg">
              <Link href="/page/blogs">Explore Blogs</Link>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
