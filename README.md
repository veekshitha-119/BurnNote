# BurnNote 🔥

A real-time chat application where rooms and messages self-destruct after a set time. No data is stored in any database — everything lives in memory and vanishes when the timer ends.

## Features
-  Create a room with a custom countdown timer
-  Join a room using a unique room code
-  Real-time messaging using WebSockets
-  Rooms and messages self-destruct when timer hits zero
-  Leave room anytime
-  User join/leave notifications
-  Copy room code to share with friends
-  Room expired screen when timer ends

## Tech Stack
### Frontend
- React.js
- Socket.io-client
- React Router DOM
- React Icons
- React Toastify

### Backend
- Node.js
- Express.js
- Socket.io
- UUID

## How to Run Locally

### Prerequisites
- Node.js installed

### Installation

1. Clone the repo
   git clone https://github.com/veekshitha-119/BurnNote

2. Install server dependencies
   cd Server
   npm install

3. Install client dependencies
   cd ../Client
   npm install

4. Run the server
   cd Server
   nodemon index.js

5. Run the client
   cd Client
   npm run dev

6. Open http://localhost:5173

## How it Works
When a user creates a room, a unique room code is generated and a countdown timer starts on the server. Other users can join using this code. All messages are stored in-memory on the server — nothing is saved to a database. When the timer hits zero, the server deletes the room, all messages are gone forever, and every user in the room is kicked out automatically.

## Project Structure
chat-app/
├── Client/          # React frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Chat.jsx
│   │   ├── socket.js
│   │   └── App.jsx
└── Server/          # Node.js backend
    └── index.js