import { Request, Response } from "express"
import { CategoryType } from "../shared/types";
import Category from "../models/category";
import { addCategoryService } from "../services/categoryService";

export const addCategory = async (req: Request, res: Response) => {
    try {
        const category = await addCategoryService(req.body);

        res.status(201).json(category);
    } catch (error) {
        console.log(error);
        res.status(500).json()
    }
}
export const editCategory = async (req: Request, res: Response) => {
    const id = req.params.id;
    try {
        const { name } = req.body;
        const category = await Category.findByIdAndUpdate(
            {
                _id: id
            },
            {
                name: name
            },
            {
                new: true
            }
        )
        if (!category) {
            res.status(404).json({ message: "Category Not Found!" })
        }
        await category?.save();
        res.status(201).json(category)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const deleteCatgory = async (req: Request, res: Response) => {
    const id = req.params.id;
    try {
        const category = await Category.findByIdAndDelete({ _id: id })
        res.status(200).json({ message: "Delete success!" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetAllCategoryForAdmin = async (req: Request, res: Response) => {
    try {
        const categories = await Category.find({});
        if (!categories) {
            res.status(404).json({ message: "Category Not Found!" })
        }
        res.status(200).json(categories);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}