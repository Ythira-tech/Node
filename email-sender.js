const nodemailer = require("nodemailer");

// transporter config (use test or dummy account for assignment!)
let transporter = nodemailer.createTransport({
  service: "gmail", // or your email provider
  auth: {
    user: "yourEmail@gmail.com",   // replace with your email
    pass: "yourPasswordOrAppPassword" // use app password if Gmail
  },
});

let mailOptions = {
  from: "yourEmail@gmail.com",
  to: "yourEmail@gmail.com", // send to yourself
  subject: "Hello from Node.js",
  text: "This is a test email sent from my Node.js app 🚀",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log("Error:", error);
  }
  console.log("Email sent:", info.response);
});
