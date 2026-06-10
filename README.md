# Bookshop Review Backend

RESTful Node.js and Express backend for an online bookshop. The API stores an in-memory catalog of books, supports public book searches, and lets registered users manage their own reviews with session-backed JWT authentication.

## Features

- Retrieve all books in the catalog
- Search books by ISBN, author, or title
- Retrieve reviews for a specific book
- Register and log in users
- Add or update a review as a logged-in user
- Delete your own review as a logged-in user
- Handle concurrent requests through Express route handlers and async lookup functions

## Tech Stack

- Node.js
- Express
- express-session
- JSON Web Token authentication
- Nodemon for local development

## Getting Started

Install dependencies:

```sh
npm install
```

Start the server:

```sh
npm start
```

The API runs on:

```txt
http://localhost:5000
```

## Public Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Get all books |
| `GET` | `/isbn/:isbn` | Get one book by ISBN |
| `GET` | `/author/:author` | Search books by author |
| `GET` | `/title/:title` | Search books by title |
| `GET` | `/review/:isbn` | Get reviews for a book |
| `POST` | `/register` | Register a new user |

Register request body:

```json
{
  "username": "alice",
  "password": "password123"
}
```

## Authenticated Endpoints

Authenticated routes use the session created during login.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/customer/login` | Log in a registered user |
| `PUT` | `/customer/auth/review/:isbn` | Add or update your review |
| `DELETE` | `/customer/auth/review/:isbn` | Delete your review |

Login request body:

```json
{
  "username": "alice",
  "password": "password123"
}
```

Add or update a review:

```sh
curl -X PUT "http://localhost:5000/customer/auth/review/1?review=Excellent%20book" \
  -b cookies.txt
```

The review can also be sent in the JSON body:

```json
{
  "review": "Excellent book"
}
```

## Example Flow

```sh
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"alice\",\"password\":\"password123\"}"

curl -X POST http://localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"alice\",\"password\":\"password123\"}" \
  -c cookies.txt

curl -X PUT "http://localhost:5000/customer/auth/review/1?review=Excellent%20book" \
  -b cookies.txt

curl http://localhost:5000/review/1
```

## Notes

- Book and user data are stored in memory, so data resets when the server restarts.
- Each user can modify or delete only their own review for a book.
- The app is intended as a learning project and does not include persistent storage or password hashing.
