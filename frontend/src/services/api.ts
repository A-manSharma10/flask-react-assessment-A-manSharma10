import axios from 'axios';
import { Task, Comment, CreateCommentData, UpdateCommentData, CommentsResponse } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const commentService = {
  // Get all tasks
  getTasks: async (): Promise<Task[]> => {
    const response = await api.get('/tasks');
    return response.data;
  },

  // Get comments for a specific task
  getComments: async (taskId: number): Promise<CommentsResponse> => {
    const response = await api.get(`/comments/${taskId}`);
    return response.data;
  },

  // Create a new comment
  createComment: async (data: CreateCommentData): Promise<Comment> => {
    const response = await api.post('/comments', data);
    return response.data;
  },

  // Update an existing comment
  updateComment: async (commentId: number, data: UpdateCommentData): Promise<Comment> => {
    const response = await api.put(`/comments/${commentId}`, data);
    return response.data;
  },

  // Delete a comment
  deleteComment: async (commentId: number): Promise<void> => {
    await api.delete(`/comments/${commentId}`);
  },
};

export default api;