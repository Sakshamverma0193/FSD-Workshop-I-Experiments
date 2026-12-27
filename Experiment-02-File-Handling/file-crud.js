import { access, appendFile, mkdir, readdir, readFile, rm, unlink, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "notes.txt");
const demoDirPath = path.join(__dirname, "demo-dir");
const demoDirFile = path.join(demoDirPath, "sample.txt");

async function runFileCrudDemo() {
  try {
    // 1. CREATE: Write initial content to notes.txt
    await writeFile(filePath, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    // 2. READ: Read and display original content
    const originalContent = await readFile(filePath, "utf8");
    console.log("Original content:");
    console.log(originalContent.trim());
    console.log("");

    // 3. UPDATE: Append additional text to notes.txt
    await appendFile(filePath, "Learning Node.js file system module.\n", "utf8");

    // 4. READ UPDATED: Display updated content
    const updatedContent = await readFile(filePath, "utf8");
    console.log("Updated content:");
    console.log(updatedContent.trim());
    console.log("");

    // 5. DELETE: Remove notes.txt
    await unlink(filePath);
    console.log("File deleted.");

    // 6. VERIFY REMOVAL: Confirm notes.txt no longer exists
    try {
      await access(filePath);
      console.log("Verification warning: notes.txt still exists.");
    } catch (err) {
      if (err.code === "ENOENT") {
        console.log("Verification: notes.txt is no longer present after the program completes.");
      } else {
        throw err;
      }
    }

    // 7. SAFE DIRECTORY CRUD (scoped strictly to ./demo-dir)
    console.log("");
    await mkdir(demoDirPath, { recursive: true });
    await writeFile(demoDirFile, "Directory CRUD test file.\n", "utf8");
    const entries = await readdir(demoDirPath);
    console.log(`Directory created (demo-dir). Entries: ${entries.join(", ")}`);
    await rm(demoDirPath, { recursive: true, force: true });
    console.log("Directory removed (demo-dir).");
  } catch (error) {
    console.error("File handling error:", error.message);
    process.exitCode = 1;
  }
}

runFileCrudDemo();
