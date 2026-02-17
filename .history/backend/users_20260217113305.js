// Sample users database (in production, use a real database)
// Password for user1: password123 (pre-hashed)
// Password for admin: admin123 (pre-hashed)

const users = [
  {
    id: 1,
    email: "user@example.com",
    password: "password123", // password123
    name: "John Doe"
  },
  {
    id: 2,
    email: "admin@example.com",
    password: "$2a$10$8CzVzY5JKlU8VgZ5R4Q3NecE7x9V5Z5V5Z5V5Z5V5Z5V5Z5V5Z5V", // admin123
    name: "Admin User"
  }
];

export default users;
