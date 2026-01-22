const fs = require("fs");
const path = require("path");

class FileStore {
  constructor(dataPath, userId = null) {
    this.dataPath = dataPath;
    this.userId = userId;
    this.basePath = userId ? path.join(dataPath, "users", userId) : dataPath;
    this.ensureDirectoryExists(this.basePath);
  }

  setUserId(userId) {
    this.userId = userId;
    this.basePath = userId
      ? path.join(this.dataPath, "users", userId)
      : this.dataPath;
    this.ensureDirectoryExists(this.basePath);
  }

  ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  readFile(filePath) {
    try {
      const fullPath = path.join(this.basePath, filePath);
      const data = fs.readFileSync(fullPath, "utf8");
      return JSON.parse(data);
    } catch (error) {
      if (error.code === "ENOENT") {
        return null;
      }
      throw error;
    }
  }

  writeFile(filePath, data) {
    const fullPath = path.join(this.basePath, filePath);
    const dir = path.dirname(fullPath);
    this.ensureDirectoryExists(dir);

    const tempPath = fullPath + ".tmp";
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), "utf8");
    fs.renameSync(tempPath, fullPath);
  }

  appendFile(filePath, item) {
    const data = this.readFile(filePath) || [];
    data.push(item);
    this.writeFile(filePath, data);
  }

  exists(filePath) {
    const fullPath = path.join(this.basePath, filePath);
    return fs.existsSync(fullPath);
  }

  deleteFile(filePath) {
    const fullPath = path.join(this.basePath, filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }
}

module.exports = FileStore;
