"use server";
import { promises as fs } from "fs";
import path from "path";

/**
 * Records a single generation event to a LOCAL JSON for the Admin Analytics.
 */
export async function recordGeneration(platform: string, tool: string, userId?: string) {
  try {
    const dbPath = path.join(process.cwd(), "src/lib/database.json");
    
    // Read current data
    const fileData = await fs.readFile(dbPath, "utf-8");
    const db = JSON.parse(fileData);
    
    // Add new generation
    db.generations.push({
      platform: platform || 'General',
      tool: tool || 'Other',
      userId: userId || 'Anonymous',
      created_at: new Date().toISOString()
    });
    
    // Write back
    await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
  } catch (err) {
    console.error("Local Analytics Error:", err);
  }
}
