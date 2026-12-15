import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

import {
  HeartPulse,
  Sparkles,
  Apple,
  Brain,
  Target,
  ListChecks,
  Bookmark,
  MessageCircle,
  ArrowRight
} from "lucide-react";

const assistants = [
  {
    name: "Health",
    description: "Workouts, recovery and everyday health.",
    path: "/health",
    icon: HeartPulse,
    color: "bg-green-100 text-green-700"
  },
  {
    name: "Skin",
    description: "Skincare routines and UV guidance.",
    path: "/skin",
    icon: Sparkles,
    color: "bg-pink-100 text-pink-700"
  },
  {
    name: "Nutrition",
    description: "Meal ideas and healthy food choices.",
    path: "/nutrition",
    icon: Apple,
    color: "bg-orange-100 text-orange-700"
  },
  {
    name: "Mind",
    description: "Stress, focus, sleep and relaxation.",
    path: "/mind",
    icon: Brain,
    color: "bg-purple-100 text-purple-700"
  }
];

function Home() {
  const { user } = useAuth();

  const tasks = useSelector(state => state.tasks);
  const saved = useSelector(state => state.saved);
  const chat = useSelector(state => state.chat);

  const completed = tasks.filter(
    task => task.status === "done"
  ).length;

  const pending = tasks.filter(
    task => task.status === null
  ).length;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const questions = Object.values(chat)
    .flat()
    .filter(message => message.role === "user").length;

  const stats = [
    {
      title: "Routine Progress",
      value: user ? `${progress}%` : "0%",
      icon: Target
    },
    {
      title: "Pending Tasks",
      value: user ? pending : 0,
      icon: ListChecks
    },
    {
      title: "Saved Tips",
      value: user ? saved.length : 0,
      icon: Bookmark
    },
    {
      title: "Questions Asked",
      value: user ? questions : 0,
      icon: MessageCircle
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">

      {/* Welcome Section */}

      <section className="bg-green-800 text-white
                          rounded-xl p-6 md:p-8 mb-8">

        <p className="m-0 text-sm text-green-200">
          YOUR WELLNESS SPACE
        </p>

        <h1 className="text-3xl font-bold my-3">
          {user
            ? `Welcome back, ${user.name.split(" ")[0]}!`
            : "Welcome to Trifecta!"}
        </h1>

        <p className="text-green-100 mb-5">
          Take care of your health, skin, nutrition and mind,
          all in one place.
        </p>

        <Link
          to={user ? "/daily" : "/signup"}
          className="inline-flex items-center gap-2
                     bg-white text-green-800 px-4 py-3
                     rounded-lg font-semibold text-sm no-underline"
        >
          {user ? "Plan your routine" : "Get started"}
          <ArrowRight size={17} />
        </Link>

      </section>


      <h2 className="text-xl font-semibold mb-4">
        Your Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2
                      xl:grid-cols-4 gap-4 mb-8">

        {stats.map(stat => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-5 rounded-xl
                         border border-solid border-gray-200"
            >

              <div className="flex justify-between items-center">

                <span className="text-sm text-gray-500">
                  {stat.title}
                </span>

                <Icon size={21} className="text-green-700" />

              </div>

              <h2 className="text-3xl font-bold mt-4 mb-0">
                {stat.value}
              </h2>

            </div>
          );
        })}

      </div>


      <h2 className="text-xl font-semibold mb-1">
        Wellness Assistants
      </h2>

      <p className="text-sm text-gray-500 mt-0 mb-5">
        Choose an area to focus on today.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2
                      xl:grid-cols-4 gap-4 mb-8">

        {assistants.map(assistant => {
          const Icon = assistant.icon;

          return (
            <Link
              key={assistant.name}
              to={assistant.path}
              className="bg-white p-5 rounded-xl
                         border border-solid border-gray-200
                         no-underline text-gray-800
                         flex flex-col hover:border-green-600"
            >

              <div className={`w-12 h-12 rounded-lg
                               flex items-center justify-center
                               ${assistant.color}`}>
                <Icon size={25} />
              </div>

              <h3 className="text-lg font-semibold mt-4 mb-2">
                {assistant.name}
              </h3>

              <p className="text-sm text-gray-500 mt-0 mb-5 flex-1">
                {assistant.description}
              </p>

              <div className="flex items-center gap-2
                              text-sm text-green-700 font-semibold">
                Open Assistant
                <ArrowRight size={16} />
              </div>

            </Link>
          );
        })}

      </div>


      <h2 className="text-xl font-semibold mb-4">
        Daily Routine
      </h2>

      <section className="bg-white rounded-xl p-6
                          border border-solid border-gray-200">

        <div className="flex items-center gap-2">
          <ListChecks size={23} className="text-green-700" />

          <h3 className="m-0 text-lg font-semibold">
            Daily Checklist
          </h3>
        </div>

        <p className="text-sm text-gray-500">
          {user
            ? `${completed} of ${tasks.length} tasks completed`
            : "Sign in to track your daily routine."}
        </p>

        <div
          className="w-full bg-gray-200 h-2 rounded-full overflow-hidden"
          role="progressbar"
          aria-label="Daily routine progress"
          aria-valuenow={user ? progress : 0}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="bg-green-700 h-full rounded-full"
            style={{ width: `${user ? progress : 0}%` }}
          />
        </div>

        <Link
          to="/daily"
          className="inline-flex items-center gap-2 mt-5
                     text-green-700 no-underline
                     text-sm font-semibold"
        >
          View Checklist
          <ArrowRight size={17} />
        </Link>

      </section>

    </div>
  );
}

export default Home;