const express = require("express");
const cookieParser = require("cookie-parser");

const routes = require("./routes/userRoutes");
const loginRoutes = require("./routes/loginRoutes");
const homeRoutes = require("./routes/homeRotes");
const logger = require("./Middleware/logger");

const app = express();
const PORT = 3000;

// Middleware
app.use(cookieParser());
app.use(express.json());
app.use(logger);

// Routes
app.use("/", homeRoutes);
app.use("/", routes);
app.use("/", loginRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
