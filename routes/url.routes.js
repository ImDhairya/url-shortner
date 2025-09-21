import express from "express";
import {shortnUrlRequestBodySchema} from "../validation/request.validation.js";
import dotenv from "dotenv";
import {getTargetUrl, setTargetUrl} from "../services/url.services.js";
import {urlsTable} from "../models/url.models.js";
import {and, eq} from "drizzle-orm";
import db from "../db/index.js";
dotenv.config();
const router = express.Router();

router.post("/shorten", async (req, res) => {
  const userId = req.user.userId;
  if (!userId) {
    return res.status(401).json({
      message: "The user is not authenticated.",
    });
  }
  const validationResult = await shortnUrlRequestBodySchema.safeParse(req.body);
  if (validationResult.error) {
    return res.status(501).json({
      error: validationResult.error,
    });
  }

  const {url, shortUrl} = validationResult.data;

  if (!url) {
    return res.status(400).json({
      error: "Please give the url in body.",
    });
  }

  // check if the target url is already existing or not ??
  const existingUrl = await getTargetUrl(url);

  if (existingUrl) {
    return res.status(301).json({
      message: "The the existing url is already present.",
      data: existingUrl,
    });
  }

  const createdUrl = await setTargetUrl({
    url: url,
    userId: userId,
    shortCode: shortUrl,
  });

  return res.status(201).json({
    message: "Your short url is generated and stored.",
    data: createdUrl,
  });
});

router.get("/my", async (req, res) => {
  const userId = req.user.userId;
  if (!userId) {
    return res.status(404).json({
      message: "The user is not logged in.",
    });
  }

  const result = await db
    .select()
    .from(urlsTable)
    .where(eq(urlsTable.userId, userId));

  return res.status(200).json({
    message: "The user's all requests.",
    data: result,
  });
});

router.put("/update/:url", async (req, res) => {
  const userId = req.user.userId;
  const searchToken = req.params.url;
  const {newUrl} = req.body;
  if (!userId) {
    return res.status(404).json({
      message: "The user is not logged in.",
    });
  }

  const [result] = await db
    .select()
    .from(urlsTable)
    .where(
      and(eq(urlsTable.userId, userId), eq(urlsTable.shortCode, searchToken))
    );

  if (!result) {
    return res.status(404).json({
      message: " The request query did not match, try some other short code.",
    });
  }

  await db
    .update(urlsTable)
    .set({targetURL: newUrl})
    .where(
      and(eq(urlsTable.userId, userId), eq(urlsTable.shortCode, searchToken))
    );

  return res.status(200).json({
    message: "URL updated successfully",
    oldTarget: result.targetURL,
    newTarget: newUrl,
  });
});

router.get("/get/:shorturl", async (req, res) => {
  const shortUrl = req.params.shorturl;

  // const [result] = await db.select({
  //   targetUrl: urlsTable.targetURL
  // }).from(urlsTable).where({eq(urlsTable.shortCode, shortUrl)})
  console.log(shortUrl, "HIIIJJJJJJ");
  const [result] = await db
    .select({
      targetUrl: urlsTable.targetURL,
    })
    .from(urlsTable)
    .where(eq(urlsTable.shortCode, shortUrl));

  if (!result) {
    return res.status(404).json({
      message: "The given url match not found.",
    });
  }

  res.redirect(result["targetUrl"]);
});
export default router;
