import React, { useState, useEffect } from 'react';
import { Task, Comment, CreateCommentData, UpdateCommentData, CommentsResponse } from './types';
import { commentService } from './services/api';
import TaskSelector from './components/TaskSelector';
import CommentForm from './components/CommentForm';
import CommentList from './components/CommentList';
import './App.css';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load tasks on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  // Load comments when task is selected
  useEffect(() => {
    if (selectedTaskId) {
      loadComments(selectedTaskId);
    }
  }, [selectedTaskId]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const tasksData = await commentService.getTasks();
      setTasks(tasksData);
      
      // Auto-select first task if available
      if (tasksData.length > 0 && !selectedTaskId) {
        setSelectedTaskId(tasksData[0].id);
      }
    } catch (err) {
      setError('Failed to load tasks');
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async (taskId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data: CommentsResponse = await commentService.getComments(taskId);
      setComments(data.comments);
      setSelectedTask(data.task);
    } catch (err) {
      setError('Failed to load comments');
      console.error('Error loading comments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskSelect = (taskId: number) => {
    setSelectedTaskId(taskId);
  };

  const handleCreateComment = async (data: CreateCommentData) => {
    try {
      setLoading(true);
      setError(null);
      const newComment = await commentService.createComment(data);
      setComments(prev => [newComment, ...prev]);
      
      // Update task comment count
      setTasks(prev => prev.map(task => 
        task.id === data.task_id 
          ? { ...task, comment_count: task.comment_count + 1 }
          : task
      ));
    } catch (err) {
      setError('Failed to create comment');
      console.error('Error creating comment:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateComment = async (commentId: number, data: UpdateCommentData) => {
    try {
      setLoading(true);
      setError(null);
      const updatedComment = await commentService.updateComment(commentId, data);
      setComments(prev => prev.map(comment => 
        comment.id === commentId ? updatedComment : comment
      ));
    } catch (err) {
      setError('Failed to update comment');
      console.error('Error updating comment:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await commentService.deleteComment(commentId);
      setComments(prev => prev.filter(comment => comment.id !== commentId));
      
      // Update task comment count
      if (selectedTaskId) {
        setTasks(prev => prev.map(task => 
          task.id === selectedTaskId 
            ? { ...task, comment_count: Math.max(0, task.comment_count - 1) }
            : task
        ));
      }
    } catch (err) {
      setError('Failed to delete comment');
      console.error('Error deleting comment:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Comment Management System</h1>
        {error && <div className="error-message">{error}</div>}
      </header>

      <main className="app-main">
        <div className="sidebar">
          <TaskSelector
            tasks={tasks}
            selectedTaskId={selectedTaskId}
            onTaskSelect={handleTaskSelect}
            loading={loading}
          />
        </div>

        <div className="content">
          {selectedTask ? (
            <>
              <div className="task-header">
                <h2>{selectedTask.title}</h2>
                <p>{selectedTask.description}</p>
              </div>

              <CommentForm
                taskId={selectedTask.id}
                onSubmit={handleCreateComment}
                loading={loading}
              />

              <CommentList
                comments={comments}
                onUpdate={handleUpdateComment}
                onDelete={handleDeleteComment}
                loading={loading}
              />
            </>
          ) : (
            <div className="no-task-selected">
              <p>Select a task to view and manage comments</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;