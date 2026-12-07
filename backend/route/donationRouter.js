import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validateSchema from "../middleware/validateSchema.js";
import {
  getDonations,
  addDonation,
  getDonation,
  updateDonation,
  deleteDonation,
} from "../controller/DonationController.js";

const donationRouter = express.Router();

donationRouter.get("/", authMiddleware, roleMiddleware("admin", "member"), getDonations);
donationRouter.post(
  "/",
  authMiddleware,
  roleMiddleware("admin", "member"),
  validateSchema,
  addDonation
);
donationRouter.get("/:id", authMiddleware, roleMiddleware("admin", "member"), getDonation);
donationRouter.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  validateSchema,
  updateDonation
);
donationRouter.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteDonation);

export default donationRouter;
