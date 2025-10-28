import React from 'react';
import { Comment, UpdateCommentData } from '../types';
import CommentItem from './CommentItem';

interface CommentListProps {
  comments: Comment[];
  onUpdate: (commentId: number, data: UpdateCommentData) => void;
  onDelete: (commentId: number) => void;
  loading: boolean;
}

const CommentList: React.FC<CommentListProps> = ({ comments, onUpdate, onDelete, loading }) => {
  if (comments.length === 0) {
    return (
      <div className="no-comments">
        <p>No comments yet. Be the first to add one!</p>
      </div>
    );
  }

  return (
    <div className="comment-list">
      <h3>Comments ({comments.length})</h3>
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onUpdate={onUpdate}
          onDelete={onDelete}
          loading={loading}
        />
      ))}
    </div>
  );
};

export default CommentList;