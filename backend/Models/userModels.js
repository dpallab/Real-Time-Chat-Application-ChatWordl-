import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    fullname: {
        type: String,
        reuired: true
    },
    username: {
        type: String,
        reuired: true,
        unique: true
    },
    email: {
        type: String,
        reuired: true,
        unique: true
    },
    password: {
        type: String,
        reuired: true,
        minlength: 6,
    },
    gender: {
        type: String,
        reuired: true,
        enum: ["male", "female"]
    },
    profilepic: {
        type: String,
        reuired: true,
        default: "",
    }

}, { timestamps: true })

const User = mongoose.model("User", userSchema);

export default User


// import mongoose from "mongoose";

// const userSchema = mongoose.Schema({
//     fullname: {
//         type: String,
//         required: true
//     },
//     username: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     password: {
//         type: String,
//         required: true,
//         minlength: 6,
//     },
//     gender: {
//         type: String,
//         required: true,
//         enum: ["male", "female"]
//     },
//     profilepic: {
//         type: String,
//         default: "",
//     }
// }, { timestamps: true });

// const User = mongoose.model("User", userSchema);

// export default User;
