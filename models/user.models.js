import mongoose, {Schema} from "mongoose";
import jwt from "jsonwebtoken"; // for generating json web tokens to authenticate users
import bcrypt from "bcrypt"; // for hashing passwords before storing in database
const userSchema = new Schema({
    username:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true, // remove whitespace
        index: true // for faster search
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true, // remove whitespace
    },
    fullName:{
        type: String,
        required: true,
        trim: true, // remove whitespace
        index: true // for faster search
    },
    avatar:{
        type: String, // cloudinary url
        required: true,
        },
    coverImage:{
        type: String,
       }, 
    watchHistory: [{
        type: Schema.Types.ObjectId,
        ref: "Video",
    }],
    password:{
        type: String,
        required: [true,"Password is required"],
    }  ,
    refreshToken: {
        type: String,
    } 
}, {timestamps: true});

userSchema.pre("save", async function(){ // synchronous function to hash password before saving user document
    if(!this.isModified("password")) return ; // if password is not modified, skip hashing
    this.password = await bcrypt.hash(this.password, 10); // hashing password with salt rounds of 10
    
})
userSchema.methods.isPasswordCorrect = async function(password){  // custom method to compare password
    return await bcrypt.compare(password, this.password); // comparing hashed password with plain text password 
    // this.password is the hashed password  and password is the plain text password
}
userSchema.methods.generateAccessToken = function(){
   return jwt.sign( // generating json web token
        {
            _id: this._id,
            email: this.email,
            username: this.username,
            fullName: this.fullName,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
        }
    )
 } // custom method to generate access token

 userSchema.methods.generateRefreshToken = function(){
    return jwt.sign( {
        _id: this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,{
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    })

 } // custom method to generate refresh token
export const User = mongoose.model("User",  userSchema);