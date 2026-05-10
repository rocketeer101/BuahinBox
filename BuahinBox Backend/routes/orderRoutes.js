const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// GET /api/orders
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT *
      FROM orders
      ORDER BY created_at DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Get Orders Error:", error);

    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
});

// POST /api/orders
router.post("/", async (req, res) => {
  try {
    const {
      full_name,
      phone,
      address,
      delivery_date,
      delivery_time,
      notes,
      total_price,
      status,
      payment_status,
      items,
    } = req.body;

    if (
      !full_name ||
      !phone ||
      !address ||
      !delivery_date ||
      !delivery_time ||
      total_price === undefined
    ) {
      return res.status(400).json({
        message: "Missing required order fields",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO orders (
        full_name,
        phone,
        address,
        delivery_date,
        delivery_time,
        notes,
        total_price,
        status,
        payment_status,
        items
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING *
      `,
      [
        full_name,
        phone,
        address,
        delivery_date,
        delivery_time,
        notes || null,
        total_price,
        status || "pending",
        payment_status || "unpaid",
        JSON.stringify(items || []),
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Create Order Error:", error);

    res.status(500).json({
      message: "Failed to create order",
    });
  }
});

// GET /api/orders/:id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM orders
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Get Order Error:", error);

    res.status(500).json({
      message: "Failed to fetch order",
    });
  }
});

// PUT /api/orders/:id
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { status, payment_status } = req.body;

    const result = await pool.query(
      `
      UPDATE orders
      SET
        status = COALESCE($1, status),
        payment_status = COALESCE($2, payment_status)
      WHERE id = $3
      RETURNING *
      `,
      [status, payment_status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update Order Error:", error);

    res.status(500).json({
      message: "Failed to update order",
    });
  }
});

// DELETE /api/orders/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM orders
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json({
      message: "Order deleted successfully",
    });
  } catch (error) {
    console.error("Delete Order Error:", error);

    res.status(500).json({
      message: "Failed to delete order",
    });
  }
});

module.exports = router;