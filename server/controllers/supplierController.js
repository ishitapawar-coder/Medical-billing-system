import Supplier from "../models/supplier.js";
import Product from "../models/product.js";

export const addSupplier = async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.status(201).json({ success: true, supplier });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.status(200).json({ success: true, suppliers });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
    });
    res.status(200).json({ success: true, supplier });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteSupplier = async (req, res) => {
  try {
    const productCount = await Product.countDocuments({
      supplier: req.params.id,
    });
    if (productCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete supplier — ${productCount} product${productCount > 1 ? "s are" : " is"} assigned to this supplier. Please reassign or delete those products first.`,
      });
    }
    await Supplier.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Supplier deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
