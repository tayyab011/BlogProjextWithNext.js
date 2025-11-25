"use client"
import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../useHooks/useAxiosSecure';
import Link from 'next/link';

const LatestBlog = () => {
     const useaxiossecure = useAxiosSecure();
     const [blogs, setBlog] = useState([]);
     useEffect(() => {
       useaxiossecure.get(`/allblogsSorted`).then((res) => {
         setBlog(res.data);
         console.log(res.data);
       });
     }, [useaxiossecure]);
    return (
      <div className="w-full max-w-7xl mx-auto py-10">
        <h1 className="text-3xl font-bold mb-8 text-center">All Blogs</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => {
            // category -> color mapping (customize as you want)
            const categoryColors = {
              travel: "bg-teal-600 text-white",
              business: "bg-indigo-600 text-white",
              marketing: "bg-rose-600 text-white",
              tech: "bg-sky-600 text-white",
              health: "bg-emerald-600 text-white",
              finance: "bg-yellow-600 text-black",
              tutorials: "bg-cyan-600 text-black",
            };

            const badgeClass =
              categoryColors[blog.category?.toLowerCase()] ||
              "bg-gray-800 text-white";

            return (
              <div
                key={blog._id}
                className="card w-full bg-base-200 shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                {/* Image wrapper is relative so badge can be absolutely positioned */}
                <div className="relative">
                  {blog.blogPhoto && (
                    <img
                      src={blog.blogPhoto}
                      alt={blog.title}
                      className="w-full h-48 sm:h-56 md:h-64 object-cover"
                    />
                  )}

                  <span
                    className={`absolute top-3 left-3 inline-flex items-center ${badgeClass} px-3 py-1 rounded-full text-xs sm:text-sm font-medium shadow-md`}
                    aria-label={`Category: ${blog.category}`}
                  >
                    {blog.category}
                  </span>
                </div>

                <div className="card-body">
                  <h2 className="card-title">{blog.title}</h2>
                  <p className="text-sm text-gray-700">{blog.shortDesc}</p>
                  <div className="card-actions justify-end mt-4">
                    <Link
                      href={`/page/blogs/${blog._id}`}
                      className="btn btn-primary btn-sm"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
};

export default LatestBlog;