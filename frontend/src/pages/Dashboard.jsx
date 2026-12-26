import {
  Target,
  Clock,
  Trophy,
  TrendingUp,
  ArrowRight,
  BrainCircuit,
  Code2,
  FileText,
  Mic,
  Sparkles,
  CheckCircle2
} from "lucide-react";

const stats = [
  {
    title: "Preparation Score",
    value: "78%",
    change: "+12% this week",
    icon: Target,
    color: "text-violet-400",
    bg: "bg-violet-500/10"
  },
  {
    title: "Practice Hours",
    value: "24.5",
    change: "+4.5 hours",
    icon: Clock,
    color: "text-blue-400",
    bg: "bg-blue-500/10"
  },
  {
    title: "Interviews Completed",
    value: "12",
    change: "Keep going!",
    icon: Trophy,
    color: "text-amber-400",
    bg: "bg-amber-500/10"
  },
  {
    title: "Skills Improved",
    value: "08",
    change: "+3 this month",
    icon: TrendingUp,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10"
  }
];

const tools = [
  {
    title: "Resume Analyzer",
    description: "Check your resume and get AI-powered improvement suggestions.",
    icon: FileText,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    path: "/resume-analyzer"
  },
  {
    title: "Mock Interview",
    description: "Practice real interview questions with an AI interviewer.",
    icon: Mic,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    path: "/mock-interview"
  },
  {
    title: "Coding Practice",
    description: "Improve your programming and problem-solving skills.",
    icon: Code2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    path: "/coding-practice"
  },
  {
    title: "Company Preparation",
    description: "Prepare for company-specific hiring rounds and interviews.",
    icon: BrainCircuit,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    path: "/company-preparation"
  }
];

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-linear-to-r from-violet-950 via-[#19152d] to-[#111827] p-6 sm:p-8">

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
            <Sparkles size={14} />
            AI-powered career preparation
          </div>

          <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
            Prepare smarter.
            <span className="block text-violet-400">
              Interview with confidence.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-gray-400">
            Your personal AI interview preparation platform.
            Practice technical skills, improve your resume and get
            ready for your dream company.
          </p>

          <button className="mt-6 flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
            Start Preparing
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute -bottom-24 right-32 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />

      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-white">Your Progress</h2>
          <p className="mt-1 text-sm text-gray-500">
            Track your interview preparation journey.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-white/10 bg-[#12121c] p-5 transition hover:border-violet-500/30"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-400">{stat.title}</p>
                  <div className={`rounded-xl p-2 ${stat.bg} ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-5 text-3xl font-bold text-white">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-emerald-400">
                  {stat.change}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main content */}
      <section className="grid gap-6 xl:grid-cols-3">

        {/* Preparation overview */}
        <div className="rounded-2xl border border-white/10 bg-[#12121c] p-6 xl:col-span-2">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-white">Weekly Preparation</h2>
              <p className="mt-1 text-xs text-gray-500">
                Your learning activity this week
              </p>
            </div>

            <span className="rounded-lg bg-violet-500/10 px-3 py-2 text-xs text-violet-300">
              This week
            </span>
          </div>

          <div className="mt-7">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-gray-400">Overall preparation</span>
              <span className="font-semibold text-white">78%</span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-[78%] rounded-full bg-linear-to-r from-violet-600 to-blue-500" />
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-bold text-white">08</p>
              <p className="mt-1 text-xs text-gray-500">Topics completed</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">15</p>
              <p className="mt-1 text-xs text-gray-500">Topics remaining</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">05</p>
              <p className="mt-1 text-xs text-gray-500">Days active</p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            <h3 className="mb-4 text-sm font-semibold text-white">
              Today's learning goals
            </h3>

            {[
              "Revise JavaScript fundamentals",
              "Practice SQL queries",
              "Prepare common HR questions"
            ].map((goal) => (
              <div key={goal} className="mb-3 flex items-center gap-3 text-sm text-gray-400">
                <CheckCircle2 size={17} className="text-emerald-400" />
                {goal}
              </div>
            ))}
          </div>
        </div>

        {/* AI recommendation */}
        <div className="rounded-2xl border border-white/10 bg-[#12121c] p-6">
          <div className="flex items-center gap-2">
            <Sparkles size={19} className="text-violet-400" />
            <h2 className="font-bold text-white">AI Recommendations</h2>
          </div>

          <p className="mt-2 text-xs leading-5 text-gray-500">
            Focus areas to improve your interview readiness.
          </p>

          <div className="mt-6 space-y-5">
            {[
              { name: "Data Structures", level: "Needs improvement", width: "45%" },
              { name: "SQL & Database", level: "Good progress", width: "75%" },
              { name: "Communication", level: "Strong", width: "88%" }
            ].map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between gap-2 text-xs">
                  <span className="text-gray-300">{item.name}</span>
                  <span className="text-gray-500">{item.level}</span>
                </div>

                <div className="h-2 rounded-full bg-white/5">
                  <div
                    className="h-2 rounded-full bg-violet-500"
                    style={{ width: item.width }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 py-3 text-sm font-medium text-violet-300 transition hover:bg-violet-500/10">
            View Learning Plan
            <ArrowRight size={16} />
          </button>
        </div>

      </section>

      {/* Interview tools */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-white">Your Preparation Tools</h2>
          <p className="mt-1 text-sm text-gray-500">
            Everything you need to prepare for your next interview.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <a
                key={tool.title}
                href={tool.path}
                className="group rounded-2xl border border-white/10 bg-[#12121c] p-5 transition hover:-translate-y-1 hover:border-violet-500/40"
              >
                <div className="flex items-start justify-between">
                  <div className={`rounded-xl p-3 ${tool.bg} ${tool.color}`}>
                    <Icon size={23} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-gray-600 transition group-hover:translate-x-1 group-hover:text-violet-400"
                  />
                </div>

                <h3 className="mt-5 font-semibold text-white">
                  {tool.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {tool.description}
                </p>
              </a>
            );
          })}
        </div>
      </section>

    </div>
  );
}
