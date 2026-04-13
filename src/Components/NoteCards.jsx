import { PenSquareIcon, Trash2Icon } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const NoteCards = ({ note, setNotes }) => {
  const navigate = useNavigate();

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation(); // prevent navigation inside Link wrapper

    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await axios.delete(`http://localhost:5001/api/notes/${id}`);

      // Remove deleted note from state
      setNotes((prev) => prev.filter((n) => n._id !== id));

      toast.success("Note deleted successfully");
    } catch (error) {
      console.log("Error deleting note", error);
      toast.error("Failed to delete note");
    }
  };

  return (
    <Link
      to={`/note/${note._id}`}
      className="block bg-[#111111] border border-[#00FF9D] rounded-lg p-4 mb-4 hover:bg-[#1a1a1a] transition-all duration-200"
    >
      <div className="flex flex-col justify-between h-full">
        <div>
          <h3 className="text-[#00FF9D] font-semibold text-lg mb-2">
            {note.title}
          </h3>
          <p className="text-gray-300 text-sm line-clamp-3">
            {note.content}
          </p>
        </div>

        <div className="flex justify-between items-center mt-4 text-gray-400 text-xs">
          <span>{new Date(note.createdAt).toLocaleDateString()}</span>

          <div className="flex gap-3">
            <PenSquareIcon
              className="w-5 h-5 hover:text-[#00FF9D] transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                navigate(`/note/:id${note._id}`);
              }}
            />

            <Trash2Icon
              className="w-5 h-5 hover:text-red-500 transition-colors cursor-pointer"
              onClick={(e) => handleDelete(e, note._id)}
            />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCards;
