export interface IUser {
  _id: string;
  name: string;
  email?: string;
  avatar?: string;
  isAdmin?: boolean;
}

export interface IComment {
  _id: string;
  text: string;
  upvotes: number;
  created_at: string;
  user_id: IUser;
  parent_id: string | null;
  replies?: IComment[];
}
