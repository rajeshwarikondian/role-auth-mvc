const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const handleStudSignup = async (req, res) => {
  try {
    if (req.body === undefined)
      return res
        .status(400)
        .json({ status: false, message: "provide input values" });
    const { name, age, password, email } = req.body;

    if (!name || !password || !age || !email) {
      return res
        .status(400)
        .json({ status: false, message: "porvide all input fields" });
    }
    const studentArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../student.json"), "utf-8")
    );
    const isStudent = studentArr.find((s) => s.email == email);

    if (isStudent) {
      return res.status(409).json({
        status: false,
        message: "student with this email already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    studentArr.push({ ...req.body, password: hashPassword });

    fs.writeFileSync(
      path.join(__dirname, "../student.json"),
      JSON.stringify(studentArr)
    );

    return res.status(201).json({ status: true, message: "Signup successful" });
  } catch (error) {
    return res.status(500).json({ message: "server side error" });
  }
};
const handleStudLogin = async (req, res) => {
  try {
    if (req.body === undefined)
      return res
        .status(400)
        .json({ status: false, message: "provide input values" });
    const { password, email } = req.body;
    if (!password || !email) {
      return res
        .status(400)
        .json({ status: false, message: "porvide all input fields" });
    }
    const studentArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../student.json"), "utf-8")
    );
    const isStudent = studentArr.find((s) => s.email == email);
    if (!isStudent) {
      return res.status(400).json({ status: false, message: "invalid email" });
    }
    let isMatched = await bcrypt.compare(password, isStudent.password);
    if (!isMatched) {
      return res
        .status(400)
        .json({ status: false, message: "invalid password" });
    }
    const payload = { email: isStudent.email, role: "Student" };
    const token = jwt.sign(payload, "1234", { expiresIn: "1d" });
    return res
      .status(201)
      .json({ status: true, message: "login successfull", token });
  } catch (error) {
    return res.status(500).json({ message: "server side error" });
  }
};

const sendStudDetails = (req, res) => {
  const email = req.user.email;
  try {
    const studentArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../student.json"), "utf-8")
    );
    const isStudent = studentArr.find((s) => s.email == email);
    if (!isStudent) {
      return res
        .status(401)
        .json({ status: false, message: "your account has been deleted" });
    }
    delete isStudent.password;
    return res.status(200).json({ status: true, data: isStudent });
  } catch (error) {
    return res
      .status(500)
      .json({ status: false, message: "your account has been deleted" });
  }
};
const handleStudDeleteAcc = (req, res) => {
  const email = req.user.email;
  try {
    let studentArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../student.json"), "utf-8")
    );
    studentArr = studentArr.filter((s) => s.email != email);
    fs.writeFileSync(
      path.join(__dirname, "../student.json"),
      JSON.stringify(studentArr)
    );
    return res.sendStatus(204);
  } catch (error) {
    return res.status(500).json({ message: "server side error" });
  }
};
const handleUpdatePass = async (req, res) => {
  // const email = req.user.email
  const { email } = req.user;
  const { password, newPassword } = req.body;
  try {
    if (req.body === undefined)
      return res
        .status(400)
        .json({ status: false, message: "provide input values" });
    if (!password || !newPassword) {
      return res
        .status(400)
        .json({ status: false, message: "porvide all input fields" });
    }
    const studentArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../student.json"), "utf-8")
    );
    const isStudent = studentArr.find((s) => s.email == email);
    if (!isStudent) {
      return res
        .status(401)
        .json({ status: false, message: "your account has been deleted" });
    }
    const isMatched = await bcrypt.compare(password, isStudent.password);
    if (!isMatched) {
      return res
        .status(400)
        .json({ status: false, message: "current password is wrong" });
    }
    const hashPassword = await bcrypt.hash(newPassword, 10);
    isStudent.password = hashPassword;
    fs.writeFileSync(
      path.join(__dirname, "../student.json"),
      JSON.stringify(studentArr)
    );
    return res
      .status(200)
      .json({ status: true, message: "student password updated successfully" });
  } catch (error) {
    return res.status(500).json({ message: "server side error", error });
  }
};
const handleAllStudents = (req, res) => {
  try {
    const students = readJson("../student.json");
    return res.status(200).json({ status: true, count: students.length, data: students });
  } catch (err) {
    // console.error("handleAllStudents error:", err);
    return res.status(500).json({ status: false, message: "server error" });
  }
};

module.exports = {
  handleStudLogin,
  handleStudSignup,
  handleStudDeleteAcc,
  handleUpdatePass,
  sendStudDetails,
  handleAllStudents
};
