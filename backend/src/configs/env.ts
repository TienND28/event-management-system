import "dotenv/config";

function required(key: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

const EMAIL_ENABLED = process.env.EMAIL_ENABLED === "true";

export const ENV = {
  PORT: parseInt(process.env.PORT || "3000"),
  MONGO_URI: required("MONGO_URI", process.env.MONGO_URI),
  NODE_ENV: process.env.NODE_ENV || "development",

  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:3000",
  API_URL: process.env.API_URL || "http://localhost:8000",
  JWT_SECRET: required("JWT_SECRET", process.env.JWT_SECRET),

  GOOGLE_CLIENT_ID: required("GOOGLE_CLIENT_ID", process.env.GOOGLE_CLIENT_ID),
  GOOGLE_CLIENT_SECRET: required(
    "GOOGLE_CLIENT_SECRET",
    process.env.GOOGLE_CLIENT_SECRET
  ),
  GOOGLE_REDIRECT_URI: required(
    "GOOGLE_REDIRECT_URI",
    process.env.GOOGLE_REDIRECT_URI
  ),

  EMAIL_ENABLED,
  // Only require SMTP settings when email sending is enabled
  SMTP_HOST: EMAIL_ENABLED ? required("SMTP_HOST", process.env.SMTP_HOST) : "",
  SMTP_PORT: EMAIL_ENABLED ? parseInt(process.env.SMTP_PORT || "465") : 465,
  SMTP_SECURE: EMAIL_ENABLED ? process.env.SMTP_SECURE === "true" : true,
  SMTP_USER: EMAIL_ENABLED ? required("SMTP_USER", process.env.SMTP_USER) : "",
  SMTP_PASS: EMAIL_ENABLED ? required("SMTP_PASS", process.env.SMTP_PASS) : "",
  EMAIL_FROM_NAME: process.env.EMAIL_FROM_NAME || "EventHub",
};
