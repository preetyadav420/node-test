const express = require("express");
const sequelize = require("./db");

const app = express();



app.use("/api",require("./Router"));

(async () => {
  try {
    // await sequelize.authenticate();
    // await sequelize.sync();

    console.log('database succesfully connected with models');

    app.listen(5000,() => {
    console.log("app listening on port: ",5000);
})
  } catch (err) {
    console.error('Error starting server:', err);
  }
})();
