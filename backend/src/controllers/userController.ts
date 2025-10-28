import { validationResult } from "express-validator";
import { fetchAllUserForAdminService, fetchCurrentUserService } from "../services/userService";
import { Request, Response } from "express"
import User from "../models/users";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import removeAccents from "remove-accents";

export const registerController = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ message: errors.array() })
    }
    try {
        let user = await User.findOne({
            email: req.body.email,
        })
        if (user) {
            res.status(400).json({ message: "User already exists!" });
        } else {
            user = new User(req.body)
            await user.save();

            const token = jwt.sign({ userId: user.id },
                process.env.JWT_SECRET_KEY as string,
                {
                    expiresIn: '1d'
                }
            )
            res.cookie("auth_token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 86400000
            })
            res.status(201).json({ message: "User registered OK!" })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const loginController = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ message: errors.array() })
    }
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            res.status(400).json({ message: "Invalid Credentials" });
        } else {
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                res.status(400).json({ message: "Invalid Credential" });
            } else {
                const token = jwt.sign({ userId: user.id, role: user.role },
                    process.env.JWT_SECRET_KEY as string,
                    {
                        expiresIn: '1d'
                    }
                )
                res.cookie("auth_token", token, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    maxAge: 86400000
                })
                res.status(200).json({
                    user: user,
                    role: user.role,
                    userId: token
                })
            }

        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erorr from server!" })
    }
}
export const validateToken = async (req: Request, res: Response) => {
    res.status(200).send({ userId: req.userId });
}
export const logOutController = async (req: Request, res: Response) => {
    try {
        res.cookie("auth_token", "", {
            expires: new Date(0)
        })
        res.status(200).json({ message: "Log-out Successed!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Erorr from server!" })
    }
}
export const authRolesController = (req: Request, res: Response) => {
    try {
        res.status(200).json({ message: "Admin" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchAllUserForAdminController = async (req: Request, res: Response) => {
    try {
        const id = req.params.userId
        const users = await fetchAllUserForAdminService(id)
        res.json(users)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchCurrentUserController = async (req: Request, res: Response) => {
    try {
        const id = req.userId.toString();
        const user = await fetchCurrentUserService(id)
        res.status(200).json(user)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const changeRoleUserController = async (req: Request, res: Response) => {
    const id = req.params.id;
    const { role } = req.body;
    try {
        const user = await User.findByIdAndUpdate(
            id,
            {
                role: role
            },
            {
                new: true
            }
        );
        if (!user) {
            res.status(404).json({ message: "User Not Found!" });
        }
        res.status(201).json(user);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const searchUserByNameForAdmin = async (req: Request, res: Response) => {
    const { name } = req.params;
    try {
        // Tách chuỗi name thành mảng từ
        const nameParts = name.split(' ');

        let query: any = {};

        if (nameParts.length === 1) {
            // Nếu chỉ có 1 từ, tìm kiếm theo firstName hoặc lastName
            query = {
                $or: [
                    { firstName: { $regex: new RegExp(nameParts[0], 'i') } },
                    { lastName: { $regex: new RegExp(nameParts[0], 'i') } },
                ]
            };
        } else {
            // Nếu có nhiều hơn 1 từ, tìm kiếm theo firstName và lastName
            const firstName = nameParts[0];  // Từ đầu tiên là firstName
            const lastName = nameParts[nameParts.length - 1];  // Từ cuối cùng là lastName

            query = {
                $and: [
                    { firstName: { $regex: new RegExp(firstName, 'i') } },
                    { lastName: { $regex: new RegExp(lastName, 'i') } },
                ]
            };
        }

        const users = await User.find(query);
        res.status(200).json(users);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" });
    }
}
