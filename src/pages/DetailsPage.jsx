import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";

const DetailsPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/notes/${id}`);

        if (!res.data) {
          toast.error("Note not found");
          return navigate("/");
        }

        setNote(res.data);
      } catch (error) {
        console.error("Error fetching note", error);
        toast.error("Failed to fetch note");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Note not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 px-4 py-2 bg-[#00FF9D] text-black rounded hover:bg-[#00d57f] transition"
        >
          ← Back
        </button>

        {/* Note Title */}
        <h1 className="text-4xl font-bold mb-4 text-[#00FF9D]">
          {note.title}
        </h1>

        {/* Date */}
        <p className="text-gray-400 text-sm mb-6">
          {new Date(note.createdAt).toLocaleString()}
        </p>

        {/* Content */}
        <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">
          {note.content}
        </p>
      </div>
    </div>
  );
};

export default DetailsPage;
