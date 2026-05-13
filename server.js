const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.static("public"));
app.use(express.json());

mongoose.connect("mongodb://Nihasha:crud123@ac-97tl3sn-shard-00-00.syvvrga.mongodb.net:27017,ac-97tl3sn-shard-00-01.syvvrga.mongodb.net:27017,ac-97tl3sn-shard-00-02.syvvrga.mongodb.net:27017/studentsDB?ssl=true&replicaSet=atlas-yzi7nw-shard-0&authSource=admin&appName=Cluster0")

.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const studentRoutes = require("./routes/studentRoutes");

app.use("/students", studentRoutes);

app.listen(5000, () => {
    console.log("Server started on port 5000");
});