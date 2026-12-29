const mongoose = require("mongoose");
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        unique: true,
        required: true,
    },
    password:{
        type:String,
        required:true,
    },
    picture:{
        type:String,
        required:true,
        default: 'https://res.cloudinary.com/miz8dqqt/image/upload/t_media_lib_thumb/main-sample.jpg'
    }
});
//encrypt the password
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
})

//create and return the jwttoken
userSchema.methods.getJWTToken = function () {
      return jwt.sign({ id: this._id }, process.env.JWT_SECRET || "secret", {
       expiresIn: process.env.JWT_EXPIRY || "7d",
      })
}
//validate the password
userSchema.methods.isValidPassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}
const User = mongoose.model("User", userSchema);
module.exports = User;