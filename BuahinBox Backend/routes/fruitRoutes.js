const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// GET /api/fruits
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT *
      FROM fruits
      ORDER BY type, name
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Get Fruits Error:", error);

    res.status(500).json({
      message: "Failed to fetch fruits",
    });
  }
});

// POST /api/fruits
router.post("/", async (req, res) => {
  try {
    const { name, type, image_url } = req.body;

    if (!name || !type) {
      return res.status(400).json({
        message: "Name and type are required",
      });
    }

    if (!["premium", "standard"].includes(type)) {
      return res.status(400).json({
        message: "Fruit type must be premium or standard",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO fruits (name, type, image_url)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [name, type, image_url || null]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Create Fruit Error:", error);

    res.status(500).json({
      message: "Failed to create fruit",
    });
  }
});

// PUT /api/fruits/:id
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, type, image_url } = req.body;

    const result = await pool.query(
      `
      UPDATE fruits
      SET
        name = COALESCE($1, name),
        type = COALESCE($2, type),
        image_url = COALESCE($3, image_url)
      WHERE id = $4
      RETURNING *
      `,
      [name, type, image_url, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Fruit not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update Fruit Error:", error);

    res.status(500).json({
      message: "Failed to update fruit",
    });
  }
});

// DELETE /api/fruits/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM fruits
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Fruit not found",
      });
    }

    res.json({
      message: "Fruit deleted successfully",
    });
  } catch (error) {
    console.error("Delete Fruit Error:", error);

    res.status(500).json({
      message: "Failed to delete fruit",
    });
  }
});

module.exports = router;