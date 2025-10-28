import jwt from "jsonwebtoken";
import User from "../models/users";
import bcrypt from "bcryptjs";

// export const registerService = async (
//     email: string, password: string, firstName: string, lastName: string, phoneNumber: string, role: string
// ) => {
//     try {
//         let user = await User.findOne({
//             email: email,
//         })
//         if (user) {
//             return ({
//                 message: "User is already exists!"
//             })
//         } else {
//             user = new User({
//                 email: email,
//                 password: password,
//                 firstName: firstName,
//                 lastName: lastName,
//                 phoneNumber: phoneNumber,
//                 role: "users"
//             });
//             await user.save();

//             const token = jwt.sign({ userId: user.id },
//                 process.env.JWT_SECRET_KEY as string,
//                 {
//                     expiresIn: '1d'
//                 }
//             )
//             return {
//                 token,
//                 user: {
//                     email: user.email,
//                     password: user.password,
//                     firstName: user.firstName,
//                     lastName: user.firstName,
//                     phoneNumber: user.phoneNumber,
//                     role: user.role,
//                 }
//             }

//         }
//     } catch (error) {
//         console.log(error);
//     }
// }
// export const loginService = async (email: string, password: string) => {
//     const user = await User.findOne({ email });
//     if (!user) {
//         return ({
//             message: "Invalid Credentials"
//         });
//     }
//     try {
//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) {
//             return ({
//                 message: "Invalid Credentials"
//             })
//         }
//         const token = jwt.sign({ userId: user.id, role: user.role },
//             process.env.JWT_SECRET_KEY as string,
//             {
//                 expiresIn: '1d'
//             }
//         )
//         return {
//             user: {
//                 email: user.email,
//                 firstName: user.firstName,
//                 lastName: user.lastName,
//                 role: user.role
//             },
//             token
//         }
//     } catch (error) {
//         console.log(error);
//         return null;
//     }
// }
export const fetchAllUserForAdminService = async (userId: string) => {
    try {
        const users = await User.find({ userId: userId }, "-password")
        return users;
    } catch (error) {
        console.log(error);
        return null;
    }
}
export const fetchCurrentUserService = async (userId: string) => {
    try {
        const user = await User.findById({ _id: userId }).select("-password")
        if (!user) {
            return {
                message: "User not found!"
            }
        }
        return user;
    } catch (error) {
        console.log(error);
        return null;
    }
}