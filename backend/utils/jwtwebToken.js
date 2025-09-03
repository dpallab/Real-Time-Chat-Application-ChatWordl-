// import jwt from "jsonwebtoken";

// const jwToken= (userId,res)=>{
//     const token= jwt.sign({userId},process.env.SECRET_JWT,{
//         expiresIn:'30d'
//     })
//     res.cookie('jwt',token,{
//         maxAge:30*24*60*60*1000,
//         httpOnly:true,
//         sameSite:"strict",
//         secure:process.env.SECURE !== "devlopment"
//     })
// }

// export default jwToken


import jwt from "jsonwebtoken";

const jwToken = (userId, res) => {
    const token = jwt.sign({ userId }, 'pallab', {
        expiresIn: "30d",
    });

    res.cookie("jwt", token, {
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV !== "development",
    });
};

export default jwToken
