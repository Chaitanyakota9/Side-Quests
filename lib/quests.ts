export type Category = "adventure" | "social" | "creative";

export interface Quest {
  id: number;
  title: string;
  category: Category;
  difficulty: "easy" | "medium" | "bold";
}

export const CATEGORIES: Record<Category, { label: string; color: string }> = {
  adventure: { label: "Adventure", color: "bg-sage text-sage-dark" },
  social: { label: "Social", color: "bg-blush text-blush-dark" },
  creative: { label: "Creative", color: "bg-sand text-sand-dark" },
};

export const quests: Quest[] = [
  // Adventure
  { id: 1, title: "Take a train to a random city and figure it out when you get there", category: "adventure", difficulty: "bold" },
  { id: 2, title: "Sleep under the stars somewhere you've never been", category: "adventure", difficulty: "medium" },
  { id: 3, title: "Visit a town with a population under 500", category: "adventure", difficulty: "medium" },
  { id: 4, title: "Eat alone at a fancy restaurant and enjoy every second of it", category: "adventure", difficulty: "easy" },
  { id: 5, title: "Get on a flight with only a carry-on and no hotel booked", category: "adventure", difficulty: "bold" },
  { id: 6, title: "Find the highest point in your city and watch the sunset from there", category: "adventure", difficulty: "easy" },
  { id: 7, title: "Walk into a museum you've never noticed before", category: "adventure", difficulty: "easy" },
  { id: 8, title: "Spend a full day in a neighborhood you always drive past", category: "adventure", difficulty: "easy" },
  // Social
  { id: 9, title: "Strike up a real conversation with a stranger at a café and actually listen", category: "social", difficulty: "medium" },
  { id: 10, title: "Write a letter to someone who changed your life and actually send it", category: "social", difficulty: "medium" },
  { id: 11, title: "Attend an event where you know absolutely no one", category: "social", difficulty: "bold" },
  { id: 12, title: "Compliment five strangers in one day and mean every word", category: "social", difficulty: "easy" },
  { id: 13, title: "Call an old friend you haven't spoken to in years with no agenda", category: "social", difficulty: "medium" },
  { id: 14, title: "Cook a full meal for someone who needs it right now", category: "social", difficulty: "easy" },
  { id: 15, title: "Ask an elderly person about their biggest regret and listen without your phone", category: "social", difficulty: "medium" },
  // Creative
  { id: 16, title: "Start a journal and write only in third person", category: "creative", difficulty: "easy" },
  { id: 17, title: "Take 30 photos in one hour with no filter and no retakes", category: "creative", difficulty: "easy" },
  { id: 18, title: "Write a short story about your life but set it 200 years ago", category: "creative", difficulty: "medium" },
  { id: 19, title: "Paint or draw something terrible and hang it on your wall anyway", category: "creative", difficulty: "easy" },
  { id: 20, title: "Record yourself talking for 10 minutes about anything and play it back", category: "creative", difficulty: "medium" },
  { id: 21, title: "Rearrange your entire living space in one afternoon", category: "creative", difficulty: "medium" },
  { id: 22, title: "Make a playlist for a version of yourself that doesn't exist yet", category: "creative", difficulty: "easy" },
];
