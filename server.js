require("dotenv").config();
const ConnectDB = require("./config/db");

const app = require("./app");

ConnectDB();

let PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
  console.log("Server is running");
});
