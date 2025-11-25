"use client";

import Swal from "sweetalert2";

const NewsLtetter = () => {

    const newsLetter=(e)=>{
        e.preventDefault()
        const email=e.target.email.value
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `Thank you for subscribing! 🎉\n\nEmail: ${email}`,
          showConfirmButton: false,
          timer: 1500,
        });
        e.target.reset()
    }
  return (
    <div>
      <section className="bg-base-200 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>

          <p className="text-base text-gray-600 mb-8">
            Get the latest blogs, tips, and updates delivered directly to your
            inbox.
          </p>

          <form
            onSubmit={newsLetter }
            className="flex flex-col sm:flex-row items-center gap-3 justify-center"
          >
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="input input-bordered w-full sm:w-72 rounded-full"
              required
            />

            <button type="submit" className="btn btn-primary rounded-full px-8">
              Subscribe
            </button>
          </form>

          <p className="text-xs text-gray-500 mt-4">
            We respect your privacy. No spam ever!
          </p>
        </div>
      </section>
    </div>
  );
};

export default NewsLtetter;
