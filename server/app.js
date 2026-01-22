const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const config = require("./config.json");

const app = express();

app.use(cors(config.cors));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

const ensureDirectoryExists = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

ensureDirectoryExists(config.dataPath);
ensureDirectoryExists(config.entriesPath);
ensureDirectoryExists(config.imagesPath);

app.use("/images", express.static(path.join(__dirname, config.imagesPath)));

const entriesRouter = require("./routes/entries");
const uploadRouter = require("./routes/upload");
const usersRouter = require("./routes/users");

app.use("/entries", entriesRouter);
app.use("/upload", uploadRouter);
app.use("/users", usersRouter);

app.get("/", (req, res) => {
  res.json({
    name: "Dark Diary API",
    version: "1.0.0",
    endpoints: {
      entries: {
        list: "GET /entries",
        get: "GET /entries/:id",
        create: "POST /entries",
        delete: "DELETE /entries/:id",
      },
      upload: {
        image: "POST /upload",
      },
      users: {
        register: "POST /users/register",
        login: "POST /users/login",
      },
      images: "GET /images/:path",
    },
  });
});

app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = config.port || 3000;

app.listen(PORT, () => {
  console.log(`Dark Diary Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
});
