const express = require("express");
const router = express.Router();
const FileStore = require("../utils/fileStore");
const { generateSimpleId } = require("../utils/id");
const path = require("path");

const config = require("../config.json");

const getUserFileStore = (userId) => {
  return new FileStore(config.dataPath, userId);
};

router.get("/", (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const userFileStore = getUserFileStore(userId);
    const index = userFileStore.readFile("index.json") || [];
    res.json(index.reverse());
  } catch (error) {
    res.status(500).json({ error: "Failed to read entries" });
  }
});

router.get("/:id", (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const userFileStore = getUserFileStore(userId);
    const entry = userFileStore.readFile(`entries/${req.params.id}.json`);
    if (!entry) {
      return res.status(404).json({ error: "Entry not found" });
    }
    res.json(entry);
  } catch (error) {
    res.status(500).json({ error: "Failed to read entry" });
  }
});

router.post("/", (req, res) => {
  try {
    const { date, type, title, content, images, mood, userId } = req.body;

    if (!date || !content) {
      return res.status(400).json({ error: "Date and content are required" });
    }

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const userFileStore = getUserFileStore(userId);
    const id = generateSimpleId(date);
    const createdAt = new Date().toISOString();

    const entry = {
      id,
      userId,
      date,
      type: type || "note",
      title: title || "",
      content,
      images: images || [],
      mood: mood || "neutral",
      created_at: createdAt,
    };

    userFileStore.writeFile(`entries/${id}.json`, entry);

    const indexEntry = {
      id,
      userId,
      date,
      title: entry.title,
      type: entry.type,
      mood: entry.mood,
    };

    const index = userFileStore.readFile("index.json") || [];
    index.push(indexEntry);
    userFileStore.writeFile("index.json", index);

    res.status(201).json(entry);
  } catch (error) {
    console.error("Error creating entry:", error);
    res.status(500).json({ error: "Failed to create entry" });
  }
});

router.put("/:id", (req, res) => {
  try {
    const { date, type, title, content, images, mood, userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const userFileStore = getUserFileStore(userId);
    const existingEntry = userFileStore.readFile(
      `entries/${req.params.id}.json`,
    );
    if (!existingEntry) {
      return res.status(404).json({ error: "Entry not found" });
    }

    const updatedAt = new Date().toISOString();

    const updatedEntry = {
      id: req.params.id,
      userId,
      date: date || existingEntry.date,
      type: type || existingEntry.type,
      title: title !== undefined && title !== "" ? title : existingEntry.title,
      content:
        content !== undefined && content !== ""
          ? content
          : existingEntry.content,
      images: images !== undefined ? images : existingEntry.images,
      mood: mood !== undefined ? mood : existingEntry.mood,
      created_at: existingEntry.created_at,
      updated_at: updatedAt,
    };

    userFileStore.writeFile(`entries/${req.params.id}.json`, updatedEntry);

    const index = userFileStore.readFile("index.json") || [];
    const updatedIndex = index.map((item) => {
      if (item.id === req.params.id) {
        return {
          id: updatedEntry.id,
          userId: updatedEntry.userId,
          date: updatedEntry.date,
          title: updatedEntry.title,
          type: updatedEntry.type,
          mood: updatedEntry.mood,
        };
      }
      return item;
    });
    userFileStore.writeFile("index.json", updatedIndex);

    res.json(updatedEntry);
  } catch (error) {
    console.error("Error updating entry:", error);
    res.status(500).json({ error: "Failed to update entry" });
  }
});

router.delete("/:id", (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const userFileStore = getUserFileStore(userId);
    const entry = userFileStore.readFile(`entries/${req.params.id}.json`);
    if (!entry) {
      return res.status(404).json({ error: "Entry not found" });
    }

    userFileStore.deleteFile(`entries/${req.params.id}.json`);

    const index = userFileStore.readFile("index.json") || [];
    const updatedIndex = index.filter((item) => item.id !== req.params.id);
    userFileStore.writeFile("index.json", updatedIndex);

    res.json({ message: "Entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete entry" });
  }
});

module.exports = router;
