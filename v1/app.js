const express = require("express");

const app = express();
app.use(express.json());

studentTable = [{
    "id": "12408264",
    "firt_name": "John Christian",
    "last_name": "Villasan"
}, {
    "id": "10000000",
    "firt_name": "Carlos",
    "last_name": "Sainz"
}, {
    "id": "10000001",
    "firt_name": "Max",
    "last_name": "Verstappen"
}
];

app.route("/v1/students/:id")
    .get((req, res) => {
        const studentId = req.params.id;
        const foundStudent = studentTable.filter((student) => student.id === studentId)[0];

        if (foundStudent) res.json({ "result": foundStudent});
        else res.status(404).json({ "message": "Student not found..."});
    });

app.route("/v1/students/")
    .get((req, res) => {
        res.json({ "result": studentTable });
    });

app.listen(3001, () => {
    console.log("Student API v1 is running on port 3001...");
});