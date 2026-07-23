<<<<<<< HEAD
# Todo API

An in-memory REST API for managing todos, built with Express and Bun.

## Run

```bash
bun install
bun run dev
```

The server listens on `http://localhost:3000`. The port is configured in `.env` with `PORT=3000`.

Use `bun run typecheck` to check the TypeScript source without starting the server.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Check server health |
| `GET` | `/todos` | List todos |
| `POST` | `/todos` | Create a todo |
| `GET` | `/todos/:id` | Get one todo |
| `PATCH` | `/todos/:id` | Update selected fields |
| `PUT` | `/todos/:id` | Replace todo fields |
| `DELETE` | `/todos/:id` | Delete a todo |

`GET /todos` accepts `completed=true|false` and `search=text` query parameters.

Create or replace a todo with JSON:

```json
{
	"title": "Write documentation",
	"completed": false
}
```

Data is stored in memory and is reset whenever the server restarts.
=======
# Todo-API
>>>>>>> ed832d6ae981bca50768e978c1916a3a9edbbae3
