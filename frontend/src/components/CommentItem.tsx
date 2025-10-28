import React, { useState } from 'react';
import { Comment, UpdateCommentData } from '../types';

interface CommentItemProps {
  comment: Comment;
  onUpdate: (commentId: number, data: UpdateCommentData) => void;
  onDelete: (commentId: number) => void;
  loading: boolean;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, onUpdate, onDelete, loading }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editAuthor, setEditAuthor] = useState(comment.author);
  const [editText, setEditText] = useState(comment.text);

  const handleUpdate = () => {
    if (editAuthor.trim() && editText.trim()) {
      onUpdate(comment.id, {
        author: editAuthor.trim(),
        text: editText.trim(),
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditAuthor(comment.author);
    setEditText(comment.text);
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="comment-item">
      {isEditing ? (
        <div className="comment-edit">
          <div className="form-group">
            <label>Author:</label>
            <input
              type="text"
              value={editAuthor}
              onChange={(e) => setEditAuthor(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Comment:</label>
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              rows={3}
              disabled={loading}
            />
          </div>
          <div className="comment-actions">
            <button onClick={handleUpdate} disabled={loading || !editAuthor.trim() || !editText.trim()}>
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button onClick={handleCancel} disabled={loading}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="comment-display">
          <div className="comment-header">
            <strong>{comment.author}</strong>
            <span className="comment-date">{formatDate(comment.created_at)}</span>
          </div>
          <div className="comment-text">{comment.text}</div>
          {comment.created_at !== comment.updated_at && (
            <div className="comment-updated">
              <em>Updated: {formatDate(comment.updated_at)}</em>
            </div>
          )}
          <div className="comment-actions">
            <button onClick={() => setIsEditing(true)} disabled={loading}>
              Edit
            </button>
            <button 
              onClick={() => onDelete(comment.id)} 
              disabled={loading}
              className="delete-btn"
            >
              {loading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentItem;