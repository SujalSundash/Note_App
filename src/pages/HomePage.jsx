import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import RateLimitUI from "../Components/RateLimitUI";
import NoteCards from "../Components/NoteCards";
import axios from "axios";
import toast from "react-hot-toast";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/notes");

        // If API returns {data: []}
        const notesData = Array.isArray(res.data) ? res.data : res.data.data;

        setNotes(notesData || []);
        setIsRateLimited(false);
      } catch (error) {
        console.log("Error fetching notes:", error);

        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar />

      {isRateLimited && <RateLimitUI />}

      <div className="max-w-7xl mx-auto p-4 mt-6">

        {loading && (
          <div className="text-center py-10 text-xl">Loading....</div>
        )}

        {!isRateLimited && (
          notes.length === 0 ? (
            <p className="text-center text-gray-400 mt-10">
              No notes found. Create one!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.map((note) => (
                <NoteCards
                  key={note._id}
                  note={note}
                  setNotes={setNotes}
                />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default HomePage;
