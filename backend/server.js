// server/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("./nodemailerConfig");
const multer = require("multer");

// Use memory storage so files are available as Buffer for attaching to emails
const storage = multer.memoryStorage();
const upload = multer({ storage });

const app = express();

// Middleware
app.use(
  cors({
    origins: ["http://localhost:5173", "https://blingtechconnect.com"],
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(express.json());

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
  const { productTitle = "blingtech", leadId = "", name, email, phone, company, message } = req.body;

  // Validate input
  if (!name || !email || !phone || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const mailOptions = {
    from: `"Enquiry Form" <${process.env.EMAIL_USER}>`,
    to: ["support@blingreward.com"],
    replyTo: email,
    subject: `[${productTitle}] New Enquiry (${leadId || "Form"}) from ${name}`,
    text: `Title: ${productTitle}
Unique ID: ${leadId || "N/A"}
Name: ${name}
Email: ${email}
Phone: ${phone}
Company: ${company || "N/A"}
Message: ${message}`,
    html: `
    <div style="background:#f4f6f8;padding:32px 0;font-family:Arial,Helvetica,sans-serif;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.08);">

        <!-- Header -->
        <div style="background:#1d4ed8;padding:20px 24px;">
          <h2 style="margin:0;color:#ffffff;font-size:22px;">
            New Contact Enquiry
          </h2>
          <p style="margin:6px 0 0;color:#dbeafe;font-size:14px;">
            bling tech connect Website
          </p>
        </div>

        <!-- Content -->
        <div style="padding:24px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;color:#111827;">
            <tr>
              <td style="padding:8px 0;width:120px;font-weight:600;color:#374151;">
                Title
              </td>
              <td style="padding:8px 0;">
                ${productTitle}
              </td>
            </tr>

            <tr>
              <td style="padding:8px 0;font-weight:600;color:#374151;">
                Unique ID
              </td>
              <td style="padding:8px 0;">
                ${leadId || "N/A"}
              </td>
            </tr>

            <tr>
              <td style="padding:8px 0;width:120px;font-weight:600;color:#374151;">
                Name
              </td>
              <td style="padding:8px 0;">
                ${name}
              </td>
            </tr>

            <tr>
              <td style="padding:8px 0;font-weight:600;color:#374151;">
                Email
              </td>
              <td style="padding:8px 0;">
                <a href="mailto:${email}" style="color:#2563eb;text-decoration:none;">
                  ${email}
                </a>
              </td>
            </tr>

            <tr>
              <td style="padding:8px 0;font-weight:600;color:#374151;">
                Phone
              </td>
              <td style="padding:8px 0;">
                ${phone}
              </td>
            </tr>

            <tr>
              <td style="padding:8px 0;font-weight:600;color:#374151;">
                Company
              </td>
              <td style="padding:8px 0;">
                ${company}
              </td>
            </tr>
          </table>

          <!-- Message -->
          <div style="margin-top:20px;">
            <p style="margin:0 0 8px;font-weight:600;color:#374151;">
              Message
            </p>
            <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:14px;color:#111827;line-height:1.6;">
              ${message.replace(/\n/g, "<br />")}
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div style="background:#f9fafb;padding:16px 24px;border-top:1px solid #e5e7eb;">
          <p style="margin:0;font-size:13px;color:#6b7280;">
            This enquiry was submitted via the bling tech connect contact form.
          </p>
        </div>

      </div>
    </div>
    `,
  };

  try {
    await nodemailer.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// Careers form endpoint
app.post("/api/careers", upload.single("resume"), async (req, res) => {
  const {
    jobId,
    jobPosition,
    fullName,
    email,
    phone,
    currentPosition,
    experience,
    linkedinProfile,
    coverLetter,
  } = req.body;
  const resumeFile = req.file;

  // Validate input
  if (
    !fullName ||
    !email ||
    !phone ||
    !currentPosition ||
    !experience ||
    !resumeFile
  ) {
    return res
      .status(400)
      .json({ error: "All required fields must be filled" });
  }

  // Email options
  const mailOptions = {
    from: `"Job Application Form" <${process.env.EMAIL_USER}>`,
    to: ["support@blingreward.com"],
    replyTo: email,
    subject: `New Job Application - ${jobPosition} from ${fullName}`,
    text: `Full Name: ${fullName}
Email: ${email}
Phone: ${phone}
Current Position: ${currentPosition}
Years of Experience: ${experience}
LinkedIn Profile: ${linkedinProfile || "Not provided"}
Cover Letter: ${coverLetter || "Not provided"}
Job Position: ${jobPosition}`,
    html: `
  <div style="background-color:#f4f6f8;padding:30px 0;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.06);">

      <!-- Header -->
      <div style="background:#2563eb;padding:20px 24px;">
        <h2 style="margin:0;color:#ffffff;font-size:22px;">
          New Job Application
        </h2>
        <p style="margin:6px 0 0;color:#dbeafe;font-size:14px;">
          Position: ${jobPosition}
        </p>
      </div>

      <!-- Content -->
      <div style="padding:24px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;color:#111827;">
          <tr>
            <td style="padding:8px 0;width:140px;font-weight:600;color:#374151;">
              Full Name
            </td>
            <td style="padding:8px 0;">
              ${fullName}
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-weight:600;color:#374151;">
              Email
            </td>
            <td style="padding:8px 0;">
              <a href="mailto:${email}" style="color:#2563eb;text-decoration:none;">
                ${email}
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-weight:600;color:#374151;">
              Phone
            </td>
            <td style="padding:8px 0;">
              ${phone}
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-weight:600;color:#374151;">
              Current Position
            </td>
            <td style="padding:8px 0;">
              ${currentPosition}
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-weight:600;color:#374151;">
              Years of Experience
            </td>
            <td style="padding:8px 0;">
              ${experience}
            </td>
          </tr>
          ${
            linkedinProfile
              ? `
          <tr>
            <td style="padding:8px 0;font-weight:600;color:#374151;">
              LinkedIn Profile
            </td>
            <td style="padding:8px 0;">
              <a href="${linkedinProfile}" style="color:#2563eb;text-decoration:none;">
                ${linkedinProfile}
              </a>
            </td>
          </tr>
          `
              : ""
          }
          ${
            coverLetter
              ? `
          <tr>
            <td style="padding:8px 0;font-weight:600;color:#374151;">
              Cover Letter
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding:8px 0;">
              <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:14px;color:#111827;line-height:1.6;">
                ${coverLetter.replace(/\n/g, "<br />")}
              </div>
            </td>
          </tr>
          `
              : ""
          }
        </table>
      </div>

      <!-- Footer -->
      <div style="background:#f9fafb;padding:16px 24px;border-top:1px solid #e5e7eb;">
        <p style="margin:0;font-size:13px;color:#6b7280;">
          This email was generated automatically from the BlingTech Careers Portal job application form.
        </p>
      </div>

    </div>
  </div>
  `,
    attachments: [],
  };

  // If a resume was uploaded, attach it
  if (resumeFile) {
    mailOptions.attachments.push({
      filename: resumeFile.originalname,
      content: resumeFile.buffer,
      contentType: resumeFile.mimetype,
    });
  }

  try {
    await nodemailer.sendMail(mailOptions);
    res.status(200).json({ message: "Application submitted successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to submit application" });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
