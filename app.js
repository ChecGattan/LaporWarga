const express = require("express");
const supabase = require("./config/supabase");
const multer = require("multer");

const app = express();

const upload = multer({
    dest: "uploads/"
});

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("LaporWarga Berjalan");
});

app.get("/register", (req, res) => {
    res.render("register");
});

app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/dashboard", (req, res) => {
    res.render("dashboard");
});

app.get("/report/create", (req, res) => {
    res.render("create-report");
});

app.post(
    "/report/create",
    upload.single("photo"),
    async (req, res) => {

        try {

            const { title, description, location } = req.body;

            const photoUrl = req.file
                ? req.file.filename
                : null;

            console.log("BODY:", req.body);
            console.log("PHOTO:", photoUrl);

            const { data, error } = await supabase
                .from("reports")
                .insert([
                    {
                        user_id: 1,
                        title,
                        description,
                        location,
                        photo_url: photoUrl,
                        status: "pending"
                    }
                ])
                .select();

            console.log("DATA:", data);
            console.log("ERROR:", error);

            if (error) {
                return res.send(error.message);
            }

            res.send("Laporan berhasil disimpan");

        } catch (err) {
            console.log(err);
            res.send(err.message);
        }
    }
);
app.get("/reports", async (req, res) => {

    const { data, error } = await supabase
        .from("reports")
        .select("*");

    if (error) {
        return res.send(error.message);
    }

    res.render("reports", {
        reports: data
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});