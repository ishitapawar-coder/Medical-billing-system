import Category from "../models/category.js";

const addCategory = async (req, res) => {
  try {
    const { CategoryName, CategoryDescription } = req.body;

    if (!CategoryName) {
      return res
        .status(400)
        .json({ success: false, message: "Category name is required" });
    }

    const existingCategory = await Category.findOne({ CategoryName });
    if (existingCategory) {
      return res
        .status(400)
        .json({ success: false, message: "Category already exists" });
    }

    const newCategory = new Category({ CategoryName, CategoryDescription });
    await newCategory.save();

    res.status(201).json({
      success: true,
      message: "Category added successfully",
      category: newCategory,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { CategoryName, CategoryDescription } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { CategoryName, CategoryDescription },
      { returnDocument: "after" },
    );
    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export { addCategory, getCategories, updateCategory, deleteCategory };
