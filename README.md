# To-Do List REST API

A REST API for a collaborative to-do list, built with Node.js, Express 5 and MongoDB (Mongoose).

## Requirements

- Node.js 20.19 or newer
- MongoDB (local or Atlas)

## Setup

1. Install the packages:

   ```bash
   npm install
   ```

2. Create a `.env` file (you can copy `.env.example`):

   ```
   MONGODB_URI=your-connection-string
   PORT=3000
   ```

3. Optional: load sample tasks. **This deletes all existing tasks.**

   ```bash
   npm run seed
   ```

4. Start the server:

   ```bash
   npm start
   ```

   Use `npm run dev` to restart automatically when files change.

## Endpoints

| Method | Path | Action | Success | Errors |
| --- | --- | --- | --- | --- |
| POST | `/api/v1/tasks` | Create a task | 201 | 400 |
| GET | `/api/v1/tasks` | List tasks, newest first | 200 | |
| GET | `/api/v1/tasks/:id` | Get one task | 200 | 400, 404 |
| PATCH | `/api/v1/tasks/:id` | Update a task | 200 | 400, 404 |
| DELETE | `/api/v1/tasks/:id` | Delete a task | 204 | 400, 404 |

Filter the list by status with `?status=todo`, `?status=in_progress` or `?status=done`.

Unexpected server errors return 500 with a general message.

## Task fields

| Field | Rules |
| --- | --- |
| `title` | Required, up to 100 characters |
| `description` | Optional, up to 500 characters |
| `status` | `todo` (default), `in_progress`, `done` |
| `priority` | `low`, `medium` (default), `high` |
| `dueDate` | Optional date |

MongoDB adds `_id`, and Mongoose adds `createdAt` and `updatedAt`. Unknown fields are rejected.

## Testing

Open `request.http` in VS Code with the REST Client extension and send the requests from top to bottom.

## Project structure

```
controllers/tasks.js   request handlers
models/Task.js         task schema
routes/tasks.js        routes
db.js                  database connection
middleware.js          logging, 404 and error handling
server.js              app setup and start-up
seed.js                sample data
```