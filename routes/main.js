import express from "express";
import { index, testQuery } from "../controller/main.controller.js";
const router = express.Router();

// Define a simple route
router
	.get("/", index)

	// example for route to get GET requests with query parameters
	// curl -X GET "http://localhost:3000/api/example2?name=John&age=30"
	.get("/api/example2", testQuery)

	// curl -X POST http://localhost:3000/api/example -H "Content-Type: application/json" -d '{"key": "value"}'
	// Example route to handle POST requests
	.post("/api/example", (req, res) => {
		const data = req.body; // Access the JSON payload
		winston.info("Received data:", data);
		res.json({ message: "Data received successfully", data });
	});

export default router;