# Todo REST API

A simple RESTful API for managing todo items, built with **TypeScript**, **Express**, and **Bun**. Todo data is stored in an in-memory array, so it resets whenever the server restarts.

## Features

- Create a todo
- Retrieve all todos
- Retrieve a todo by ID
- Replace an entire todo
- Update selected todo fields
- Delete a todo
- Request validation and clear error responses

## Tech Stack

- TypeScript
- Express.js
- Bun
- Nodemon

## Getting Started

### Prerequisites

Install [Bun](https://bun.sh/) on your computer.

### Installation

Clone the repository and enter the project directory:

```bash
git clone https://github.com/zamil1986/Todo-API.git
cd Todo-API
```

Install the dependencies:

```bash
bun install
```

### Running the API

Run the development server with automatic restart:

```bash
bun run dev
```

Alternatively, run it normally:

```bash
bun run start
```

The API will be available at:

```text
http://localhost:3000
```

To check the TypeScript source without starting the server:

```bash
bun run typecheck
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/todos` | Retrieve all todos |
| `GET` | `/todos/:id` | Retrieve a todo by ID |
| `POST` | `/todos` | Create a new todo |
| `PUT` | `/todos/:id` | Replace an existing todo |
| `PATCH` | `/todos/:id` | Update selected todo fields |
| `DELETE` | `/todos/:id` | Delete a todo |

## Usage Examples

### Create a todo

```http
POST /todos
Content-Type: application/json
```

```json
{
  "title": "Learn TypeScript"
}
```

Example response:

```json
{
  "message": "Todo created successfully",
  "data": {
    "id": 1,
    "title": "Learn TypeScript",
    "completed": false
  }
}
```

### Retrieve all todos

```http
GET /todos
```

### Retrieve one todo

```http
GET /todos/1
```

### Replace a todo

`PUT` requires both `title` and `completed` because it replaces all editable fields.

```http
PUT /todos/1
Content-Type: application/json
```

```json
{
  "title": "Learn Express",
  "completed": true
}
```

### Update selected fields

`PATCH` accepts either `title`, `completed`, or both.

```http
PATCH /todos/1
Content-Type: application/json
```

```json
{
  "completed": true
}
```

### Delete a todo

```http
DELETE /todos/1
```

## Todo Data Structure

```ts
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
```

## Important Note

This project stores data in memory rather than in a database. All todos are deleted when the application stops or restarts. A future version could use PostgreSQL, MySQL, or another database for persistent storage.

## License

This project is available for learning and personal development.
