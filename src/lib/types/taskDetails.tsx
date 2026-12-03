import { Status } from './task';

export type TaskEpic = {
  id: string;
  title: string;
  epic_id: string;
};

export type NullTaskEpic = {
    id: null;
    title: null;
    epic_id: null;
}

export type TaskUser = {
  id: string;
  name: string;
  email: string;
  department: string;
};

export type NullTaskUser = {
  id: null;
  name: null;
  email: null;
  department: null;
};

export type TaskDetails = {
  id: string;
  project_id: string;
  epic_id: string | null;
  title: string;
  description: string;
  status: Status;
  created_at: string;
  due_date: string;
  task_id: string;
  epic: TaskEpic | NullTaskEpic
  created_by: TaskUser;
  assignee: TaskUser | NullTaskUser
};
