const fs = require("fs");
const path = require("path");

const readJsonSafe = (relativePath) => {
  const filePath = path.join(__dirname, relativePath);
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return res
      .status(500)
      .json({ status: false, message: "server-side error" });
  }
};

// GET /api/info/allStudents
const handleAllStudents = (req, res) => {
  try {
    const students = readJsonSafe("../student.json");
    // console.log(students);

    return res.status(200).json({ status: true, data: students }); // count: students.length,
  } catch (err) {
    // console.error("handleAllStudents error:", err);
    return res.status(500).json({ status: false, message: "server error" });
  }
};

// GET /api/info/allTrainers
const handleAllTrainers = (req, res) => {
  try {
    const trainers = readJsonSafe("../trainer.json");
    // console.log(trainers);
    return res.status(200).json({ status: true, data: trainers });
  } catch (err) {
    // console.error("handleAllTrainers error:", err);
    return res.status(500).json({ status: false, message: "server error" });
  }
};

module.exports = { handleAllStudents, handleAllTrainers };
