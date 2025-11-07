const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { log } = require("console");

const handleTrainerSignup = async (req, res) => {
  try {
    console.log(req.body);
    
    if (req.body === undefined)
      return res
        .status(400)
        .json({ status: false, message: "provide input values" });
    const { name, code, password, email } = req.body;

    if (!name || !password || !code || !email) {
      return res
        .status(400)
        .json({ status: false, message: "provide all input fields" });
    }
    const trainerArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../trainer.json"), "utf-8")
    );
    const isTrainer = trainerArr.find((s) => s.email == email);
    

    if (isTrainer) {
      return res
        .status(409)
        .json({
          status: false,
          message: "trainer with this email already exists",
        });
    }
    const hashPassword = await bcrypt.hash(password, 10);
     if (code !== "tr@123") {
      return res
        .status(400)
        .json({ status: false, message: "please enter valid code" });
    }
   
    trainerArr.push({ ...req.body, password: hashPassword });
    fs.writeFileSync(
      path.join(__dirname, "../trainer.json"),
      JSON.stringify(trainerArr)
    );
    return res
      .status(201)
      .json({ status: true, message: "trainer acc Signup successful" });
  } catch (error) {
    return res.status(500).json({message:"error--------",error})
  }
};

const handleTrainerLogin = async (req, res) => {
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
    const trainerArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../trainer.json"), "utf-8")
    );
    const isTrainer = trainerArr.find((s) => s.email == email);
    if (!isTrainer) {
      return res.status(400).json({ status: false, message: "invalid email" });
    }
    let isMatched = await bcrypt.compare(password, isTrainer.password);
    if (!isMatched) {
      return res
        .status(400)
        .json({ status: false, message: "invalid password" });
    }
    const payload = { email: isTrainer.email, role: "Trainer" };
    const token = jwt.sign(payload, "1234", { expiresIn: "1d" });
    return res
      .status(201)
      .json({ status: true, message: "trainer login successfull", token });
  } catch (error) {
    return res.status(500).json({ message: "server side error" });
  }
};

const sendTrainerDetails = (req, res) => {
  const email = req.user.email;
  try {
    const trainerArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../trainer.json"), "utf-8")
    );
    const isTrainer = trainerArr.find((s) => s.email == email);
    if (!isTrainer) {
      return res
        .status(401)
        .json({ status: false, message: "your account has been deleted" });
    }
    delete isTrainer.password;
    return res.status(200).json({ status: true, data: isTrainer });
  } catch (error) {
    return res
      .status(500)
      .json({ status: false, message: "your account has been deleted" });
  }
};
const handleTrainerDeleteAcc = (req, res) => {
  const email = req.user.email;
  try {
    let trainerArr = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../trainer.json"), "utf-8")
    );
    trainerArr = trainerArr.filter((s) => s.email != email);
    fs.writeFileSync(
      path.join(__dirname, "../trainer.json"),
      JSON.stringify(trainerArr)
    );
    return res.sendStatus(204);
  } catch (error) {
    return res.status(500).json({ message: "server side error" });
  }
};
const handleUpdateTrainerPass = async(req,res)=>{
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
      const trainerArr = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../trainer.json"), "utf-8")
      );
      const isTrainer = trainerArr.find((s) => s.email == email);
      if (!isTrainer) {
        return res
          .status(401)
          .json({ status: false, message: "your account has been deleted" });
      }
      const isMatched = await bcrypt.compare(password, isTrainer.password);
      if (!isMatched) {
        return res
          .status(400)
          .json({ status: false, message: "current password is wrong" });
      }
      const hashPassword = await bcrypt.hash(newPassword, 10);
      isTrainer.password = hashPassword;
      fs.writeFileSync(
        path.join(__dirname, "../trainer.json"),
        JSON.stringify(trainerArr)
      );
      return res
        .status(200)
        .json({ status: true, message: "trainer password updated successfully" });
    } catch (error) {
      return res.status(500).json({ message: "server side error", error });
    }
  
}
module.exports = {
  handleTrainerSignup,
  handleTrainerLogin,
  sendTrainerDetails,
  handleTrainerDeleteAcc,
  handleUpdateTrainerPass
};
