const { signup, register, login } = require('../Controllers/AuthController');
const router = require('express').Router();

router.post('/signup', signup);
router.post('/register', register);
router.post('/login', login);

module.exports = router;
