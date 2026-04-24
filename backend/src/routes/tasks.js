const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/auth');
const roleAuth = require('../middleware/role');
const {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
} = require('../controllers/taskController');

// All task routes require authentication
router.use(auth);

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks retrieved successfully
 *       401:
 *         description: Not authenticated
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 100
 *               description:
 *                 type: string
 *                 maxLength: 500
 *               status:
 *                 type: string
 *                 enum: [pending, in-progress, completed]
 *                 default: pending
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *                 default: medium
 *     responses:
 *       201:
 *         description: Task created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authenticated
 */
router
    .route('/')
    .get(getTasks)
    .post(
        [
            body('title')
                .notEmpty()
                .withMessage('Title is required')
                .isLength({ max: 100 })
                .withMessage('Title cannot exceed 100 characters'),
            body('description')
                .optional()
                .isLength({ max: 500 })
                .withMessage('Description cannot exceed 500 characters'),
            body('status')
                .optional()
                .isIn(['pending', 'in-progress', 'completed'])
                .withMessage('Invalid status'),
            body('priority')
                .optional()
                .isIn(['low', 'medium', 'high'])
                .withMessage('Invalid priority'),
        ],
        createTask
    );

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     summary: Get a task by ID
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Task retrieved successfully
 *       404:
 *         description: Task not found
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Access denied
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 100
 *               description:
 *                 type: string
 *                 maxLength: 500
 *               status:
 *                 type: string
 *                 enum: [pending, in-progress, completed]
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       404:
 *         description: Task not found
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Access denied
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *       404:
 *         description: Task not found
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Access denied
 */
router
    .route('/:id')
    .get(getTask)
    .put(
        [
            body('title')
                .optional()
                .isLength({ max: 100 })
                .withMessage('Title cannot exceed 100 characters'),
            body('description')
                .optional()
                .isLength({ max: 500 })
                .withMessage('Description cannot exceed 500 characters'),
            body('status')
                .optional()
                .isIn(['pending', 'in-progress', 'completed'])
                .withMessage('Invalid status'),
            body('priority')
                .optional()
                .isIn(['low', 'medium', 'high'])
                .withMessage('Invalid priority'),
        ],
        updateTask
    )
    .delete(deleteTask);

module.exports = router;