import { Router } from "express";
const router = Router();
import resources from "../schemas/resources";
import actions from "../schemas/actions";

// localhost:3000/schemas
router.get("/", (req, res) => {
  res.json({
    resources: Object.entries(resources).map(([name, r]) => ({
      name,
      description: r.description,
      schema: r.schema,
    })),
    actions: Object.entries(actions).map(([name, a]) => ({
      name,
      description: a.description,
      input_schema: a.input_schema,
    })),
  });
});

export default router;
