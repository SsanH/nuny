# Gmail Replica Server

A multi-threaded Node.js server that replicates Gmail's core functionality using MVC architecture. This server provides RESTful APIs for user management, email operations, labels, and blacklist functionality.

## Features

- **Multi-threaded Architecture**: Uses Node.js cluster module to handle multiple clients simultaneously
- **MVC Design Pattern**: Organized with Models, Views (JSON responses), and Controllers
- **In-Memory Storage**: All data stored in memory (resets on server restart)
- **RESTful API**: Complete REST API following HTTP standards
- **Blacklist Integration**: Integrates with Exercise 2 server for URL blacklisting
- **Email Search**: Full-text search across email content
- **Label Management**: Create and manage email labels/categories

## Project Structure

```
gmail/
├── server.js                 # Main server file with clustering
├── package.json             # Dependencies and scripts
├── models/                  # Data models
│   ├── User.js             # User model
│   ├── Mail.js             # Mail model
│   └── Label.js            # Label model
├── controllers/             # Business logic controllers
│   ├── UserController.js   # User operations
│   ├── MailController.js   # Mail operations
│   ├── LabelController.js  # Label operations
│   └── BlacklistController.js # Blacklist operations
├── services/               # Service layer
│   ├── DataService.js      # In-memory data storage
│   └── BlacklistService.js # Exercise 2 server integration
└── routes/                 # API routes
    ├── userRoutes.js       # User endpoints
    ├── tokenRoutes.js      # Authentication endpoints
    ├── mailRoutes.js       # Mail endpoints
    ├── labelRoutes.js      # Label endpoints
    └── blacklistRoutes.js  # Blacklist endpoints
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 3000 by default. You can change this by setting the `PORT` environment variable.

## API Documentation

### Authentication & User Management

#### Register User
- **POST** `/api/users`
- **Body**: `{ "username", "password", "email", "name", "profilePicture"? }`
- **Response**: User object (201) or error (400/409/500)

#### Get User
- **GET** `/api/users/:id`
- **Response**: User object (200) or error (404/500)

#### Login
- **POST** `/api/tokens`
- **Body**: `{ "username", "password" }`
- **Response**: `{ "userId", "message" }` (200) or error (400/401/500)

#### Update User
- **PATCH** `/api/users/:id`
- **Body**: Fields to update
- **Response**: Updated user object (200) or error (404/500)

#### Delete User
- **DELETE** `/api/users/:id`
- **Response**: No content (204) or error (404/500)

### Mail Operations

> **Note**: All mail operations require `user-id` header for authentication

#### Get Mails (Inbox)
- **GET** `/api/mails`
- **Headers**: `user-id: <userId>`
- **Response**: Array of last 50 mails (200) or error (401/500)

#### Send Mail
- **POST** `/api/mails`
- **Headers**: `user-id: <userId>`
- **Body**: `{ "toUserId", "subject", "body", "labels"? }`
- **Response**: Created mail object (201) or error (400/404/401/500)
- **Note**: Checks for blacklisted URLs before sending

#### Get Specific Mail
- **GET** `/api/mails/:id`
- **Headers**: `user-id: <userId>`
- **Response**: Mail object (200) or error (401/403/404/500)

#### Update Mail
- **PATCH** `/api/mails/:id`
- **Headers**: `user-id: <userId>`
- **Body**: Fields to update
- **Response**: Updated mail object (200) or error (401/403/404/500)

#### Delete Mail
- **DELETE** `/api/mails/:id`
- **Headers**: `user-id: <userId>`
- **Response**: No content (204) or error (401/403/404/500)

#### Search Mails
- **GET** `/api/mails/search/:query`
- **Headers**: `user-id: <userId>`
- **Response**: Array of matching mails (200) or error (400/401/500)

### Label Management

> **Note**: All label operations require `user-id` header for authentication

#### Get Labels
- **GET** `/api/labels`
- **Headers**: `user-id: <userId>`
- **Response**: Array of user's labels (200) or error (401/500)

#### Create Label
- **POST** `/api/labels`
- **Headers**: `user-id: <userId>`
- **Body**: `{ "name", "color"? }`
- **Response**: Created label object (201) or error (400/401/409/500)

#### Get Specific Label
- **GET** `/api/labels/:id`
- **Headers**: `user-id: <userId>`
- **Response**: Label object (200) or error (401/403/404/500)

#### Update Label
- **PATCH** `/api/labels/:id`
- **Headers**: `user-id: <userId>`
- **Body**: Fields to update
- **Response**: Updated label object (200) or error (401/403/404/409/500)

#### Delete Label
- **DELETE** `/api/labels/:id`
- **Headers**: `user-id: <userId>`
- **Response**: No content (204) or error (401/403/404/500)

### Blacklist Operations

#### Add URL to Blacklist
- **POST** `/api/blacklist`
- **Body**: `{ "url" }`
- **Response**: Blacklist entry (201) or error (400/502/500)
- **Note**: Communicates with Exercise 2 server

#### Remove URL from Blacklist
- **DELETE** `/api/blacklist/:id`
- **Response**: No content (204) or error (400/502/500)
- **Note**: Communicates with Exercise 2 server

### Health Check

#### Server Status
- **GET** `/health`
- **Response**: `{ "status": "OK", "message": "Gmail Replica Server is running" }`

## HTTP Status Codes

The API uses standard HTTP status codes:

- **200**: Success
- **201**: Created
- **204**: No Content
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **409**: Conflict
- **500**: Internal Server Error
- **502**: Bad Gateway (when Exercise 2 server is unreachable)

## Data Models

### User
```json
{
  "id": "uuid",
  "username": "string",
  "email": "string",
  "name": "string",
  "profilePicture": "string|null",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Mail
```json
{
  "id": "uuid",
  "fromUserId": "uuid",
  "toUserId": "uuid",
  "subject": "string",
  "body": "string",
  "labels": ["string"],
  "isRead": "boolean",
  "isStarred": "boolean",
  "isDeleted": "boolean",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Label
```json
{
  "id": "uuid",
  "name": "string",
  "color": "string",
  "userId": "uuid",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

## Integration with Exercise 2

This server integrates with the Exercise 2 server for blacklist functionality. Configure the Exercise 2 server URL in `services/BlacklistService.js` (default: `http://localhost:8080`).

The integration includes:
- Checking URLs in email content against the blacklist
- Adding URLs to the blacklist
- Removing URLs from the blacklist

## Security Notes

⚠️ **Important**: This is an educational project and does NOT implement proper security measures:
- Passwords are stored in plain text
- No proper authentication tokens
- No input sanitization for production use
- No rate limiting
- No HTTPS enforcement

## Thread Safety

The server uses Node.js clustering to create multiple worker processes. The in-memory data storage is process-specific, so data is not shared between workers. In a production environment, you would use a shared database or caching system.

## Development Notes

- Data is stored in memory and will be lost when the server restarts
- The server is designed for easy extension and modification
- Code follows SOLID principles and loose coupling
- All endpoints return JSON responses
- Comprehensive error handling for edge cases

## Branch Information

This code represents the completed Exercise 3 implementation. The Exercise 2 server code should be maintained in a separate branch to avoid conflicts during grading.

## Testing

Use tools like Postman, curl, or any HTTP client to test the endpoints. Remember to include the `user-id` header for authenticated endpoints.

Example curl commands:

```bash
# Register a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123","email":"john@example.com","name":"John Doe"}'

# Login
curl -X POST http://localhost:3000/api/tokens \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123"}'

# Send an email
curl -X POST http://localhost:3000/api/mails \
  -H "Content-Type: application/json" \
  -H "user-id: <user-id-from-login>" \
  -d '{"toUserId":"<recipient-id>","subject":"Test","body":"Hello World"}'
```