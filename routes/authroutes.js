const express = require('express')
const {body} = require('express-validator')
const router = express.Router();
const authcontroller = require('../controllers/authcontroller')
const authmiddleware = require('../middleware/authmiddleware')

const signupvalidation = [
    body('name').trim().notEmpty().withMessage('name is required'),
    body('email').isEmail().withMessage('provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')


];

const loginValidation = [
  body('email').isEmail().withMessage('Provide a valid email'),
  body('password').notEmpty().withMessage('Password required')
];

router.post('/signup' , signupvalidation, authcontroller.js)
router.post('/login' , loginValidation , authcontroller.js)


router.get('./profile' , authmiddleware , authcontroller.getprofile)

module.exports = router ;