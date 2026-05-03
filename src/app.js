const express = require("express");
const ProductModel = require("./models/product.model");

const app = express();

app.use(express.json());

// creation in db
app.post("/create-product", async (req, res) => {
  try {
    let { name, price, description, category, stock } = req.body;

    if (!price || !name || !description || !category || !stock) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    let newProduct = await ProductModel.create({
      name,
      price,
      description,
      category,
      stock,
    });

    return res.status(201).json({
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

// read all product from db
app.get("/product", async (req, res) => {
  let product = await ProductModel.find();

  return res.status(200).json({
    message: "Product fetched successfully",
    product,
  });
});


// get single product by id
app.get("/product/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const product = await ProductModel.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product fetched successfully",
      product,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});
//update in db
app.put("/product/update/:id", async (req, res) => {
  try {
    let { name, price, description, category, stock } = req.body;

    if (!price || !name || !description || !category || !stock) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    let { id } = req.params;
    // console.log(id);

    let updateProduct = await ProductModel.findByIdAndUpdate(
      id,
      {
        name,
        price,
        description,
        category,
        stock,
      },
      {
        new: true,
      },
    );

    return res.status(200).json({
      message: " Proudct updated",
      updateProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

//delete in db
app.delete("/product/delete/:id", async (req, res) => {
  try {
    let { id } = req.params;

    await ProductModel.findByIdAndDelete(id);

    res.status(200).json({
      message: "Product deleted Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

module.exports = app;
