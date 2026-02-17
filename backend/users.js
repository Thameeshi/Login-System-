// Sample users database (in production, use a real database)
// Password for user1: password123 (pre-hashed)
// Password for admin: admin123 (pre-hashed)

const users = [
  {
    id: 1,
    email: "user@example.com",
    password: "$2a$10$8UCs534VkaEU9nf.8ElWvuMjHYIIH4oFWlZdy8oPwfRWbgmv0gLOK", // password123
    name: "John Doe"
  },
  {
    id: 2,
    email: "admin@example.com",
    password: "$2a$10$d2icOKxW0LCOGCFeQIgNn.P62gQ.G./uIxhRpRX7zXRxipz6/oOZG", // admin123
    name: "Admin User"
  }
];

export default users;
