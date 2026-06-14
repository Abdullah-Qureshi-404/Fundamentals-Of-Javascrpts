const fs = require("fs").promises;

exports.writeFile = async (req, res) => {
  try {
    const name = req.body.name;
    const email = req.body.email;
    const text = req.body.text;

    const content = JSON.stringify({ name, email, text }, null, 2) + "\n\n";
    const filepath = "myFile.docs";
    await fs.appendFile(filepath, content, "utf-8");
    res.status(200).json({ message: "Data has been written in File." });
  } catch (err) {
    res.status(404).json({ message: "Problem in writing in File", err });
  }
};

exports.Display = async (req, res) => {
  const filepath = "myFile.docs";
  try {
    const data = await fs.readFile(filepath, "utf-8");
    const entries = data.split("\n\n").filter(Boolean);

    const parsedEntries = [];

    entries.forEach((entry, index) => {
      try {
        const content = JSON.parse(entry);
        console.log(`Entry ${index + 1}:`);
        console.log("Name: ", content.name);
        console.log("Email: ", content.email);
        console.log("Text: ", content.text);
        console.log(" ");
        parsedEntries.push({
          entry: index + 1,
          name: content.name,
          email: content.email,
          text: content.text,
        });
      } catch (error) {
        console.error(`Error parsing entry ${index + 1}:`, error.message);
      }
    });

    res.status(200).json({ message: "All Data has been shown", data: parsedEntries });
  } catch (err) {
    console.error("File read error:", err);
    res.status(404).json({ message: "Error reading File", err });
  }
};
