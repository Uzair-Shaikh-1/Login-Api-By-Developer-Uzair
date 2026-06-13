
const express = require("express")
const router = express.Router()
const { login, dashboard } = require("../controllers/main")

const authenticationMiddlewear = require("../middleware/auth")



/**
 * @openapi
 * components:
 *   schemas:
 *     AuthRequest:
 *       type: object
 *       required:
 *         - username
 *         - password
 *       properties:
 *         username:
 *           type: string
 *           example: "john_doe"
 *         password:
 *           type: string
 *           example: "mypassword123"
 *
 *     DashboardResponse:
 *       type: object
 *       properties:
 *         msg:
 *           type: string
 *           example: "Welcome to dashboard"
 *         user:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *             username:
 *               type: string
 */

/**
 * @openapi
 * /api/v1/login:
 *   post:
 *     tags:
 *       - JWT Api
 *     summary: Login user and generate token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AuthRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Invalid credentials
 */

router.route("/login").post(login)
/**
 * @openapi
 * /api/v1/dashboard:
 *   get:
 *     tags:
 *       - JWT Api
 *     summary: Fetch dashboard data
 *     description: Pass JWT token as query parameter
 *     parameters:
 *       - in: query
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: JWT token
 *     responses:
 *       200:
 *         description: Dashboard data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       401:
 *         description: Unauthorized
 */



router.route("/dashboard").get(authenticationMiddlewear, dashboard)

module.exports = router