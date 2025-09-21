import {eq} from "drizzle-orm";
import db from "../db/index.js";
import {nanoid} from "nanoid";
import {urlsTable} from "../models/index.js";
export async function getTargetUrl(targetUrl) {
  const [existingTargetUrl] = await db
    .select()
    .from(urlsTable)
    .where(eq(urlsTable.targetURL, targetUrl));

  return existingTargetUrl;
}

export async function setTargetUrl(data) {
  const {url, userId, shortCode} = data;
  if (!url) {
    throw new Error("The url is a requried parameter.");
  }

  // www.dhairypandya.com
  //
  const newTargetUrl = shortCode ? shortCode : nanoid(7);
  
  console.log(shortCode, "HHHHGGGGGG", newTargetUrl);
  // just have to put in the new url and the existing large url in my db

  const insertUrl = await db
    .insert(urlsTable)
    .values({
      shortCode: newTargetUrl,
      targetURL: url,
      userId,
    })
    .returning({
      id: urlsTable.id,
      shortCode: urlsTable.shortCode,
      targetURL: urlsTable.targetURL,
      userId: urlsTable.userId,
    });
  console.log("DOOOOOOONE", insertUrl);
  return insertUrl;
}
