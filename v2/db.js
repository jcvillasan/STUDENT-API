const { Sequelize } = require("sequelize");
const orm = new Sequelize({
    dialect:"sqlite",
    host: "./SchoolDB.db"
})

const connectDB = async () => {
    orm.sync();
    await orm.authenticate();
    console.log("connected to DB");
}

module.exports = { orm, connectDB };