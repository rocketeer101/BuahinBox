const express = require("express");
const pool = require("../config/db");

const router = express.Router();

/*
========================================
GET ALL PRODUCTS
GET /api/products
========================================
*/

router.get("/", async (req, res) => {
  try {

    const result = await pool.query(`
      SELECT *
      FROM products
      ORDER BY id DESC
    `);

    res.json(result.rows);

  } catch (error) {

    console.error("Get Products Error:", error);

    res.status(500).json({
      message: "Failed to fetch products",
    });
  }
});

/*
========================================
GET SINGLE PRODUCT
GET /api/products/:id
========================================
*/

router.get("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM products
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(result.rows[0]);

  } catch (error) {

    console.error("Get Product Error:", error);

    res.status(500).json({
      message: "Failed to fetch product",
    });
  }
});

/*
========================================
CREATE PRODUCT
POST /api/products
========================================
*/

router.post("/", async (req, res) => {
  try {

    const {
      name,
      description,
      category,
      price,
      premium_limit,
      standard_limit,
      image_url,
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO products (
        name,
        description,
        category,
        price,
        premium_limit,
        standard_limit,
        image_url
      )
      VALUES (
        $1,$2,$3,$4,$5,$6,$7
      )
      RETURNING *
      `,
      [
        name,
        description,
        category,
        price,
        premium_limit,
        standard_limit,
        image_url,
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {

    console.error("Create Product Error:", error);

    res.status(500).json({
      message: "Failed to create product",
    });
  }
});

/*
========================================
UPDATE PRODUCT
PUT /api/products/:id
========================================
*/

router.put("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    const {
      name,
      description,
      category,
      price,
      premium_limit,
      standard_limit,
      image_url,
    } = req.body;

    const result = await pool.query(
      `
      UPDATE products
      SET
        name = COALESCE($1, name),
        description = COALESCE($2, description),
        category = COALESCE($3, category),
        price = COALESCE($4, price),
        premium_limit = COALESCE($5, premium_limit),
        standard_limit = COALESCE($6, standard_limit),
        image_url = COALESCE($7, image_url)
      WHERE id = $8
      RETURNING *
      `,
      [
        name,
        description,
        category,
        price,
        premium_limit,
        standard_limit,
        image_url,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(result.rows[0]);

  } catch (error) {

    console.error("Update Product Error:", error);

    res.status(500).json({
      message: "Failed to update product",
    });
  }
});

/*
========================================
DELETE PRODUCT
DELETE /api/products/:id
========================================
*/

router.delete("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM products
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product deleted successfully",
    });

  } catch (error) {

    console.error("Delete Product Error:", error);

    res.status(500).json({
      message: "Failed to delete product",
    });
  }
});

module.exports = router;