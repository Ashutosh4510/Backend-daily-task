const fs = require("fs");

// Sync Copy (executes first)
console.log("Starting sync copy...");
fs.copyFileSync("source.txt", "destination.txt");
console.log("File copied successfully to destination.txt");

fs.copyFileSync("source.txt", "test1.txt");
console.log("File copied successfully to test1.txt");

// Async Copy (with proper callback handling)
fs.copyFile("source.txt", "destination_async.txt", (err) => {
    if (err) {
        console.log("File copy failed:", err);
    } else {
        console.log("File copied successfully to destination_async.txt");

        // Delete the async file AFTER it's created
        fs.unlink("destination_async.txt", (err) => {
            if (err) {
                console.log("File deletion failed:", err);
            } else {
                console.log("destination_async.txt deleted successfully");
            }
        });
    }
});

// Delete destination.txt (this file exists from sync copy)
setTimeout(() => {
    fs.unlinkSync("destination.txt");
    console.log("destination.txt deleted successfully");
}, 100);

// Create directory and perform operations in proper sequence
fs.mkdir("newDirectory", (err) => {
    if (err) {
        console.log("Error creating newDirectory:", err);
        return;
    }
    console.log("newDirectory created");

    // Read directory AFTER it's created
    fs.readdir("newDirectory", (err, files) => {
        if (err) {
            console.log("Error reading directory:", err);
            return;
        }
        console.log("Files in newDirectory:", files);

        // Remove directory AFTER reading it
        fs.rmdir("newDirectory", (err) => {
            if (err) {
                console.log("Error removing directory with rmdir:", err);
            } else {
                console.log("newDirectory removed using rmdir");
            }
        });
    });
});

// Create nested directories
fs.mkdir("folder/folder1/folder2", { recursive: true }, (err) => {
    if (err) {
        console.log("Error creating nested directories:", err);
        return;
    }
    console.log("Nested directories created");

    // Remove nested directories AFTER they're created
    fs.rm("folder", { recursive: true, force: true }, (err) => {
        if (err) {
            console.log("Error removing folder:", err);
        } else {
            console.log("Nested directories removed");
        }
    });
});