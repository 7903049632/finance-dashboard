const router = require("express").Router();

const authRoutes = require("./auth.routes");
const recordRoutes = require("./record.routes");
const dashboardRoutes = require("./dashboard.routes");

console.log("authRoutes:", typeof authRoutes);
console.log("recordRoutes:", typeof recordRoutes);
console.log("dashboardRoutes:", typeof dashboardRoutes);

router.use("/auth", authRoutes);
router.use("/records", recordRoutes);
router.use("/dashboard", dashboardRoutes);

module.exports = router;