import React, { useEffect, useState } from "react";
import { collection, addDoc, getDocs, Timestamp } from "firebase/firestore";
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { db, auth } from "../firebaseConfig";
import { FaPaperPlane, FaSignOutAlt } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import Chatbot from "./Chatbot";

interface GuestbookEntry {
  id?: string;
  name: string;
  message: string;
  email?: string;
  photoURL?: string;
  createdAt?: string;
}

const Guestbook: React.FC = () => {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [newEntry, setNewEntry] = useState<GuestbookEntry>({
    name: "",
    message: "",
    email: "",
    photoURL: "",
  });
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const guestbookRef = collection(db, "guestbook");

  const fetchEntries = async () => {
    try {
      const querySnapshot = await getDocs(guestbookRef);
      const fetchedEntries = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as GuestbookEntry[];
      setEntries(
        fetchedEntries.sort(
          (a, b) =>
            new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime()
        )
      );
    } catch (err) {
      console.warn("Guestbook fetch warning:", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newEntry.message && user) {
      setIsSubmitting(true);
      try {
        const newDoc = {
          name: user.displayName || "Anonymous",
          email: user.email || "No Email",
          message: newEntry.message,
          photoURL: user.photoURL || "",
          createdAt: Timestamp.fromDate(new Date()).toDate().toISOString(),
        };
        await addDoc(guestbookRef, newDoc);
        setEntries((prev) => [newDoc, ...prev]);
        setNewEntry({ name: "", message: "", email: "", photoURL: "" });
      } catch (err) {
        console.error("Guestbook post error:", err);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error("Error signing in:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  useEffect(() => {
    fetchEntries();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">GUESTBOOK</span>
        </div>

        {/* Page Header */}
        <div className="text-center pb-10 border-b border-neutral-800">
          <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
            COMMUNITY LEDGER
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Guestbook & Notes
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-md mx-auto">
            Leave a message, feedback on a project, or say hello. Sign in with Google to post.
          </p>
        </div>

        {/* Auth / Submission Card */}
        <div className="my-10 p-6 sm:p-8 rounded-2xl bg-neutral-950/70 border border-neutral-800">
          {!user ? (
            <div className="text-center py-6">
              <p className="text-sm text-neutral-400 mb-4">
                Sign in with your Google account to leave a verified signature.
              </p>
              <button
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-sm"
              >
                <FcGoogle size={18} />
                <span>Sign in with Google</span>
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-850">
                <div className="flex items-center gap-3">
                  <img
                    src={user.photoURL || "https://via.placeholder.com/40"}
                    alt="Profile"
                    className="w-9 h-9 rounded-full border border-neutral-800"
                  />
                  <div>
                    <span className="text-sm font-semibold text-white block">
                      {user.displayName || "Anonymous"}
                    </span>
                    <span className="text-xs font-mono text-neutral-500">
                      {user.email}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
                >
                  <FaSignOutAlt size={11} />
                  <span>Sign Out</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <textarea
                  required
                  rows={3}
                  value={newEntry.message}
                  onChange={(e) => setNewEntry(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Leave a message or greeting for Hariharanath..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors resize-none"
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting || !newEntry.message.trim()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 disabled:opacity-50 transition-colors shadow-sm"
                  >
                    <FaPaperPlane size={11} />
                    <span>{isSubmitting ? "Posting..." : "Post Signature"}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Entries List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-neutral-500 pb-2 border-b border-neutral-850">
            <span>PUBLIC SIGNATURES</span>
            <span>{entries.length} Messages</span>
          </div>

          {entries.map((entry, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 flex items-start gap-4"
            >
              <img
                src={entry.photoURL || "https://via.placeholder.com/40"}
                alt={entry.name}
                className="w-9 h-9 rounded-full border border-neutral-800 flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-white">
                    {entry.name}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">
                    {entry.createdAt ? new Date(entry.createdAt).toLocaleDateString() : ""}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {entry.message}
                </p>
              </div>
            </div>
          ))}

          {entries.length === 0 && (
            <div className="text-center py-12 rounded-xl bg-neutral-950/40 border border-neutral-850 text-neutral-500 text-xs font-mono">
              No signatures yet. Be the first to leave a message!
            </div>
          )}
        </div>

      </div>

      <Chatbot />
    </div>
  );
};

export default Guestbook;
