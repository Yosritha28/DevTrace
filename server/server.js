
// // // // // // // // // const express = require("express");
// // // // // // // // // const cors = require("cors");
// // // // // // // // // require("dotenv").config();

// // // // // // // // // const app = express();

// // // // // // // // // const PORT = process.env.PORT || 5000;

// // // // // // // // // // Middleware
// // // // // // // // // app.use(cors());
// // // // // // // // // app.use(express.json());

// // // // // // // // // // Health check route
// // // // // // // // // app.get("/api/health", (req, res) => {
// // // // // // // // //   res.status(200).json({
// // // // // // // // //     success: true,
// // // // // // // // //     message: "DevTrace API is running",
// // // // // // // // //   });
// // // // // // // // // });

// // // // // // // // // // Start server
// // // // // // // // // app.listen(PORT, () => {
// // // // // // // // //   console.log(`DevTrace server running on port ${PORT}`);
// // // // // // // // // });


// // // // // // // // const express = require("express");
// // // // // // // // const cors = require("cors");
// // // // // // // // const mongoose = require("mongoose");
// // // // // // // // require("dotenv").config();

// // // // // // // // const app = express();
// // // // // // // // const PORT = process.env.PORT || 5000;

// // // // // // // // app.use(cors());
// // // // // // // // app.use(express.json());

// // // // // // // // // Health check route
// // // // // // // // app.get("/api/health", (req, res) => {
// // // // // // // //   res.status(200).json({
// // // // // // // //     success: true,
// // // // // // // //     message: "DevTrace API is running",
// // // // // // // //   });
// // // // // // // // });

// // // // // // // // // Connect to MongoDB and start the server
// // // // // // // // mongoose
// // // // // // // //   .connect(process.env.MONGODB_URI)
// // // // // // // //   .then(() => {
// // // // // // // //     console.log("MongoDB connected successfully!");

// // // // // // // //     app.listen(PORT, () => {
// // // // // // // //       console.log(`DevTrace server running on port ${PORT}`);
// // // // // // // //     });
// // // // // // // //   })
// // // // // // // //   .catch((error) => {
// // // // // // // //     console.error("MongoDB connection failed:", error.message);
// // // // // // // //     process.exit(1);
// // // // // // // //   });

// // // // // // // const express = require("express");
// // // // // // // const cors = require("cors");
// // // // // // // require("dotenv").config();

// // // // // // // const connectDB = require("./config/db");

// // // // // // // const app = express();
// // // // // // // const PORT = process.env.PORT || 5000;

// // // // // // // // Middleware
// // // // // // // app.use(cors());
// // // // // // // app.use(express.json());

// // // // // // // // Health check route
// // // // // // // app.get("/api/health", (req, res) => {
// // // // // // //   res.status(200).json({
// // // // // // //     success: true,
// // // // // // //     message: "DevTrace API is running",
// // // // // // //   });
// // // // // // // });

// // // // // // // // Connect to MongoDB and start the server
// // // // // // // const startServer = async () => {
// // // // // // //   await connectDB();

// // // // // // //   app.listen(PORT, () => {
// // // // // // //     console.log(`DevTrace server running on port ${PORT}`);
// // // // // // //   });
// // // // // // // };

// // // // // // // startServer();


// // // // // // const express = require("express");
// // // // // // const cors = require("cors");
// // // // // // require("dotenv").config();

// // // // // // const connectDB = require("./config/db");
// // // // // // const authRoutes = require("./routes/authRoutes");

// // // // // // const app = express();
// // // // // // const PORT = process.env.PORT || 5000;

// // // // // // // Middleware
// // // // // // app.use(cors());
// // // // // // app.use(express.json());

// // // // // // // Health check route
// // // // // // app.get("/api/health", (req, res) => {
// // // // // //   res.status(200).json({
// // // // // //     success: true,
// // // // // //     message: "DevTrace API is running",
// // // // // //   });
// // // // // // });

// // // // // // // Authentication routes
// // // // // // app.use("/api/auth", authRoutes);

// // // // // // // Connect to MongoDB and start the server
// // // // // // const startServer = async () => {
// // // // // //   await connectDB();

// // // // // //   app.listen(PORT, () => {
// // // // // //     console.log(`DevTrace server running on port ${PORT}`);
// // // // // //   });
// // // // // // };

// // // // // // startServer();


// // // // // const express = require("express");
// // // // // const cors = require("cors");
// // // // // require("dotenv").config();

// // // // // const connectDB = require("./config/db");
// // // // // const authRoutes = require("./routes/authRoutes");
// // // // // const issueRoutes = require("./routes/issueRoutes");

// // // // // const app = express();
// // // // // const PORT = process.env.PORT || 5000;

// // // // // // Middleware
// // // // // app.use(cors());
// // // // // app.use(express.json());

// // // // // // Health check route
// // // // // app.get("/api/health", (req, res) => {
// // // // //   res.status(200).json({
// // // // //     success: true,
// // // // //     message: "DevTrace API is running",
// // // // //   });
// // // // // });

// // // // // // Authentication routes
// // // // // app.use("/api/auth", authRoutes);

// // // // // // Issue routes
// // // // // app.use("/api/issues", issueRoutes);

// // // // // // Connect to MongoDB and start the server
// // // // // const startServer = async () => {
// // // // //   await connectDB();

// // // // //   app.listen(PORT, () => {
// // // // //     console.log(`DevTrace server running on port ${PORT}`);
// // // // //   });
// // // // // };

// // // // // startServer();

// // // // const express = require("express");
// // // // const cors = require("cors");
// // // // require("dotenv").config();

// // // // const connectDB = require("./config/db");
// // // // const authRoutes = require("./routes/authRoutes");
// // // // const issueRoutes = require("./routes/issueRoutes");
// // // // const commentRoutes = require("./routes/commentRoutes");

// // // // const app = express();
// // // // const PORT = process.env.PORT || 5000;

// // // // // Middleware
// // // // app.use(cors());
// // // // app.use(express.json());

// // // // // Health check route
// // // // app.get("/api/health", (req, res) => {
// // // //   res.status(200).json({
// // // //     success: true,
// // // //     message: "DevTrace API is running",
// // // //   });
// // // // });

// // // // // Authentication routes
// // // // app.use("/api/auth", authRoutes);

// // // // // Issue routes
// // // // app.use("/api/issues", issueRoutes);

// // // // // Comment routes
// // // // app.use("/api/comments", commentRoutes);

// // // // // Connect to MongoDB and start the server
// // // // const startServer = async () => {
// // // //   await connectDB();

// // // //   app.listen(PORT, () => {
// // // //     console.log(`DevTrace server running on port ${PORT}`);
// // // //   });
// // // // };

// // // // startServer();

// // // const express = require("express");
// // // const cors = require("cors");
// // // require("dotenv").config();

// // // const connectDB = require("./config/db");
// // // const authRoutes = require("./routes/authRoutes");
// // // const issueRoutes = require("./routes/issueRoutes");
// // // const commentRoutes = require("./routes/commentRoutes");
// // // const activityRoutes = require("./routes/activityRoutes");

// // // const app = express();
// // // const PORT = process.env.PORT || 5000;

// // // // Middleware
// // // app.use(cors());
// // // app.use(express.json());

// // // // Health check route
// // // app.get("/api/health", (req, res) => {
// // //   res.status(200).json({
// // //     success: true,
// // //     message: "DevTrace API is running",
// // //   });
// // // });

// // // // Authentication routes
// // // app.use("/api/auth", authRoutes);

// // // // Issue routes
// // // app.use("/api/issues", issueRoutes);

// // // // Comment routes
// // // app.use("/api/comments", commentRoutes);

// // // // Activity history routes
// // // app.use("/api/activity", activityRoutes);

// // // // Connect to MongoDB and start the server
// // // const startServer = async () => {
// // //   await connectDB();

// // //   app.listen(PORT, () => {
// // //     console.log(`DevTrace server running on port ${PORT}`);
// // //   });
// // // };

// // // startServer();

// // const express = require("express");
// // const cors = require("cors");
// // require("dotenv").config();

// // const connectDB = require("./config/db");
// // const authRoutes = require("./routes/authRoutes");
// // const issueRoutes = require("./routes/issueRoutes");
// // const commentRoutes = require("./routes/commentRoutes");
// // const activityRoutes = require("./routes/activityRoutes");
// // const dashboardRoutes = require("./routes/dashboardRoutes");

// // const app = express();
// // const PORT = process.env.PORT || 5000;

// // // Middleware
// // app.use(cors());
// // app.use(express.json());

// // // Health check route
// // app.get("/api/health", (req, res) => {
// //   res.status(200).json({
// //     success: true,
// //     message: "DevTrace API is running",
// //   });
// // });

// // // Authentication routes
// // app.use("/api/auth", authRoutes);

// // // Issue routes
// // app.use("/api/issues", issueRoutes);

// // // Comment routes
// // app.use("/api/comments", commentRoutes);

// // // Activity history routes
// // app.use("/api/activity", activityRoutes);

// // // Dashboard routes
// // app.use("/api/dashboard", dashboardRoutes);

// // // Connect to MongoDB and start the server
// // const startServer = async () => {
// //   await connectDB();

// //   app.listen(PORT, () => {
// //     console.log(`DevTrace server running on port ${PORT}`);
// //   });
// // };

// // startServer();

// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const issueRoutes = require("./routes/issueRoutes");
// const commentRoutes = require("./routes/commentRoutes");
// const activityRoutes = require("./routes/activityRoutes");
// const dashboardRoutes = require("./routes/dashboardRoutes");
// const triageRoutes = require("./routes/triageRoutes");

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Health check route
// app.get("/api/health", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "DevTrace API is running",
//   });
// });

// // Authentication routes
// app.use("/api/auth", authRoutes);

// // Issue routes
// app.use("/api/issues", issueRoutes);

// // Comment routes
// app.use("/api/comments", commentRoutes);

// // Activity history routes
// app.use("/api/activity", activityRoutes);

// // Dashboard routes
// app.use("/api/dashboard", dashboardRoutes);

// // Smart Triage routes
// app.use("/api/triage", triageRoutes);

// // Connect to MongoDB and start the server
// const startServer = async () => {
//   await connectDB();

//   app.listen(PORT, () => {
//     console.log(`DevTrace server running on port ${PORT}`);
//   });
// };

// startServer();


const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const issueRoutes = require("./routes/issueRoutes");
const commentRoutes = require("./routes/commentRoutes");
const activityRoutes = require("./routes/activityRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const triageRoutes = require("./routes/triageRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevTrace API is running",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Issue routes
app.use("/api/issues", issueRoutes);

// Comment routes
app.use("/api/comments", commentRoutes);

// Activity history routes
app.use("/api/activity", activityRoutes);

// Dashboard routes
app.use("/api/dashboard", dashboardRoutes);

// Smart Triage routes
app.use("/api/triage", triageRoutes);

// Connect to MongoDB and start the server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`DevTrace server running on port ${PORT}`);
  });
};

startServer();
