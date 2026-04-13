import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-black border-b border-gray-800">
      <div className="mx-auto max-w-7xl p-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-purple-400 font-mono tracking-tight">
          ThinkBoard
        </h1>

        <Link
          to="/create"
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          <span>New Note</span>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;





