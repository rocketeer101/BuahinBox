const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// GET /api/cart
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT *
      FROM cart_items
      ORDER BY created_at DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Get Cart Error:", error);

    res.status(500).json({
      message: "Failed to fetch cart items",
    });
  }
});

// POST /api/cart
router.post("/", async (req, res) => {
  try {
    const {
      product_id,
      product_name,
      product_price,
      quantity,
      selected_premium_fruits,
      selected_standard_fruits,
    } = req.body;

    if (!product_id || !product_name || !product_price) {
      return res.status(400).json({
        message: "Product ID, name, and price are required",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO cart_items (
        product_id,
        product_name,
        product_price,
        quantity,
        selected_premium_fruits,
        selected_standard_fruits
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
      `,
      [
        product_id,
        product_name,
        product_price,
        quantity || 1,
        selected_premium_fruits || [],
        selected_standard_fruits || [],
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Add Cart Error:", error);

    res.status(500).json({
      message: "Failed to add item to cart",
    });
  }
});

// PUT /api/cart/:id
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      quantity,
      selected_premium_fruits,
      selected_standard_fruits,
    } = req.body;

    const result = await pool.query(
      `
      UPDATE cart_items
      SET
        quantity = COALESCE($1, quantity),
        selected_premium_fruits = COALESCE($2, selected_premium_fruits),
        selected_standard_fruits = COALESCE($3, selected_standard_fruits)
      WHERE id = $4
      RETURNING *
      `,
      [
        quantity,
        selected_premium_fruits,
        selected_standard_fruits,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update Cart Error:", error);

    res.status(500).json({
      message: "Failed to update cart item",
    });
  }
});

// DELETE /api/cart/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM cart_items
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.json({
      message: "Cart item deleted successfully",
    });
  } catch (error) {
    console.error("Delete Cart Error:", error);

    res.status(500).json({
      message: "Failed to delete cart item",
    });
  }
});

module.exports = router;