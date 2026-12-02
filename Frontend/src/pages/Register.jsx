import {
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  apiRequest,
} from "../api";

const Register = () => {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {

      const data =
        await apiRequest(
          "/api/auth/register",
          {
            method: "POST",

            body: JSON.stringify(
              formData
            ),
          }
        );

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          data.user
        )
      );

      navigate("/dashboard");

    } catch (error) {

      setMessage(
        error.message
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div
      className="
        min-h-screen
        bg-slate-50
        flex
        items-center
        justify-center
        px-4
        py-10
      "
    >

      <div
        className="
          w-full
          max-w-md
          bg-white
          border
          border-slate-200
          rounded-2xl
          shadow-xl
          shadow-slate-200/50
          p-8
          sm:p-10
        "
      >

        {/* Logo */}

        <div
          className="
            text-3xl
            font-bold
            text-indigo-600
          "
        >
          EduCore
        </div>


        <p
          className="
            text-sm
            text-slate-500
            mt-1
            mb-8
          "
        >
          Learn. Grow. Achieve.
        </p>


        <h1
          className="
            text-3xl
            font-bold
            text-slate-900
          "
        >
          Create account
        </h1>


        <p
          className="
            text-slate-500
            mt-2
            mb-7
          "
        >
          Join EduCore and start
          your learning journey.
        </p>


        {/* Error */}

        {message && (

          <div
            className="
              mb-5
              rounded-lg
              border
              border-red-200
              bg-red-50
              px-4
              py-3
              text-sm
              text-red-600
            "
          >
            {message}
          </div>

        )}


        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Name */}

          <div>

            <label
              className="
                block
                text-sm
                font-semibold
                text-slate-700
                mb-2
              "
            >
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="
                w-full
                rounded-lg
                border
                border-slate-300
                px-4
                py-3
                outline-none
                transition
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-100
              "
            />

          </div>


          {/* Email */}

          <div>

            <label
              className="
                block
                text-sm
                font-semibold
                text-slate-700
                mb-2
              "
            >
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="
                w-full
                rounded-lg
                border
                border-slate-300
                px-4
                py-3
                outline-none
                transition
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-100
              "
            />

          </div>


          {/* Password */}

          <div>

            <label
              className="
                block
                text-sm
                font-semibold
                text-slate-700
                mb-2
              "
            >
              Password
            </label>

            <input
              type="password"
              name="password"
              value={
                formData.password
              }
              onChange={
                handleChange
              }
              placeholder="Minimum 6 characters"
              minLength="6"
              required
              className="
                w-full
                rounded-lg
                border
                border-slate-300
                px-4
                py-3
                outline-none
                transition
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-100
              "
            />

          </div>


          {/* Button */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              rounded-lg
              bg-indigo-600
              py-3
              font-semibold
              text-white
              transition
              hover:bg-indigo-700
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >

            {
              loading
                ? "Creating account..."
                : "Create Account"
            }

          </button>

        </form>


        <p
          className="
            mt-7
            text-center
            text-sm
            text-slate-500
          "
        >

          Already have an account?{" "}

          <Link
            to="/login"
            className="
              font-semibold
              text-indigo-600
              hover:text-indigo-700
            "
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
};

export default Register;