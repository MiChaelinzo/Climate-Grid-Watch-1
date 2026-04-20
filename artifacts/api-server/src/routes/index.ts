import { Router, type IRouter } from "express";
import climateEnergyRouter from "./climate-energy";
import healthRouter from "./health";

const router: IRouter = Router();

router.use(healthRouter);
router.use(climateEnergyRouter);

export default router;
