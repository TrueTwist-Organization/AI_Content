"use server";
import { promises as fs } from "fs";
import path from "path";

export type AdminStats = {
  totalUsers: number;
  premiumUsers: number;
  totalGenerations: number;
  platformStats: {
    name: string;
    users: number;
    usage: { name: string; value: number }[];
  }[];
  recentActivity: {
    id: string;
    user: string;
    tool: string;
    platform: string;
    date: string;
  }[];
};

export async function getAdminStats(): Promise<AdminStats> {
  try {
    const dbPath = path.join(process.cwd(), "src/lib/database.json");
    
    // 1. Read Real Generation Data from Local File
    const fileData = await fs.readFile(dbPath, "utf-8");
    const db = JSON.parse(fileData);
    const dbGenerations = db.generations || [];

    const platforms = ["Instagram", "Facebook", "YouTube", "Twitter", "Pinterest", "LinkedIn"];
    const tools = ["Bio", "Blog", "Captions", "Description", "Image", "Ad Copy", "Hashtags", "Threads", "Viral Hooks", "Strategy", "Scheduling"];

    // 2. Aggregate Data
    const totalGenerations = dbGenerations.length;
    
    // Group by platform and tool
    const platformStats = platforms.map(p => {
      const platformGens = dbGenerations.filter((g: any) => g.platform === p);
      
      const usage = tools.map(t => ({
        name: t,
        value: platformGens.filter((g: any) => g.tool === (t === "Captions" ? "Caption" : t)).length
      })).filter(u => {
         // Filter out non-relevant tools
         if (p === "Facebook" || p === "Pinterest" || p === "YouTube" || p === "LinkedIn") {
           return u.name !== "Threads";
         }
         if (p === "YouTube") return u.name !== "Bio";
         return true;
      });

      return {
        name: p,
        users: platformGens.length > 0 ? Math.ceil(platformGens.length / 3) : 0, // Simplified user count
        usage
      };
    });

    const recentActivity = [...dbGenerations].reverse().slice(0, 5).map((g: any, i: number) => ({
      id: (i + 1).toString(),
      user: g.userId || "Anonymous",
      tool: g.tool,
      platform: g.platform,
      date: new Date(g.created_at).toLocaleString()
    }));

    return {
      totalUsers: 24, // Simulated total users
      premiumUsers: 8,
      totalGenerations,
      platformStats,
      recentActivity
    };

  } catch (err) {
    console.error("Local stats fetch failed:", err);
    return {
      totalUsers: 0,
      premiumUsers: 0,
      totalGenerations: 0,
      platformStats: [],
      recentActivity: []
    };
  }
}

export async function getAllUsers() {
   return [
     { id: "1", name: "Rahul Sharma", email: "rahul@example.com", plan: "Premium", joined: "2024-03-15", status: "Active" },
     { id: "2", name: "Priya Darji", email: "priya@example.com", plan: "Free", joined: "2024-03-18", status: "Active" },
     { id: "3", name: "Kevin Smith", email: "kevin@example.com", plan: "Premium", joined: "2024-03-20", status: "Banned" },
     { id: "4", name: "Anita Roy", email: "anita@example.com", plan: "Free", joined: "2024-03-22", status: "Active" },
     { id: "5", name: "Steve King", email: "steve@example.com", plan: "Premium", joined: "2024-03-25", status: "Active" },
   ];
}
