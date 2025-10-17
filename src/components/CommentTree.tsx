"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { IComment } from "@/types/types";

interface CommentTreeProps {
  comments: IComment[];
  parentId?: string | null;
  level?: number;
}

export default function CommentTree({
  comments,
  parentId = null,
  level = 0,
}: CommentTreeProps) {
  // Memoize filtered comments to prevent re-renders from recalculating the same list
  const nestedComments = useMemo(
    () => comments.filter((c) => c.parent_id === parentId),
    [comments, parentId]
  );

  if (!nestedComments.length) return null;

  return (
    <div
      className={`${level > 0 ? "ml-6 border-l border-gray-200 pl-4" : ""} transition-all`}
    >
      {nestedComments.map((comment) => (
        <CommentNode
          key={comment._id}
          comment={comment}
          comments={comments}
          level={level}
        />
      ))}
    </div>
  );
}

function CommentNode({
  comment,
  comments,
  level,
}: {
  comment: IComment;
  comments: IComment[];
  level: number;
}) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const handleReply = () => {
    if (!replyText.trim()) return;
    console.log(`Replying to ${comment._id}: ${replyText}`);
    setReplyText("");
    setShowReplyBox(false);
  };

  // Memoize child comments to prevent infinite recursion
  const replies = useMemo(
    () => comments.filter((c) => c.parent_id === comment._id),
    [comments, comment._id]
  );

  return (
    <div className="my-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex items-start space-x-3">
        <Image
          src={comment.user_id.avatar || "https://via.placeholder.com/36"}
          alt={comment.user_id.name}
          width={36}
          height={36}
          className="rounded-full object-cover"
        />
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-800 text-sm">
              {comment.user_id.name}
            </span>
            <span className="text-xs text-gray-500">
              {new Date(comment.created_at).toLocaleDateString()}
            </span>
          </div>

          {/* Comment Text */}
          <p className="text-gray-700 mt-1 leading-relaxed text-sm">
            {comment.text}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <span className="text-blue-600 font-semibold">⬆</span>
              {comment.upvotes}
            </span>
            <button
              onClick={() => setShowReplyBox((p) => !p)}
              className="hover:underline"
            >
              Reply
            </button>
            {replies.length > 0 && (
              <button
                onClick={() => setCollapsed((c) => !c)}
                className="hover:underline text-gray-500"
              >
                {collapsed ? "Show replies" : "Hide replies"}
              </button>
            )}
          </div>

          {/* Reply Box */}
          {showReplyBox && (
            <div className="mt-3">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                rows={2}
                className="w-full text-sm border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
                placeholder="Write a reply..."
              />
              <div className="mt-2 flex gap-2">
                <button
                  onClick={handleReply}
                  className="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                >
                  Post
                </button>
                <button
                  onClick={() => {
                    setShowReplyBox(false);
                    setReplyText("");
                  }}
                  className="text-gray-600 text-sm px-3 py-1 rounded hover:bg-gray-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Replies (Recursive) */}
          {!collapsed && replies.length > 0 && (
            <CommentTree
              comments={comments}
              parentId={comment._id}
              level={level + 1}
            />
          )}
        </div>
      </div>
    </div>
  );
}
