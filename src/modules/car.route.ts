import { Router } from "express";
import { carController } from "./car.controller";

const router =Router()
router.post("/",carController.createcar)
router.get("/",carController.getcar)
router.get("/:id",carController.signleget)
router.put("/:id",carController.createput)
router.delete("/:id",carController.cardelete)
export const carRouter={
    router
}