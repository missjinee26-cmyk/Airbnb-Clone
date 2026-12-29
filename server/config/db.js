const mongoose = require('mongoose');
const connectWithDB = () => {
    mongoose.set('strictQuery', false);
    mongoose.connect(process.env.DB_URL)
        .then(() => console.log('DB connected successfully'))
        .catch((err) => {
            console.log('Db is failed');
            console.log(err.message);
        });
};
module.exports = connectWithDB;