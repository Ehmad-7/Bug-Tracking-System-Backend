require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
const dbConnection = require("./config/dbConnection");
const auth = require("./routes/auth");
const user = require("./routes/user");
const refresh = require("./routes/refresh");
const project = require("./routes/project");
const assignUser = require("./routes/assignUser");
const bug = require("./routes/bug");

const PORT = process.env.PORT;
dbConnection();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use("/auth", auth);
app.use("/refresh", refresh);
app.use("/users", user);
app.use("/projects", project);
app.use("/assignUser", assignUser);
app.use("/bugs", bug);

mongoose.connection.once("open", () => {
  console.log("Connected to DB");
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
});
