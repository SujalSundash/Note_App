import { NotebookIcon } from "lucide-react";
import { Link } from "react-router";

const NoteNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center max-w-md mx-auto">

      <div className="bg-[#1a1a1a]/70 backdrop-blur-md p-6 rounded-full border border-[#00FF9D]/40 shadow-lg mb-6">
        <NotebookIcon className="size-12 text-[#00FF9D]" />
      </div>

      <h3 className="text-3xl font-bold text-white mb-2">
        No Notes Yet
      </h3>

      <p className="text-gray-400 mb-6 leading-relaxed">
        Ready to organize your thoughts? Create your first note and start your journey.
      </p>

      <Link
        to="/create"
        className="px-6 py-2 rounded-lg bg-[#00FF9D] text-black font-semibold hover:bg-[#00d57f] transition-all shadow-md"
      >
        Create Your First Note
      </Link>
    </div>
  );
};

export default NoteNotFound;
