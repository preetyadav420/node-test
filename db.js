const {Sequelize} = require("sequelize");

const sequelize = new Sequelize("db_name", "username", "password", {
    host: "localhost",
    dialect: "postgres"
});

module.exports = sequelize;