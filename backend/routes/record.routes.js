const router = require("express").Router();
const controller = require("../controllers/record.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

router.post("/", auth, role("Admin"), controller.create);
router.get("/", auth, role("Admin", "Analyst"), controller.getAll);
router.put("/:id", auth, role("Admin"), controller.update);
router.delete("/:id", auth, role("Admin"), controller.delete);

module.exports = router;