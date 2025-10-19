
import express from "express";
import cors from "cors";
import { 
  AuthController, 
  authenticate, 
  requireAdmin, 
  requireRole,
  validateRegistration, 
  validateLogin 
} from "./app/index.js";

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 API Server is running!",
    version: "1.0.0",
    endpoints: {
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        profile: "GET /api/auth/profile",
        logout: "POST /api/auth/logout"
      },
      admin: {
        users: "GET /api/admin/users"
      }
    }
  });
});

// Auth routes
app.post("/api/auth/register", validateRegistration, AuthController.register);
app.post("/api/auth/login", validateLogin, AuthController.login);
app.get("/api/auth/profile", authenticate, AuthController.profile);
app.post("/api/auth/logout", authenticate, AuthController.logout);

// Admin routes
app.get("/api/admin/users", authenticate, requireAdmin, async (req, res) => {
  try {
    const { PrismaClient } = await import("@prisma/client");
    const prisma = new PrismaClient();
    
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });

    res.json({
      success: true,
      data: { users }
    });
  } catch (error) {
    console.error('Admin users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// User routes
app.get("/api/users/profile", authenticate, AuthController.profile);

app.listen(port, () => {
  console.log(`🚀 Server started on port ${port}`);
});






// import express from "express";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";

// const app = express();
// const port = 3000;
// const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";

// // In-memory
// const users = [
//     {
//     "email": "admin",
//     "password": "$2b$10$UxuDOVl/DPH/augnypP4xOdPzSOb6EXli0CW3FwJR5qifEvy5HDce",
//     "role": "admin"
//   }
// ];

// app.use(express.json());

// app.post("/register", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ message: "Email and password required" });

//     // Find user
//     const findUser = users.find((data) => email === data.email);
//     if (findUser) return res.status(400).json({ message: "User already exists" });

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);
//     users.push({ email, password: hashedPassword , role: "user"});

//     // Create JWT
//     const token = jwt.sign({ email,role }, JWT_SECRET, { expiresIn: "1h" });

//     res.status(201).json({ message: "Registered successfully!", token });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// app.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ message: "Email and password required" });

//     // Find user
//     const findUser = users.find((data) => email === data.email);
//     if (!findUser) return res.status(400).json({ message: "Wrong email or password!" });

//     const passwordMatch = await bcrypt.compare(password, findUser.password);
//     if (passwordMatch) {
//     const token = jwt.sign({ email: findUser.email, role: findUser.role }, JWT_SECRET, { expiresIn: "1h" });
//       return res.status(200).json({ message: "Logged in successfully!", token });
//     } else {
//       return res.status(400).json({ message: "Wrong email or password!" });
//     }
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Middleware to protect routes
// function authenticateToken(req, res, next) {
//   const authHeader = req.headers["authorization"];
//   const token = authHeader && authHeader.split(" ")[1];
//   if (!token) return res.status(401).json({ message: "Token missing" });

//   jwt.verify(token, JWT_SECRET, (err, payload) => {
//     if (err) return res.status(403).json({ message: "Invalid token" });
//     req.user = payload;
//     next();
//   });
// }
// function authorizeRole(...allowedRoles) {
//   return (req, res, next) => {
//     const userRole = req.user.role;
//     if (!allowedRoles.includes(userRole)) {
//       return res.status(403).json({ message: "Access denied: insufficient permissions" });
//     }
//     next();
//   };
// }

// // Example protected route
// app.get("/profileAdmin", authenticateToken,authorizeRole("user", "admin"), (req, res) => {
//   const user = users.find((u) => u.email === req.user.email);
//   if (!user) return res.status(404).json({ message: "User not found" });
//   res.json( user );
// });
// app.get("/profile", authenticateToken,authorizeRole("user", "user"), (req, res) => {
//   const user = users.find((u) => u.email === req.user.email);
//   if (!user) return res.status(404).json({ message: "User not found" });
//   res.json( user );
// });

// app.get("/users", (req, res) => {
//   res.json(users);
// })

// app.listen(port, () => {
//   console.log("Server is started on port 3000");
// });