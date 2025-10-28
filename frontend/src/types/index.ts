export interface Task {
  id: number;
  title: string;
  description: string;
  created_at: string;
  comment_count: number;
}

export interface Comment {
  id: number;
  task_id: number;
  author: string;
  text: string;
  created_at: string;
  updated_at: string;
}

export interface CreateCommentData {
  task_id: number;
  author: string;
  text: string;
}

export interface UpdateCommentData {
  author?: string;
  text?: string;
}

export interface CommentsResponse {
  task: Task;
  comments: Comment[];
}