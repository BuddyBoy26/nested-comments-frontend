"use client";

import { useEffect, useState } from "react";
import CommentTree from "@/components/CommentTree";
import Navbar from "@/components/Navbar";
import { IComment } from "@/types/types";

export default function PostPage() {
  const [comments, setComments] = useState<IComment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // Fetch logged user + comments
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    const fetchComments = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/comments`);
        if (!res.ok) throw new Error("Failed to fetch comments");
        const data = await res.json();
        setComments(data); // Limit to first 20 comments for performance
        console.log("Comments fetched successfully", data);
      } catch (err) {
        console.error("Error fetching comments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [BACKEND_URL]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BACKEND_URL}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: newComment }),
      });

      if (!res.ok) throw new Error("Failed to post comment");

      setNewComment("");
      const updated = await fetch(`${BACKEND_URL}/comments`);
      setComments(await updated.json());
      console.log("Comment added successfully");
    } catch (err) {
      alert((err as Error).message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
     
      <main className="max-w-3xl mx-auto px-6 py-10">
        {/* Post */}
        <article className="bg-white shadow rounded-lg p-6 mb-8">
          <img
            src="https://source.unsplash.com/900x400/?technology,innovation"
            alt="Post"
            className="rounded-lg mb-4"
          />
          <h2 className="text-2xl font-bold mb-2">
            The Future of Collaborative Innovation
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Technology thrives when diverse minds unite. This post explores how
            shared spaces of innovation drive inter-institutional excellence.
          </p>
        </article>

        {/* Add Comment */}
        <section className="bg-white p-6 shadow rounded-lg mb-6">
          <textarea
            className="w-full border rounded-md p-2 mb-4 focus:outline-none focus:ring focus:ring-blue-200"
            rows={3}
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button
            onClick={handleAddComment}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Post Comment
          </button>
        </section>

        {/* Comments */}
        {loading ? (
          <p className="text-gray-500 text-center">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="text-gray-500 text-center">No comments yet.</p>
        ) : (
          <CommentTree comments={comments} />
            // <p className="text-gray-500 text-center">No comments yaaaaaet.</p>
        )}
      </main>
    </div>
  );
}
