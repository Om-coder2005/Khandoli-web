export interface Review {
  id: string;
  author: string;
  role: string;
  quote: string;
  outletMention?: string;
}

export const REVIEWS: Review[] = [
  {
    id: "rev-01",
    author: "SHUBH UPADHYEY",
    role: "Local Guide",
    quote: "Egg lovers this is the place for u, just liked the verity of Khandoli. There are other options for breakfast also but u must try out the double egg Khandoli and cheese sandwich. Usually crowded in Sunday's.",
    outletMention: "Tarabai Park",
  },
  {
    id: "rev-02",
    author: "PRITI RANDHIRE",
    role: "Local Guide",
    quote: "Review text pending client confirmation",
    outletMention: "Udyamnagar",
  },
];
