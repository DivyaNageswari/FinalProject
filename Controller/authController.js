const { prisma } = require('../utils/dbConnector');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// ------------------ Admin Register ------------------
exports.adminRegister = async (req, res) => {
  const { name, registerno, role, pass } = req.body;
  try {
    const hashPassword = await bcrypt.hash(pass, 10);
    const UserData = await prisma.users.create({
      data: {
        name,
        registerno,
        role,
        pass: hashPassword
      }
    });
    res.status(201).send({ message: 'created admin', status: true, data: UserData });
  } catch (err) {
    res.status(400).send({ message: err, status: false });
  }
};

// ------------------ Admin Login ------------------
exports.adminLogin = async (req, res) => {
  const { registerno, pass } = req.body;
  try {
    const validUser = await prisma.users.findFirst({
      where: { registerno: registerno, role: 'admin' }
    });

    if (!validUser) return res.status(400).send({ message: `User doesn't exist` });

    const validPass = await bcrypt.compare(pass, validUser.pass);
    if (!validPass) return res.status(400).send({ message: `Wrong Password` });

    const token = jwt.sign(
      { id: validUser.id, registerno: registerno, role: 'admin' },
      process.env.JWT_SECRET_TOKEN,
      { expiresIn: '6h' }
    );

    res.status(200).send({ message: `Login Successfully`, token: token });
  } catch (err) {
   
  console.error(err); // log full error in server
  res.status(400).send({ status: false, message: err.message || err });
}

  }
;

// ------------------ User Register ------------------
exports.userRegister = async (req, res) => {
  const { name, registerno, pass } = req.body;
  try {
    const hashPassword = await bcrypt.hash(pass, 10);
    const UserData = await prisma.users.create({
      data: { name, registerno, pass: hashPassword, role: 'user' }
    });
    res.status(201).send({ status: true, data: UserData });
  } catch (err) {
    res.status(400).send({ status: false, message: err });
  }
};

// ------------------ User Login ------------------
exports.userLogin = async (req, res) => {
  console.log(req.body);
  res.status(200).send({ status: true });
};

// ------------------ Admin Change Password ------------------
exports.adminChangePass = async (req, res) => {
  const adminId = req.params.id;
  const { newPass } = req.body;

  try {
    const hashPassword = await bcrypt.hash(newPass, 10);
    const updateData = await prisma.users.update({
      where: { id: adminId }, // ensure adminId is string (ObjectId)
      data: { pass: hashPassword }
    });
    res.status(200).send({ status: true, data: updateData });
  } catch (err) {
    res.status(400).send({ status: false, message: err });
  }
};

// ------------------ Verify Admin Middleware ------------------
exports.verifyAdmin = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).send({ message: 'Authorization Failed' });

  try {
    const tokenData = jwt.verify(authHeader, process.env.JWT_SECRET_TOKEN);
    if (tokenData.role !== 'admin') return res.status(403).send({ message: 'Access Denied' });
    next();
  } catch (err) {
    return res.status(403).send({ message: 'Invalid Token' });
  }
};
