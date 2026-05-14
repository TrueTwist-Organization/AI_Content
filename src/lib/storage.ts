export function saveToHistory(type: string, topic: string, content: string) {
  if (typeof window === "undefined") return;
  const currentUser = localStorage.getItem("cf_user") || "demo_user";
  let history = JSON.parse(localStorage.getItem("cf_history_v2") || "[]");
  
  const newItem = {
    id: Date.now() + Math.random(),
    userId: currentUser,
    type,
    topic,
    // Store only a placeholder for history images to save local storage space.
    content: type === "Image" ? "[Image saved - view in Saved or regenerate]" : content,
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }),
    status: "Completed",
    color: getColorForType(type)
  };
  
  history.unshift(newItem);
  // Optional: prune history to top 20 items just in case
  if (history.length > 20) history = history.slice(0, 20);

  try {
    localStorage.setItem("cf_history_v2", JSON.stringify(history));
  } catch (e) {
    console.warn("Storage full for history, clearing old items");
    while (history.length > 5) {
      history.pop();
      try {
        localStorage.setItem("cf_history_v2", JSON.stringify(history));
        break;
      } catch (e2) {
        continue;
      }
    }
  }
}

export function saveContent(type: string, title: string, content: string) {
  if (typeof window === "undefined") return;
  const currentUser = localStorage.getItem("cf_user") || "demo_user";
  let saved = JSON.parse(localStorage.getItem("cf_saved_v2") || "[]");
  
  const newItem = {
    id: Date.now() + Math.random(),
    userId: currentUser,
    type,
    title,
    content,
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    color: getColorForType(type)
  };
  
  saved.unshift(newItem);
  try {
    localStorage.setItem("cf_saved_v2", JSON.stringify(saved));
  } catch(e) {
      console.warn("Storage full for saved items, clearing old items");
      alert("Storage quota exceeded! Some older saved items were removed to save this image.");
      while(saved.length > 1) {
          saved.pop();
          try {
              localStorage.setItem("cf_saved_v2", JSON.stringify(saved));
              break;
          } catch(e2) {
              continue;
          }
      }
  }
}

function getColorForType(type: string) {
  const colors: Record<string, string> = {
    "Caption": "text-primary",
    "Hashtags": "text-accent",
    "Bio": "text-purple-400",
    "Description": "text-blue-400",
    "Blog": "text-green-400",
    "Image": "text-secondary",
    "Ad Copy": "text-orange-400",
  };
  return colors[type] || "text-primary";
}
