const Category = require("../models/Category");

const defaultCategories = [
    { name: "Fire Emergency", icon: "🔥", color: "#ef4444" },
    { name: "Road Accident", icon: "🚗", color: "#f97316" },
    { name: "Crime", icon: "🚨", color: "#dc2626" },
    { name: "Natural Disaster", icon: "🌪️", color: "#eab308" },
    { name: "Medical Emergency", icon: "🚑", color: "#3b82f6" },
    { name: "Traffic & Road Hazard", icon: "🚦", color: "#8b5cf6" },
    { name: "Other", icon: "⚠️", color: "#64748b" }
];

// Create Category
const createCategory = async (req, res) => {
    try {
        const { name, icon, color } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        const existingCategory = await Category.findOne({ name });

        if (existingCategory) {
            return res.status(400).json({
                success: false,
                message: "Category already exists"
            });
        }

        const category = await Category.create({
            name,
            icon,
            color
        });

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: category
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Categories (Ensures 'Other' and default categories exist)
const getCategories = async (req, res) => {
    try {
        let categories = await Category.find().sort({ createdAt: 1 });

        if (categories.length === 0) {
            await Category.insertMany(defaultCategories);
            categories = await Category.find().sort({ createdAt: 1 });
        } else {
            const hasOther = categories.some((c) => c.name.toLowerCase().includes("other"));
            if (!hasOther) {
                await Category.create({ name: "Other", icon: "⚠️", color: "#64748b" });
                categories = await Category.find().sort({ createdAt: 1 });
            }
        }

        res.status(200).json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Category
const updateCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: category
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Category
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory
};