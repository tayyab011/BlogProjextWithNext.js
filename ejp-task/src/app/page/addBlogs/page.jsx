"use client";

import ProtectedRoute from "@/app/components/ProtectedRoute";
import { useMyContext } from "@/app/context/MyContext";
import useAxiosSecure from "@/app/useHooks/useAxiosSecure";
import axios from "axios";
import React from "react";
import Swal from "sweetalert2";

const AddBlogPage = () => {
  const {user}=useMyContext()
  const useaxiosSecure=useAxiosSecure()
  const handleAddBlog = async (e) => {
    e.preventDefault();

    const title = e.target.title.value;
    const shortDesc = e.target.shortDesc.value;
    const fullDesc = e.target.fullDesc.value;
    const category = e.target.category.value;
    const photo = e.target.photo.files[0];
    console.log(photo)

     const formData = new FormData();
     formData.append("image", photo);
     axios.post(
       "https://api.imgbb.com/1/upload?key=9b2c1767772c055fb77f5c2ffb1ba293",
       formData
     ).then(async res=>{
      console.log("after img",res)
     const blogPhoto =res.data.data.url
     const data = {
  title: title,
  shortDesc: shortDesc,
  fullDesc: fullDesc,
  category: category,
  email: user?.email,
  blogPhoto: blogPhoto,
};
   
 await useaxiosSecure.post("/blogs",data).then(res=>{
 Swal.fire({
   position: "top-end",
   icon: "success",
   title: "Your Blog Added successfully",
   showConfirmButton: false,
   timer: 1500,
 });
  console.log("after submit blog",res)
 })
     })

    /* console.log({
      title,
      shortDesc,
      fullDesc,
      category,
      // image,
    }); */
    e.target.reset()
  };

  return (
    <ProtectedRoute>
      <div className="md:w-7/12 lg:w-7/12 w-11/12 mx-auto my-10">
        <h1 className="text-3xl font-bold mb-6">Add New Blog</h1>

        <form
          onSubmit={handleAddBlog}
          className="space-y-4 bg-base-200 p-6 rounded-xl border"
        >
          {/* Title */}
          <div>
            <label className="label">Title</label>
            <input
              type="text"
              name="title"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="label">Short Description</label>
            <input
              type="text"
              name="shortDesc"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="label">Full Description</label>
            <textarea
              name="fullDesc"
              rows="4"
              className="textarea textarea-bordered w-full"
              required
            />
          </div>

          {/* Category */}
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="label">Category</label>
              <select name="category" className="select select-bordered w-full">
                <option value="technology">Technology</option>
                <option value="travel">Travel</option>
                <option value="business">Business</option>
                <option value="tutorials">Tutorials</option>
                <option value="lifestyle">Lifestyle</option>
                <option value="health">Health</option>
              </select>
            </div>
          </div>

          {/* IMAGE UPLOAD OPTIONAL */}

          <div>
            <label className="label">Image</label>
            <input
              type="file"
              name="photo"
              className="input input-bordered w-full cursor-pointer"
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-neutral w-full mt-4">
            Submit
          </button>
        </form>
      </div>
    </ProtectedRoute>
  );
};

export default AddBlogPage;
