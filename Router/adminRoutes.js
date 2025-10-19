const express = require('express')
const router=express.Router()

const adminController=require('../Controller/adminController');

const authController=require('../Controller/authController');
const authenticateMiddleWare=require('../Middleware/authenticateMiddleware');
const {verifyAdmin}=authenticateMiddleWare;
const {adminRegister,adminLogin,adminChangePass}=authController;
const {allStudents,addStudents,viewStudents,feeDetails,addBus,addRoute,addStop,editStudentInfo}=adminController;
router.post('/register',adminRegister);
router.post('/login',adminLogin);
router.get('/allStudents',verifyAdmin,allStudents);
router.post('/addStudents',verifyAdmin,addStudents);
router.patch('/editStudentInfo/:id',verifyAdmin,editStudentInfo);
router.post('/changePass/:id',verifyAdmin,adminChangePass)
router.get('/viewStudents/:id',verifyAdmin,viewStudents);
router.get('/feeDetails/:id',verifyAdmin,feeDetails);
router.post('/addBus/',verifyAdmin,addBus)
router.post('/addRoute',verifyAdmin,addRoute);
router.post('/addStop',verifyAdmin,addStop);
module.exports = router;