import { categories } from "../data/categories.data";

export const CategoryModel = {
    findAll: () => {
        return categories;
    },

    findById: (id) => {
        return categories.find((c) => c.id === id);
    },
    create: (newCategory) => {
        const id = categories.length + 1;
        const categoryWithId = { id, ...newCategory };
        categories.push(categoryWithId);
        return categoryWithId;
    },

    update: (id, updatedFields) => {
        const index = categories.findIndex((c) => c.id === id);
        if (index === -1) return null;

        categories[index] = { ...categories[index], ...updatedFields };
        return categories[index];
    },

    delete: (id) => {
        const index = categories.findIndex((c) => c.id === id);
        if (index === -1) return false;
        categories.splice(index, 1);
        return true;
    }
};