import express from "express";
import { getList } from "../controllers/getList.controller.js";
import { createList } from "../controllers/createListing.controller.js";
import { authMiddleware } from "redis-jwt-auth";

const router = express.Router();

router.get("/listings", getList);
router.post("/create", authMiddleware({ require: true }), createList);

export default router;