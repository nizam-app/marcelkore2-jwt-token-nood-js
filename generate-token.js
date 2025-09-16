import jwt from "jsonwebtoken";
import fs from "fs";

// 🔑 তোমার .p8 ফাইল লোড করো
const privateKey = fs.readFileSync("./AuthKey_M76RJJVD7N.p8");

// 🛠 JWT টোকেন জেনারেট করো
const token = jwt.sign({}, privateKey, {
  algorithm: "ES256",
  expiresIn: "180d",                    // 6 মাসের জন্য বৈধ
  audience: "https://appleid.apple.com",
  issuer: "io.farmsentry.webapp",       // তোমার Team ID
  subject: "io.farmsentry",             // তোমার Client ID (Service ID)
  keyid: "M76RJJVD7N",                  // তোমার Key ID
});

console.log("✅ Apple Client Secret Generated:\n");
console.log(token);
