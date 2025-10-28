import React, { useState } from 'react';
import { CreateCommentData } from '../types';

interface CommentFormProps {
  taskId: number;
  onSubmit: (data: CreateCommentData) => void;
  loading: boolean;
}

const CommentForm: React.FC<CommentFormProps> = ({ taskId, onSubmit, loading }) => {
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (author.trim() && text.trim()) {
      onSubmit({
        task_id: taskId,
        author: author.trim(),
        text: text.trim(),
      });
      setAuthor('');
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <h3>Add New Comment</h3>
      <div className="form-group">
        <label htmlFor="author">Author:</label>
        <input
          type="text"
          id="author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Enter your name"
          required
          disabled={loading}
        />
      </div>
      <div className="form-group">
        <label htmlFor="text">Comment:</label>
        <textarea
          id="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your comment"
          rows={4}
          required
          disabled={loading}
        />
      </div>
      <button type="submit" disabled={loading || !author.trim() || !text.trim()}>
        {loading ? 'Adding...' : 'Add Comment'}
      </button>
    </form>
  );
};

export default CommentForm;