// import User from "../Models/userModels.js";

// export const userRegister=async(req,res)=>{
//     try {
//         const {fullname,username,gender, password,email}=req.body
//        const user = await User.findOne({email:email})
//        if(user)
//        {
//         res.status(400).json({ "message": "Email already exists!!" });
//        }
//        const hashPassword= bcryptjs.hashSync(password,10);
//        const profileBoy= profilepic || `https://avatar.iran.liara.run/public/boy?username=${username}`
//        const profileGirl= profilepic || `https://avatar.iran.liara.run/public/girl?username=${username}`
//        const newUser= new User({
//         fullname,
//         username,
//         email,
//         password:hashPassword,
//         profilepic: gender === 'male'? profileBoy :profileGirl
//        })
//        if(newUser)
//        {
//         await newUser.save();
//        }
//        else{
//         res.status(400).json({"message":"Invalid User Data"})
//        }
//     res.status(200).json({ "message": "Registration Successfull" });
//     } catch (error) {
//         res.status(400).json({ "The error is:- ": error });
//     }
// }




import bcryptjs from "bcryptjs";
import User from "../Models/userModels.js";
// import jwt from "jsonwebtoken";
import jwToken from "../utils/jwtwebToken.js";


// For Register
export const userRegister = async (req, res) => {
    try {
        const { fullname, username, gender, password, email, profilepic } = req.body;

        // check if user already exists
        const user = await User.findOne({ $or: [{ email }, { username }] });
        if (user) {
            return res.status(400).json({ message: "Email or Username already exists!!" });
        }

        // hash password
        const hashPassword = bcryptjs.hashSync(password, 10);

        // default profile pics
        const profileBoy = profilepic || `https://avatar.iran.liara.run/public/boy?username=${username}`;
        const profileGirl = profilepic || `https://avatar.iran.liara.run/public/girl?username=${username}`;

        // create new user
        const newUser = new User({
            fullname,
            username,
            email,
            password: hashPassword,
            gender,
            profilepic: gender === 'male' ? profileBoy : profileGirl
        });

        if (newUser) {
            await newUser.save();
            jwToken(newUser._id, res)
        }
        else {
            res.status(400).json({ "message": "Invalid User Data" })
        }

        res.status(200).json({
            _id: newUser._id,
            fullname: newUser.fullname,
            username: newUser.username,
            email: newUser.email,
            gender: newUser.gender,
            profilepic: newUser.profilepic,
            message: "Registration Successful"
        })
        // res.status(201).json({ message: "Registration Successful" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};


// For Login
export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email: email });
        if (!existingUser) {
            return res.status(400).json({ "message": "User not found" });
        }

        const isPasswordCorrect = await bcryptjs.compareSync(password, existingUser.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ "message": "Invalid password" });
        }
        jwToken(existingUser._id, res)
        res.status(200).json({
            _id: existingUser._id,
            fullname: existingUser.fullname,
            username: existingUser.username,
            email: existingUser.email,
            gender: existingUser.gender,
            profilepic: existingUser.profilepic,
            message: "Successfully login"
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}


// For Logout
export const userLogout = async (req, res) => {
    try {
        res.cookie("jwt", '', {
            maxAge: 0
        })
        res.status(200).json({ "message": "Logout completed" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}