
const express = require('express');
const router = express.Router();

const {
    getUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');

// GET all users
router.get('/', getUsers);

// GET one user
router.get('/:id', getUserById);

// POST - Add user
router.post('/', addUser);

// PUT - Update user
router.put('/:id', updateUser);

// DELETE - Delete user
router.delete('/:id', deleteUser);

module.exports = router;
