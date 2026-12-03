import { Status } from './task';
// {
//     "id": "5b789725-8fb6-4ddc-a92c-ff0dc0575539",
//     "project_id": "ddc3f2e6-588c-41d7-9d2f-3fc43fbf78ea",
//     "epic_id": null,
//     "title": "to do task",
//     "description": "",
//     "status": "TO_DO",
//     "created_at": "2026-07-25T16:07:55.236411+00:00",
//     "due_date": null,
//     "task_id": "TASK-36",
//     "epic": {
//         "id": null,
//         "title": null,
//         "epic_id": null
//     },
//     "created_by": {
//         "id": "031b7dc1-326c-4f32-b0a6-bf2267b0a8ef",
//         "name": "Yasmin Ayman",
//         "email": "yasminhillis7@gmail.com",
//         "department": "Frontend"
//     },
//     "assignee": {
//         "id": "031b7dc1-326c-4f32-b0a6-bf2267b0a8ef",
//         "name": "Yasmin Ayman",
//         "email": "yasminhillis7@gmail.com",
//         "department": "Frontend"
//     }
// }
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
