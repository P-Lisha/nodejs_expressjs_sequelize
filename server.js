const express = require("express");
const { sequelize } = require("./src/models");
const studentRoutes = require("./src/routes/student.routes");

const app = express();
app.use(express.json());

app.use("/students", studentRoutes);

sequelize.authenticate().then(() => {
  console.log("Database connected...");
}).catch(err => console.error("DB error:", err));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
