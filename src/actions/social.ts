"use server";

export type SocialProfile = {
  username: string;
  fullName: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
  profilePic: string;
  verified: boolean;
  platform: string;
  niche?: string;
};

// Main dispatcher – removed real API calls as requested
export async function fetchSocialProfile(
  username: string,
  platform: string
): Promise<{ profile?: SocialProfile; error?: string }> {
  try {
    // Artificial delay for realism
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Always use simulation now to remove API integration
    const profile = simulateProfile(username, platform);
    return { profile };
  } catch (err: any) {
    return { error: "Failed to fetch profile simulation." };
  }
}

// Simulated profile for all platforms
function simulateProfile(username: string, platform: string): SocialProfile {
  const clean = username.replace("@", "");
  const formattedName = clean.charAt(0).toUpperCase() + clean.slice(1).replace(/[._]/g, " ");
  
  return {
    username: clean,
    fullName: formattedName,
    bio: `Welcome to my ${platform} profile! Sharing insights about #tech and #business. 🚀`,
    followers: Math.floor(Math.random() * 25000) + 5000,
    following: Math.floor(Math.random() * 800) + 200,
    posts: Math.floor(Math.random() * 150) + 20,
    profilePic: `https://api.dicebear.com/7.x/avataaars/svg?seed=${clean}`,
    verified: Math.random() > 0.7,
    platform,
  };
}
