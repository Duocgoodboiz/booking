import Category from "../models/category";
import { CategoryType } from "../shared/types";

export const addCategoryService = async (newCate: CategoryType) => {
    try {
        const category = new Category({ name: newCate.name });
        await category.save();
        return (category)
    } catch (error) {
        console.log(error);
        return {
            message: "Error create category!"
        }
    }
}