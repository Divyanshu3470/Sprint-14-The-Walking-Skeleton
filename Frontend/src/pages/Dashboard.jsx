import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  apiRequest,
} from "../api";


const Dashboard = () => {

  const navigate =
    useNavigate();


  const [data, setData] =
    useState(null);


  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const getDashboard =
      async () => {

        try {

          const result =
            await apiRequest(
              "/api/tasks"
            );

          setData(result);

        } catch (error) {

          console.error(
            error
          );

          navigate(
            "/login",
            {
              replace: true,
            }
          );

        } finally {

          setLoading(false);

        }

      };


    getDashboard();

  }, [navigate]);


  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    navigate(
      "/login",
      {
        replace: true,
      }
    );

  };


  if (loading) {

    return (

      <div
        className="
          min-h-screen
          bg-slate-50
          flex
          items-center
          justify-center
        "
      >

        <div
          className="
            text-lg
            font-medium
            text-slate-600
          "
        >
          Loading EduCore...
        </div>

      </div>

    );

  }


  return (

    <div
      className="
        min-h-screen
        bg-slate-50
      "
    >

      {/* Navbar */}

      <nav
        className="
          bg-white
          border-b
          border-slate-200
        "
      >

        <div
          className="
            max-w-7xl
            mx-auto
            px-5
            sm:px-8
            h-18
            flex
            items-center
            justify-between
          "
        >

          <div
            className="
              text-2xl
              font-bold
              text-indigo-600
            "
          >
            EduCore
          </div>


          <div
            className="
              flex
              items-center
              gap-5
            "
          >

            <div
              className="
                hidden
                sm:block
              "
            >

              <p
                className="
                  text-sm
                  font-semibold
                  text-slate-800
                "
              >
                {data?.user?.name}
              </p>

              <p
                className="
                  text-xs
                  text-slate-500
                "
              >
                {data?.user?.email}
              </p>

            </div>


            <button
              onClick={logout}
              className="
                rounded-lg
                border
                border-slate-300
                bg-white
                px-4
                py-2
                text-sm
                font-semibold
                text-slate-700
                transition
                hover:bg-slate-100
              "
            >
              Logout
            </button>

          </div>

        </div>

      </nav>


      {/* Main */}

      <main
        className="
          max-w-7xl
          mx-auto
          px-5
          sm:px-8
          py-12
        "
      >

        {/* Welcome */}

        <section
          className="mb-10"
        >

          <p
            className="
              mb-2
              text-xs
              font-bold
              tracking-widest
              text-indigo-600
            "
          >
            STUDENT DASHBOARD
          </p>


          <h1
            className="
              text-3xl
              sm:text-4xl
              font-bold
              text-slate-900
            "
          >
            Welcome,{" "}
            {data?.user?.name} 👋
          </h1>


          <p
            className="
              mt-3
              text-slate-500
            "
          >
            Continue your learning
            journey with EduCore.
          </p>

        </section>


        {/* Stats */}

        <section
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-5
            mb-8
          "
        >

          <div
            className="
              bg-white
              border
              border-slate-200
              rounded-xl
              p-6
            "
          >

            <p
              className="
                text-sm
                text-slate-500
              "
            >
              Enrolled Courses
            </p>

            <h2
              className="
                mt-3
                text-3xl
                font-bold
                text-slate-900
              "
            >
              {
                data?.stats
                  ?.enrolledCourses ??
                0
              }
            </h2>

          </div>


          <div
            className="
              bg-white
              border
              border-slate-200
              rounded-xl
              p-6
            "
          >

            <p
              className="
                text-sm
                text-slate-500
              "
            >
              Completed Courses
            </p>

            <h2
              className="
                mt-3
                text-3xl
                font-bold
                text-slate-900
              "
            >
              {
                data?.stats
                  ?.completedCourses ??
                0
              }
            </h2>

          </div>


          <div
            className="
              bg-white
              border
              border-slate-200
              rounded-xl
              p-6
            "
          >

            <p
              className="
                text-sm
                text-slate-500
              "
            >
              Certificates
            </p>

            <h2
              className="
                mt-3
                text-3xl
                font-bold
                text-slate-900
              "
            >
              {
                data?.stats
                  ?.certificates ??
                0
              }
            </h2>

          </div>

        </section>


        {/* Course Area */}

        <section
          className="
            bg-white
            border
            border-slate-200
            rounded-2xl
            px-6
            py-16
            text-center
          "
        >

          <div
            className="
              mx-auto
              mb-5
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-indigo-50
              text-3xl
            "
          >
            📚
          </div>


          <h2
            className="
              text-xl
              font-bold
              text-slate-900
            "
          >
            No courses enrolled yet
          </h2>


          <p
            className="
              mx-auto
              mt-3
              max-w-md
              text-sm
              leading-6
              text-slate-500
            "
          >
            Your courses will appear
            here once the EduCore
            course enrollment module
            is implemented.
          </p>


          <button
            disabled
            className="
              mt-6
              rounded-lg
              bg-indigo-600
              px-5
              py-2.5
              text-sm
              font-semibold
              text-white
              opacity-60
              cursor-not-allowed
            "
          >
            Browse Courses
          </button>

        </section>

      </main>

    </div>
  );
};

export default Dashboard;