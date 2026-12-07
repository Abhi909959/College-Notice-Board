const db = require("./db");
const express = require("express");
const cors = require("cors");
const multer = require("multer"); // ✅ पहले import करो
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Running");
});


const transporter = nodemailer.createTransport({

        service: "gmail",
        auth: {

            user: "yourgmail@gmail.com",
            pass: "your_app_password"
        }
    })
    // ================= MULTER SETUP =================

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage }); // ✅ यहाँ define करो

app.use("/uploads", express.static("uploads"));

// ================= NOTICE =================

// app.post("/add-notice", upload.single("image"), (req, res) => {
//     const { title, description, date } = req.body;

//     const image = req.file ? req.file.filename : null;

//     console.log("FILE:", req.file); // 🔥 debug

//     const sql = "INSERT INTO notices (title, description, date, image) VALUES (?, ?, ?, ?)";

//     db.query(sql, [title, description, date, image], (err) => {
//         if (err) {
//             console.log(err);
//             return res.send(err);
//         }
//         res.send("Notice Added with Image");
//     });
// });
app.post("/add-notice", upload.single("image"), (req, res) => {
    const { title, description, date } = req.body;
    const image = req.file ? req.file.filename : null;

    const sql = "INSERT INTO notices (title, description, date, image) VALUES (?, ?, ?, ?)";

    db.query(sql, [title, description, date, image], (err) => {
        if (err) return res.send(err);

        // 🔥 GET ALL STUDENT EMAILS
        db.query("SELECT email FROM students", (err, users) => {
            if (err) return res.send(err);

            users.forEach(user => {

                const mailOptions = {
                    from: "yourgmail@gmail.com",
                    to: user.email,
                    subject: "New Notice 📢",
                    html: `
                        <h2>${title}</h2>
                        <p>${description}</p>
                        <p>Date: ${date}</p>
                    `
                };

                transporter.sendMail(mailOptions, (err, info) => {
                    if (err) console.log(err);
                    else console.log("Email sent to", user.email);
                });

            });
        });

        res.send("Notice Added & Emails Sent ✅");
    });
});

app.get("/notices", (req, res) => {
    db.query("SELECT * FROM notices", (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
});

app.delete("/delete-notices/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM notices WHERE id=?", [id], (err) => {
        if (err) return res.send(err);
        res.send("Deleted");
    });
});

app.put("/update-notices/:id", (req, res) => {
    const id = req.params.id;
    const { title, description, date } = req.body;

    db.query(
        "UPDATE notices SET title=?, description=?, date=? WHERE id=?", [title, description, date, id],
        (err) => {
            if (err) return res.send(err);
            res.send("Updated");
        }
    );
});

// ================= STUDENT AUTH =================

// SIGNUP
app.post("/api/student-signup", (req, res) => {
    const { name, email, password } = req.body;

    const sql = "INSERT INTO students (name, email, password) VALUES (?, ?, ?)";

    db.query(sql, [name, email, password], (err) => {
        if (err) return res.send(err);
        res.json({ message: "Signup Success" });
    });
});

// LOGIN
app.post("/api/student-login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM students WHERE email=?";

    db.query(sql, [email], (err, result) => {
        if (err) return res.send(err);

        if (result.length === 0) {
            return res.json({ message: "Email Not Found" });
        }

        const dbPassword = result[0].password.trim();
        const userPassword = password.trim();

        if (dbPassword === userPassword) {
            res.json({ success: true, user: result[0] });
        } else {
            res.json({ message: "Wrong Password" });
        }
    });
});

// ================= SERVER =================

app.listen(5000, () => {
    console.log("server running on port 5000");
});