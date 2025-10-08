const sequelize = require("./db");
const {DataTypes} = require("sequelize");

const Customer = sequelize.define("Customer",{
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Customer;