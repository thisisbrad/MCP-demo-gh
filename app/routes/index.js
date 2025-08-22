import { Router } from "express";
const router = Router();

import schemaRoutes from "./schemaRoutes";

router.use("schemas", schemaRoutes);

export default router;
