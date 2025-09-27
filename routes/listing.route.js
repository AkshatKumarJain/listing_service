import express from "express";
import { getList } from "../controllers/getList.controller.js";
import { createList, deleteListing } from "../controllers/createListing.controller.js";
import { authMiddleware } from "redis-jwt-auth";

const router = express.Router();

router.get("/listings", getList);
router.post("/create", authMiddleware({ require: true }), createList);
router.delete("/delete", authMiddleware({ require: true }) ,deleteListing);

export default router;