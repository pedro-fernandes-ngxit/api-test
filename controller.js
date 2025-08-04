exports.send = async (req, res) => {
  try {
    console.log("Test successfully completed");
    return res.status(200).send("Hello");
  } catch (error) {
    console.error("Error retrieving message: ", error);
    return res.status(500).json({ error: "Error retrieving message" });
  } finally {
    console.log(".");
  }
};
