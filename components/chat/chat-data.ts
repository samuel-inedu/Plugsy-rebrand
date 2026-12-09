// Demo conversations and updates for the Chat tab. Every message here is a mock-up.
import { getCreator } from "@/lib/api";
import type { PhotoKey } from "@/lib/photos";

export type Person = {
  id: string;
  name: string;
  handle: string;
  photo?: PhotoKey;
  verified: boolean;
  bio: string;
  /** Plugsy's own account shows the logo instead of a photo */
  logo?: boolean;
};

export type Msg = {
  id: string;
  from: "me" | "them";
  text?: string;
  /** Product slug shared as a card */
  product?: string;
  /** Local photo the user attached */
  image?: string;
  /** Caption of the update this message replies to */
  replyTo?: string;
  time: string;
};

export type Thread = {
  id: string;
  who: Person;
  messages: Msg[];
  unread: number;
  time: string;
  pinned?: boolean;
  /** Someone the user hasn't chatted with yet */
  request?: boolean;
};

export type Slide = { photo?: PhotoKey; src?: string; text: string; product?: string; time: string };
export type Update = { id: string; who: Person; slides: Slide[] };

export const SUPPORT: Person = {
  id: "support",
  name: "Plugsy Support",
  handle: "plugsy",
  verified: true,
  logo: true,
  bio: "Orders, payouts, refunds and account help. Every day, 8am to 10pm.",
};

export const ME: Person = { id: "me", name: "You", handle: "you", verified: false, bio: "" };

const person = (id: string): Person => {
  const c = getCreator(id)!;
  return {
    id: c.id,
    name: c.name,
    handle: c.handle,
    photo: c.photo,
    verified: c.verified,
    bio: `${c.craft} in ${c.city} · ${c.completedSales} sales · ${c.rating} rating`,
  };
};

export const firstName = (p: Person) => (p.logo ? "Plugsy" : p.name.split(" ")[0]);

export const THREADS: Thread[] = [
  {
    id: "support",
    who: SUPPORT,
    pinned: true,
    unread: 0,
    time: "Mon",
    messages: [
      { id: "s1", from: "them", time: "Mon 10:02", text: "Welcome to Plugsy. We're here for orders, payouts, refunds and anything about your account." },
      { id: "s2", from: "them", time: "Mon 10:02", text: "Send a message any time. A real person replies, usually within 10 minutes." },
    ],
  },
  {
    id: "c1",
    who: person("c1"),
    unread: 2,
    time: "2m",
    messages: [
      { id: "a1", from: "me", time: "Today 09:12", text: "Hi Seyi, does the CapCut masterclass work on Android?" },
      { id: "a2", from: "them", time: "Today 09:20", text: "Yes! Every lesson is shown on Android and iPhone." },
      { id: "a3", from: "them", time: "Today 09:20", product: "capcut-motion-masterclass" },
      { id: "a4", from: "them", time: "Today 09:21", text: "It's 15% off this week too." },
    ],
  },
  {
    id: "c2",
    who: person("c2"),
    unread: 1,
    time: "3h",
    messages: [
      { id: "b1", from: "me", time: "Today 06:40", text: "Hello Amaka, I need a logo and brand colours for my bakery." },
      { id: "b2", from: "them", time: "Today 07:05", text: "Love that. I can do the logo and a full brand kit in 5 days, with 2 rounds of changes." },
    ],
  },
  {
    id: "c4",
    who: person("c4"),
    unread: 0,
    time: "Yesterday",
    messages: [
      { id: "d1", from: "me", time: "Yesterday 18:30", text: "Just bought the UI kit. It's so clean." },
      { id: "d2", from: "them", time: "Yesterday 18:44", text: "Thank you! The Figma link is in your library. Shout if you want the dark version too." },
    ],
  },
  {
    id: "c6",
    who: person("c6"),
    unread: 0,
    time: "Tue",
    messages: [
      { id: "e1", from: "them", time: "Tue 15:10", product: "whatsapp-business-automation" },
      { id: "e2", from: "them", time: "Tue 15:11", text: "I sent the setup video. Tell me when your auto-replies are live." },
      { id: "e3", from: "me", time: "Tue 16:02", text: "Done, it works. Thank you!" },
    ],
  },
  {
    id: "c3",
    who: person("c3"),
    unread: 0,
    time: "1 Dec",
    messages: [{ id: "f1", from: "them", time: "1 Dec 11:00", text: "Here's the first draft of your bio. Tell me what to change." }],
  },
  {
    id: "c5",
    who: person("c5"),
    request: true,
    unread: 1,
    time: "5h",
    messages: [{ id: "g1", from: "them", time: "Today 05:20", text: "Hi! I saw your store. Can I shoot product photos for your brand?" }],
  },
];

export const UPDATES: Update[] = [
  {
    id: "u1",
    who: person("c1"),
    slides: [
      { photo: "editing", text: "New lesson just dropped: speed ramps in CapCut.", product: "capcut-motion-masterclass", time: "2h" },
      { photo: "editingDark", text: "15% off the masterclass until Sunday.", time: "1h" },
    ],
  },
  { id: "u2", who: person("c4"), slides: [{ photo: "uiScreen", text: "UI kit v2 is live. Dark mode included.", product: "fintech-mobile-ui-kit", time: "4h" }] },
  { id: "u3", who: person("c2"), slides: [{ photo: "swatches", text: "Booking brand projects for January. 3 spots left.", time: "6h" }] },
  { id: "u4", who: person("c6"), slides: [{ photo: "laptopSofa", text: "New prompt pack drops Friday.", product: "prompt-engineering-for-creators", time: "9h" }] },
  { id: "u5", who: person("c5"), slides: [{ photo: "camerawoman", text: "Behind the scenes from Saturday's shoot.", time: "12h" }] },
  { id: "u6", who: person("c3"), slides: [{ photo: "typingHands", text: "Writing bios that sell. DM me.", time: "20h" }] },
];
