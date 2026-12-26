import { Bell, Search, Sparkles } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex flex-col justify-between gap-4 border-b border-white/10 bg-[#09090f] px-5 py-5 sm:flex-row sm:items-center sm:px-8">

      <div>
        <p className="text-sm text-gray-500">Welcome back 👋</p>
        <h2 className="mt-1 text-xl font-bold text-white">
          Your Interview Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-3">

        <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-[#151520] px-3 py-2 md:flex">
          <Search size={17} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-40 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />
        </div>

        <button className="relative rounded-xl border border-white/10 bg-[#151520] p-3 text-gray-400 hover:text-white">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-500" />
        </button>

        <button className="flex items-center gap-2 rounded-xl bg-violet-600/10 px-3 py-2 text-sm font-medium text-violet-300 hover:bg-violet-600/20">
          <Sparkles size={17} />
          AI Assistant
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-blue-500 font-bold text-white">
          U
        </div>

      </div>
    </header>
  );
}