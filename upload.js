import nextConnect from "next-connect";
import multer from "multer";
import FormData from "form-data";
import fetch from "node-fetch";
import fs from "fs";

const upload = multer({ dest: "/tmp" });
const TELEGRAM_BOT_TOKEN = "8466271055:AAFJHcvJ3WR2oAI7g1Xky2760qLgM68WXMM";
const TELEGRAM_CHAT_ID = "-1003016973887";

const apiRoute = nextConnect({
  onError(error, req, res) {
    res.status(501).json({ error: `Sorry something Happened! ${error.message}` });
  },
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  },
});

apiRoute.use(upload.single("file"));

apiRoute.post(async (req, res) => {
  const title = req.body.title;
  const file = req.file;

  const formData = new FormData();
  formData.append("chat_id", TELEGRAM_CHAT_ID);
  formData.append("caption", title);

  if (file) {
    formData.append("photo", fs.createReadStream(file.path));
  }

  await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, {
    method: "POST",
    body: formData,
  });

  res.status(200).json({ message: "Upload sent to Telegram" });
});

export const config = {
  api: {
    bodyParser: false,
  },
};

export default apiRoute;
