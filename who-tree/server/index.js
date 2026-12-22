const express = require("express");
const cors = require("cors");
const fs = require("fs");

const department = require("./controllers/department.controller.js");

const db = require("./models");
db.sequelize.sync();

const PORT = process.env.PORT || 3005;

const app = express();
app.use(express.json());
app.use(cors());

app.get("/employees", (req, res) => {});

app.get("/employees/:id", (req, res) => {});

app.post("/employees", async (req, res) => {});

app.put("/employees", async (req, res) => {});

app.delete("/employees", async (req, res) => {});


app.post("/departments", (req, res) => {department.create(req,res)});

app.get("/departments", (req, res) => {});

app.get("/jobs", (req, res) => {});

app.get("/locations", (req, res) => {});

app.listen(PORT, () => {
  console.log(`Server listening  on ${PORT}`);
});
