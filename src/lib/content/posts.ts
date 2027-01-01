import type { FaqItem } from "./services";

// Blog posts. Inline text supports **bold** and [label](href); hrefs starting
// with "/" stay on-site, anything else opens in a new tab.
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "figure"; src: string; alt: string; caption: string }
  | { type: "callout"; title: string; text: string; phone?: { label: string; href: string } };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  cover: { src: string; alt: string };
  /** 1200x675 JPG for link previews; LinkedIn and some messengers skip WebP. */
  shareImage: string;
  updatedAt?: string;
  keywords: string[];
  takeaways: string[];
  relatedServices: string[];
  relatedLocations: string[];
  body: PostBlock[];
  faqs: FaqItem[];
  /** FAQ section heading; defaults to "Questions we hear most". */
  faqTitle?: string;
};

export const posts: Post[] = [
  {
    slug: "side-sewer-seattle-who-owns-it",
    title: "Side Sewer in Seattle: Who Actually Owns the Pipe Under Your Yard",
    metaTitle: "Side Sewer Seattle: Who Owns the Pipe Under Your Yard",
    metaDescription:
      "In Seattle you own your side sewer all the way to the main under the street. Here is what that means, who pays for repairs, and how to check yours.",
    excerpt:
      "Water stops being yours at the meter. Power stops at the weatherhead. In Seattle, your sewer line runs all the way to the city main under the street, and every foot of it is yours.",
    category: "Homeowner guide",
    publishedAt: "2026-10-29",
    cover: {
      src: "/blog/side-sewer-seattle/who-owns-the-pipe.webp",
      alt: "Illustration of a Seattle house with its side sewer running from the foundation to the city sewer main under the street, labelled all of this is yours",
    },
    shareImage: "/blog/side-sewer-seattle/who-owns-the-pipe-share.jpg",
    takeaways: [
      "In Seattle you own your side sewer all the way to the public main, usually under the street.",
      "On many older blocks the line is shared with neighbors past the point where the pipes meet.",
      "A camera inspection is the only way to know what shape a buried line is in.",
    ],
    keywords: [
      "side sewer Seattle",
      "side sewer repair Seattle",
      "who owns the sewer line Seattle",
      "Seattle side sewer responsibility",
      "shared side sewer",
      "SPU side sewer",
      "sewer camera inspection Seattle",
      "trenchless sewer repair Seattle",
    ],
    relatedServices: ["sewer-inspection", "trenchless-sewer-repair", "pipe-bursting", "sewer-replacement"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: 'Most people in Seattle hear the words "side sewer" for the first time on a bad day. A toilet backs up and will not clear. Someone runs a camera down the line, turns the screen around, and points at a cracked section about forty feet out under the front lawn. Then they tell you it is yours to fix.',
      },
      {
        type: "p",
        text: "That lands badly, because it does not match how people assume utilities work. Water stops being your problem at the meter. Power stops at the weatherhead. Sewer does not work that way here, and the difference can be expensive.",
      },
      { type: "h2", id: "where-your-responsibility-ends", text: "Where your responsibility actually ends" },
      {
        type: "p",
        text: "[Seattle Public Utilities](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers) states it plainly: if you own your home or building, **you own your side sewer all the way to the public sewer main**. That main usually runs under the street out front. Everything between your house and that connection point is private pipe, and in Seattle the responsibility for maintaining and repairing it is written into the Municipal Code, Chapter 21.16.",
      },
      {
        type: "p",
        text: "So the line does not stop being yours at the property line. It does not stop at the sidewalk. It carries on under the planting strip, past the curb, and often under the street itself until it reaches the city's main. All of it is yours.",
      },
      {
        type: "p",
        text: "That is the part worth sitting with. A failure thirty feet out in the parking strip, under a tree the city planted, is still a private repair.",
      },
      {
        type: "figure",
        src: "/blog/side-sewer-seattle/where-your-side-sewer-ends.webp",
        alt: "Diagram showing a side sewer running from the house, past the property line, under the sidewalk and street to the city sewer main. Everything up to the main is the owner's; only the main belongs to SPU.",
        caption: "It does not stop at the property line. It carries on under the sidewalk, past the curb and under the street.",
      },
      { type: "h2", id: "shared-side-sewers", text: "The part that catches people out: shared side sewers" },
      {
        type: "p",
        text: "On a lot of older Seattle blocks, your pipe does not run on its own all the way to the main. It joins a neighbor's pipe first, and the combined line continues from there.",
      },
      {
        type: "p",
        text: "From the point where those pipes meet, you and your neighbors share responsibility for the rest of the run. The city treats everyone connected to that shared section as a responsible party. In practice, a failure on the shared stretch is a conversation with the people next door before it is a repair you book on your own.",
      },
      {
        type: "p",
        text: "If you do not know whether yours is shared, you do not have to guess. SPU keeps mapping records, and their side sewer team will help work out whether a repair is yours, shared, or theirs. They can also check whether the city already holds inspection footage of your connection.",
      },
      {
        type: "figure",
        src: "/blog/side-sewer-seattle/shared-side-sewers.webp",
        alt: "Diagram of two houses whose side sewers meet before reaching the city main. Each pipe is owned alone up to the meeting point; everything past it is shared responsibility.",
        caption: "A repair on the shared stretch is a conversation with the neighbors first. SPU keeps the mapping records and will help work out whose it is.",
      },
      { type: "h2", id: "check-your-side-sewer", text: "How to find out what shape yours is in" },
      {
        type: "p",
        text: "There is no way to judge a buried pipe from the surface. Slow drains, [gurgling from a floor drain](/services/drain-cleaning), a patch of lawn that stays green through a dry spell, or a smell near the cleanout are all worth taking seriously, but none of them tell you what is actually wrong.",
      },
      {
        type: "p",
        text: "A [camera inspection](/services/sewer-inspection) does. A self-leveling HD camera goes down the line and shows you the inside of the pipe in real time, including what it is made of, where the damage is, and how far out it sits. That last part matters, because depth and distance are what drive the cost of any repair.",
      },
      { type: "h2", id: "what-the-city-will-help-with", text: "What the city will actually help with" },
      {
        type: "p",
        text: "Side sewer work is not cheap, and anyone who quotes a number before looking inside the pipe is guessing. The real cost depends on how deep the line sits, how long the damaged run is, what the pipe is made of, and whether you are fixing one bad joint or the whole lateral.",
      },
      {
        type: "p",
        text: "Two things are worth knowing before you spend anything. SPU recommends getting **at least three bids** before you commit to repair work, which is sensible advice even though we are one of the people bidding. And if cost is the obstacle, the city offers interest-free loans for side sewer repair to low and fixed income customers.",
      },
      { type: "h2", id: "digging-is-not-the-only-option", text: "Digging up the yard is not the only option" },
      {
        type: "p",
        text: "The old approach was to open a trench along the length of the pipe, which means torn-up lawn, broken driveway, and several days of work. On most residential lines that is no longer necessary.",
      },
      {
        type: "p",
        text: "[Cured-in-place lining](/services/trenchless-sewer-repair) rebuilds the pipe from the inside. A resin-saturated liner is pulled or inverted through the existing line and cured hard against the pipe wall, leaving a smooth, jointless pipe inside the old one. Because there are no joints, there is nothing for roots to get into. Most residential laterals are inspected, lined and cured in a single visit, through one or two small access points rather than a trench across the garden.",
      },
      {
        type: "p",
        text: "Lining is not right for every pipe. If a line has collapsed, or the joints have shifted too far out of line, the honest answer is [pipe bursting](/services/pipe-bursting) or a [full replacement](/services/sewer-replacement) instead. That is a decision the camera footage makes for you, not something anyone should be guessing at over the phone.",
      },
      { type: "h2", id: "if-it-is-backing-up", text: "If it is backing up right now" },
      {
        type: "callout",
        title: "Call Seattle Public Utilities first",
        text: "Before you call anyone, report an active backup, flooding or spill to Seattle Public Utilities. They can tell you whether the problem sits on the city's side of the connection, and if it does, it is not your repair and not your bill.",
        phone: { label: "SPU (206) 386-1800", href: "tel:+12063861800" },
      },
      { type: "p", text: "If it turns out to be on your side, that is the point to bring in a crew." },
      {
        type: "p",
        text: "Gary's Pipelining is based in [Tukwila](/service-area/tukwila-wa) and works on side sewers across [Seattle](/service-area/seattle-wa), [Renton](/service-area/renton-wa), [Bellevue](/service-area/bellevue-wa), [Tacoma](/service-area/tacoma-wa) and [Federal Way](/service-area/federal-way-wa). Every job starts with an HD camera inspection, so you see the same footage we do before anyone talks about a repair. If the line can be lined, we line it, and your yard stays where it is.",
      },
      {
        type: "p",
        text: "Call **(206) 535-8460** for a free estimate, or any time at all if a line is backing up now.",
      },
    ],
    faqTitle: "Side sewer questions we hear most",
    faqs: [
      {
        q: "Who is responsible for the side sewer in Seattle?",
        a: "The property owner. Seattle Public Utilities states that if you own your home or building, you own your side sewer all the way to the public sewer main, which usually runs under the street. The responsibility to maintain and repair it is set out in Seattle Municipal Code Chapter 21.16.",
      },
      {
        q: "Does my side sewer stop being mine at the property line or sidewalk?",
        a: "No. It stays yours under the planting strip, past the curb and often under the street until it reaches the city's main. A failure thirty feet out in the parking strip is still a private repair.",
      },
      {
        q: "Who pays to fix a shared side sewer?",
        a: "From the point where your pipe joins a neighbor's, everyone connected to the shared section is a responsible party, so a failure there is a conversation with the neighbors first. SPU keeps mapping records and its side sewer team will help work out whether a repair is yours, shared or the city's.",
      },
      {
        q: "How much does side sewer repair cost in Seattle?",
        a: "It depends on how deep the line sits, how long the damaged run is, what the pipe is made of and whether you are fixing one joint or the whole lateral, which is why a camera inspection comes before any price. SPU recommends getting at least three bids, and the city offers interest-free side sewer repair loans to low and fixed income customers.",
      },
      {
        q: "Can a side sewer be repaired without digging up the yard?",
        a: "On most residential lines, yes. Cured-in-place lining rebuilds the pipe from the inside through one or two small access points, usually in a single visit. If the line has collapsed or the joints have shifted too far, pipe bursting or a full replacement is the honest answer.",
      },
      {
        q: "What should I do if my sewer is backing up right now?",
        a: "Report an active backup, flooding or spill to Seattle Public Utilities on (206) 386-1800 first. If the problem is on the city's side of the connection, it is not your repair or your bill. If it is on your side, call Gary's Pipelining on (206) 535-8460, any time.",
      },
    ],
  },
  {
    slug: "clay-cast-iron-orangeburg-pipe-seattle",
    title: "Clay, Cast Iron and Orangeburg: What's Actually Under Older Seattle Homes",
    metaTitle: "Orangeburg Pipe Seattle: Clay, Cast Iron and Your Sewer",
    metaDescription:
      "Most pre-1970 Seattle homes have clay, cast iron, or Orangeburg pipe under the yard, not PVC. Here is how each fails and how to find out which is yours.",
    excerpt:
      "Almost no pre-1970 Seattle sewer line is PVC. It is clay, cast iron, or a wood fiber pipe called Orangeburg, and which one you have changes how soon you need to act.",
    category: "Homeowner guide",
    publishedAt: "2026-11-12",
    cover: {
      src: "/blog/clay-cast-iron-orangeburg-pipe-seattle/whats-under-older-seattle-homes.webp",
      alt: "Illustration of a sewer line under a pre-1970 house, patched from clay, Orangeburg and cast iron sections, with the headline under a pre-1970 house the pipe is not PVC",
    },
    shareImage: "/blog/clay-cast-iron-orangeburg-pipe-seattle/whats-under-older-seattle-homes-share.jpg",
    takeaways: [
      "Pre-1970 Seattle sewer lines are clay, cast iron or Orangeburg, and one line can be all three patched together.",
      "Orangeburg was rated for about 50 years and starts to lose its round shape near 30, so most of what is left is past its service life.",
      "A camera inspection is the only way to know which pipe you have and whether lining or replacement fits.",
    ],
    keywords: [
      "orangeburg pipe Seattle",
      "clay sewer pipe Seattle",
      "cast iron sewer pipe Seattle",
      "old sewer line Seattle",
      "sewer camera inspection Seattle",
      "trenchless sewer repair Seattle",
      "pipe bursting Seattle",
    ],
    relatedServices: ["sewer-inspection", "trenchless-sewer-repair", "pipe-bursting", "sewer-replacement"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "Every Seattle home built before the 1970s has a sewer line running from the house to the street, and almost none of it is PVC. It is clay, cast iron, or a wood fiber pipe called Orangeburg, and which one you have changes how worried you should be and how soon you need to deal with it.",
      },
      {
        type: "p",
        text: "None of the three were built to last forever, and at least one of them is already well past the service life it was built for. A camera run down the line is the only way to know for certain which material is under your yard, and that one answer usually decides everything else.",
      },
      { type: "h2", id: "age-does-not-tell-you", text: "Why your home's age does not tell you which pipe you have" },
      {
        type: "p",
        text: "A house built in 1925 does not necessarily still have its original 1925 pipe. Sewer lines get patched and partially replaced over decades, so it is common for one line to be clay near the street, cast iron near the house, and a section of Orangeburg in between from a repair done sometime in the 1950s or 60s. The build date tells you what is likely, not what is actually down there.",
      },
      {
        type: "figure",
        src: "/blog/clay-cast-iron-orangeburg-pipe-seattle/three-pipe-materials-fail.webp",
        alt: "Diagram of how each older sewer pipe fails: clay at its rigid joints, cast iron as the wall thins from wet soil outside and sewer gas inside, and Orangeburg as soil pressure flattens the bore",
        caption: "The build date tells you what is likely, not what is there. One line can be all three, patched together over decades.",
      },
      { type: "h2", id: "clay-pipe", text: "Clay pipe: the original material, and still common under pre-1960s homes" },
      {
        type: "p",
        text: "Vitrified clay was the standard sewer pipe for most of the 20th century, and the clay itself is genuinely durable, often good for 50 to 100 years. The weak point is not the pipe, it is the joints. Clay was laid in short two to three foot sections, each sealed into the next with mortar or a tar based compound that does not flex. Decades of ground movement and freeze and thaw cycles work those rigid joints loose just enough for roots to find their way in and for sections to shift out of line.",
      },
      { type: "h2", id: "cast-iron-pipe", text: "Cast iron pipe: strong, but Seattle's soil works on it from both sides" },
      {
        type: "p",
        text: "Cast iron shows up as drain stacks inside the house and often as the section of lateral closest to the foundation in homes built up through the early 1960s. It fails from the outside first. Seattle's clay heavy soil holds moisture for most of the year, and that constant dampness corrodes cast iron steadily at its joints and at any low point where water sits. It can fail from the inside too, since the gases in a sewer line combine with moisture to form a mild acid that thins the pipe wall over enough decades. Where a cast iron stack meets a clay or Orangeburg lateral is also usually the weakest joint in the whole run.",
      },
      { type: "h2", id: "orangeburg-pipe", text: "Orangeburg pipe: a wartime substitute that was never meant to be permanent" },
      {
        type: "p",
        text: "Orangeburg is layers of wood pulp fiber pressed together and bound with tar, named for the New York town where most of it was made. It became the standard sewer pipe for new homes from roughly the mid 1940s through the late 1960s, when a wartime cast iron shortage and a postwar building boom created demand for something cheap, light, and fast to install. It was also only ever rated for about 50 years of service under ideal conditions, and it starts to lose its round shape under the weight of the surrounding soil around the 30 year mark. A pipe installed during that boom is now 56 to 81 years old, which puts most of what is still in the ground well past the point it was built to handle.",
      },
      {
        type: "figure",
        src: "/blog/clay-cast-iron-orangeburg-pipe-seattle/orangeburg-clock.webp",
        alt: "Timeline showing Orangeburg installed in 1945 is now 81 years old and installed in 1970 is now 56 years old, both past its roughly 50 year service life",
        caption: "Good for about 50 years. Both ends of the install window are past that today.",
      },
      { type: "h2", id: "failing-line-signs", text: "What a failing line actually looks like day to day" },
      {
        type: "p",
        text: "A joint pulling apart or a pipe losing its shape rarely announces itself all at once. More often it shows up as slow drains in more than one fixture at the same time, gurgling from a toilet or floor drain when another fixture runs, a backup that clears on its own and returns within a few days, a sewer smell near a cleanout or a low spot in the yard, or a patch of grass that stays unusually green or soggy over where the line runs.",
      },
      { type: "h2", id: "find-out-which-pipe", text: "How to find out which sewer pipe you actually have" },
      {
        type: "p",
        text: "Guessing from the house's age, or from what a neighbor's line turned out to be, is not a plan. A [camera inspection](/services/sewer-inspection) settles it directly. Gary's runs a self-leveling HD camera through the existing cleanout or a small access point, records the full length of the line, and uses a sonde transmitter to mark the exact depth and position of anything it finds, whether that is a root intrusion, a cracked joint, or a flattened section of pipe. You get the footage and a plain language summary before anyone talks about a repair.",
      },
      { type: "h2", id: "after-the-camera", text: "What happens after the camera goes down" },
      {
        type: "p",
        text: "If the line is structurally sound and the problem is open joints or root intrusion, [lining it from the inside](/services/trenchless-sewer-repair) with a cured-in-place liner fixes it without digging up the yard, and a standard residential lateral is often inspected, lined, and cured in one visit. If an Orangeburg section has already flattened too far, or a cast iron or clay section has collapsed, lining will not hold, and [pipe bursting](/services/pipe-bursting) or a [full replacement](/services/sewer-replacement) is the straightforward answer. Either way, the camera decides it, not a guess from the curb.",
      },
      {
        type: "figure",
        src: "/blog/clay-cast-iron-orangeburg-pipe-seattle/line-or-pull-new-pipe.webp",
        alt: "Two repair options: a cured-in-place liner for a pipe that still holds its shape, or a bursting head that pulls a new pipe through a flattened or collapsed one",
        caption: "Lining needs a host pipe that still holds its shape. That is the first thing the camera has to settle.",
      },
      {
        type: "p",
        text: "Gary's Pipelining runs camera inspections across [Seattle](/service-area/seattle-wa), [Tukwila](/service-area/tukwila-wa), [Renton](/service-area/renton-wa), [Bellevue](/service-area/bellevue-wa), [Tacoma](/service-area/tacoma-wa) and [Federal Way](/service-area/federal-way-wa), and can tell you on the spot whether what is under your home is clay, cast iron, or Orangeburg, and what shape it is in. Call **(206) 535-8460** to get one scheduled.",
      },
    ],
    faqs: [
      {
        q: "What kind of sewer pipe is under a pre-1970 Seattle home?",
        a: "Almost always clay, cast iron or Orangeburg, not PVC. Lines are patched over decades, so one line can contain all three, and a camera inspection is the only way to know for certain.",
      },
      {
        q: "What is Orangeburg pipe?",
        a: "Layers of wood pulp fiber pressed together and bound with tar. It was the standard sewer pipe for new homes from roughly the mid 1940s through the late 1960s, was rated for about 50 years, and starts to lose its round shape around 30.",
      },
      {
        q: "Why do clay sewer pipes fail?",
        a: "The clay itself is durable, often 50 to 100 years, but the rigid joints every two to three feet work loose with ground movement, letting roots in and sections shift out of line.",
      },
      {
        q: "Can an old Orangeburg or clay sewer line be lined instead of replaced?",
        a: "If the pipe still holds its shape, a cured-in-place liner can seal the joints from the inside without digging up the yard. If a section has flattened or collapsed, pipe bursting or a full replacement is the straightforward answer. The camera footage decides which.",
      },
    ],
  },
  {
    slug: "tree-roots-sewer-line-seattle",
    title: "Tree Roots in Your Sewer Line: Why Seattle Homes Get Them and How to Stop Them for Good",
    metaTitle: "Tree Roots in Sewer Line Seattle: Causes and Permanent Fix",
    metaDescription:
      "Mature trees and aging pipe joints are a bad combination. Here is how roots get into a Seattle sewer line, and what actually keeps them out.",
    excerpt:
      "A root cannot punch through a sound pipe. It follows moisture into a loose joint, and cutting it out does not close the way in.",
    category: "Homeowner guide",
    publishedAt: "2026-11-17",
    cover: {
      src: "/blog/tree-roots-sewer-line-seattle/roots-find-the-gap.webp",
      alt: "Illustration of a tree root growing down into a loose joint in a sewer pipe, with the headline roots do not break your sewer pipe, they find the gap",
    },
    shareImage: "/blog/tree-roots-sewer-line-seattle/roots-find-the-gap-share.jpg",
    takeaways: [
      "Roots follow moisture into a loose joint or hairline crack. They do not punch through sound pipe.",
      "A rooter machine clears a blocked line fast, but it does not close the joint the roots came through.",
      "A cured-in-place liner leaves a jointless pipe inside the old one, so there is nothing left for a root to follow.",
    ],
    keywords: [
      "tree roots in sewer line Seattle",
      "tree roots sewer line",
      "root intrusion sewer pipe",
      "sewer line roots Seattle",
      "trenchless sewer lining Seattle",
      "rooter service Seattle",
    ],
    relatedServices: ["sewer-inspection", "rooter-service", "hydro-jetting", "trenchless-sewer-repair"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "Most homeowners do not think about tree roots until a plumber pulls the cable back wrapped in them. A drain that was fine last week starts gurgling, slows down, and then backs up outright, and somewhere under the yard a sewer line has roots growing straight through a joint.",
      },
      {
        type: "p",
        text: "Root intrusion is one of the common reasons a sewer line backs up, and Seattle has the ingredients: mature trees, older clay and cast iron pipe, and plenty of rain. Here is how roots get in, the warning signs, and what actually keeps them out.",
      },
      { type: "h2", id: "how-roots-get-in", text: "Why roots find the pipe in the first place" },
      {
        type: "p",
        text: "A root does not punch through a solid pipe wall. What it follows is moisture and air leaking out through a joint, a hairline crack, or an old seal that has loosened with age. Once a fine root finds that gap it grows in, and the joint keeps widening to let a thicker root in behind it. Left alone, the root mass keeps filling the pipe.",
      },
      {
        type: "figure",
        src: "/blog/tree-roots-sewer-line-seattle/how-roots-get-in.webp",
        alt: "Three steps: a loose joint leaks moisture, a fine root follows it in and the joint widens, and the root mass fills the pipe and restricts the flow",
        caption: "A pipe with tight, sound joints gives roots nowhere to start. The pipe's condition and the roots are the same conversation.",
      },
      { type: "h2", id: "why-seattle", text: "Why older Seattle lines are exposed" },
      {
        type: "p",
        text: "A lot of Seattle was built before PVC was standard, so many homes still run on clay or cast iron under yards with mature trees. Clay pipe has rigid joints every two to three feet, and ground movement can work them loose. Older cast iron corrodes and cracks. Each of those is a gap a root can follow. Our guide to [what is under older Seattle homes](/blog/clay-cast-iron-orangeburg-pipe-seattle) covers each material.",
      },
      {
        type: "p",
        text: "Wet weather matters too. Rain saturates the soil, so roots have moisture to follow, and heavy flow through a partly blocked line is when a backup tends to show itself.",
      },
      { type: "h2", id: "warning-signs", text: "The warning signs worth paying attention to" },
      {
        type: "p",
        text: "A line with root intrusion rarely fails all at once. It usually tells you first: a drain that gurgles when another fixture runs, a toilet that is slower to clear than it used to be, or the same drain backing up every few months in roughly the same spot. None of those symptoms prove it is roots, but they are exactly the pattern a [camera inspection](/services/sewer-inspection) is built to check.",
      },
      { type: "h2", id: "cutting-roots", text: "Why cutting the roots out does not fix the real problem" },
      {
        type: "p",
        text: "A [rooter machine](/services/rooter-service), a motorized cable with a rotating cutting head, clears a blocked line fast, often the same day. That matters when a line is backed up right now.",
      },
      {
        type: "p",
        text: "What it does not do is fix the joint the roots came in through. Unless that entry point is sealed, the roots can grow back, and the same callout happens again. A line that backs up at the same spot over and over is telling you the joint is the problem, not the roots.",
      },
      {
        type: "figure",
        src: "/blog/tree-roots-sewer-line-seattle/rooter-or-liner.webp",
        alt: "Comparison: a rooter machine clears the line fast but leaves the joint the roots came through, while a cured-in-place liner leaves a jointless pipe with nothing for a root to follow",
        caption: "The camera decides which one fits, not a guess from the curb.",
      },
      { type: "h2", id: "permanent-fix", text: "The permanent fix: a liner with no joints left to find" },
      {
        type: "p",
        text: "The alternative is to stop giving roots a place to start. [Trenchless lining](/services/trenchless-sewer-repair) rebuilds the pipe from the inside: a resin-saturated liner is pulled or inverted through the existing line and cured hard against the pipe wall, leaving a smooth, jointless pipe inside the old one. With no joints, there is nothing for a root to follow in. Most residential laterals are inspected, lined and cured in a single visit, through one or two small access points rather than a trench across the yard.",
      },
      {
        type: "p",
        text: "Before any lining, the line is camera-inspected and [hydro jetted](/services/hydro-jetting) clean, so the repair is based on what is actually in the pipe, and a final camera pass confirms the result. Lining needs a pipe that still holds its shape. If a section has collapsed, the answer is [pipe bursting](/services/pipe-bursting) or a [full replacement](/services/sewer-replacement), and the camera settles which.",
      },
      { type: "h2", id: "if-roots-recur", text: "If roots keep coming back at your place" },
      {
        type: "p",
        text: "A one-off root clear is a reasonable fix for a one-time problem. A line that backs up at the same spot every year is telling you something different.",
      },
      {
        type: "p",
        text: "Gary's Pipelining works on root-related sewer problems across [Seattle](/service-area/seattle-wa), [Tukwila](/service-area/tukwila-wa), [Renton](/service-area/renton-wa), [Bellevue](/service-area/bellevue-wa), [Tacoma](/service-area/tacoma-wa) and [Federal Way](/service-area/federal-way-wa). The camera comes first, so you know whether a rooter visit will hold or whether it is time to line the pipe. Call **(206) 535-8460** for a free estimate, or any time at all if a line is backing up now.",
      },
    ],
    faqs: [
      {
        q: "How do tree roots get into a sewer line?",
        a: "Roots follow moisture and air leaking out through a loose joint, a hairline crack or an old seal. They do not punch through sound pipe. Once a fine root finds a gap it grows in, and the joint widens to let a thicker root follow.",
      },
      {
        q: "Does a rooter machine fix tree roots in a sewer line?",
        a: "It clears the blockage fast, often the same day, which matters when a line is backed up. It does not seal the joint the roots came through, so the roots can come back.",
      },
      {
        q: "How do you stop tree roots from coming back?",
        a: "Close the way in. A cured-in-place liner leaves a smooth, jointless pipe inside the old one, so there are no joints left for roots to follow. A camera inspection first confirms the pipe is a good fit for lining.",
      },
      {
        q: "Is lining a sewer line a one-day job?",
        a: "On most residential laterals the line is inspected, lined and cured in a single visit, through one or two small access points. If a section has collapsed, pipe bursting or a full replacement is the straightforward answer.",
      },
    ],
  },
  {
    slug: "sewer-camera-inspection-seattle",
    title: "What a Sewer Camera Inspection Actually Shows You",
    metaTitle: "Sewer Camera Inspection Seattle: What the Camera Shows",
    metaDescription:
      "A sewer camera inspection in Seattle shows what is wrong under your yard: roots, cracks and bellies, before you pay to fix the wrong thing.",
    excerpt:
      "A camera goes down the line, records what is there, and marks each defect above ground. Here is what it shows and what usually happens next.",
    category: "Homeowner guide",
    publishedAt: "2026-11-18",
    cover: {
      src: "/blog/sewer-camera-inspection-seattle/camera-shows-the-defect.webp",
      alt: "Illustration of a sewer camera in a pipe with a locator marker above ground, with the headline know what is wrong before you pay to fix the wrong thing",
    },
    shareImage: "/blog/sewer-camera-inspection-seattle/camera-shows-the-defect-share.jpg",
    takeaways: [
      "A camera records the whole line, and a sonde locator marks each defect above ground.",
      "Roots, offset joints, bellies, cracks, corrosion and buildup are the six findings that show up again and again.",
      "What fixes the line depends on the footage, so the repair matches the problem instead of a guess.",
    ],
    keywords: [
      "sewer camera inspection Seattle",
      "sewer scope Seattle",
      "sewer line camera inspection",
      "sewer line problems Seattle",
    ],
    relatedServices: ["sewer-inspection", "hydro-jetting", "trenchless-sewer-repair", "sewer-replacement"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "A drain that clears after a plunge and then slows again a few weeks later. A gurgle from the tub whenever the washing machine drains. A backup that seems to come out of nowhere and then clears on its own. These are the moments most homeowners call a plumber, and a snake or a round of hydro jetting is often exactly the right fix.",
      },
      {
        type: "p",
        text: "The problem is paying for that fix without knowing what is actually wrong under the yard. A line that keeps backing up for a structural reason will keep backing up no matter how many times it gets cleared. A sewer camera inspection answers the question directly: a camera goes down the line, records what is there, and shows the defect on video instead of leaving it to a theory.",
      },
      { type: "h2", id: "how-it-works", text: "How a sewer camera inspection works" },
      {
        type: "p",
        text: "The process is simple. A technician feeds a self-leveling HD camera through an existing cleanout or access point and records the full length of the line, narrating defects as they appear. A sonde transmitter travels with the camera and locates each defect from above ground, so a problem seen on camera can be marked on the lawn. No digging happens at this stage. You get the video and a plain-language written report, and any repair recommendation follows from what the footage shows.",
      },
      { type: "h2", id: "what-the-camera-shows", text: "What the camera actually shows" },
      {
        type: "p",
        text: "Six things show up on a sewer camera again and again, and a line can have more than one at once:",
      },
      {
        type: "figure",
        src: "/blog/sewer-camera-inspection-seattle/six-things-a-camera-finds.webp",
        alt: "Six sewer line defects a camera finds: root intrusion, offset joints, bellies, cracks and fractures, corrosion, and blockages and buildup",
        caption: "A line can have more than one at once. Each one is seen on video, not guessed at.",
      },
      {
        type: "p",
        text: "**Root intrusion** is a root that has worked into a joint or hairline crack and fanned out inside the pipe, often restricting flow long before a backup. **Offset or separated joints** are sections that have shifted apart, letting soil and roots in and sewage out. **Bellies** are low spots where the pipe has sagged and waste pools instead of draining. **Cracks and fractures** are damage in the pipe wall from ground movement, age or roots. **Corrosion** is old pipe material, most often cast iron or Orangeburg, breaking down rather than just blocked. **Blockages and buildup** are grease, sediment or scale narrowing the usable width of the pipe.",
      },
      {
        type: "p",
        text: "Roots deserve their own explanation, because they are the finding most often behind a repeat backup. Our guide to [tree roots in sewer lines](/blog/tree-roots-sewer-line-seattle) explains how they get in and what keeps them out.",
      },
      { type: "h2", id: "older-seattle-homes", text: "Why it matters in older Seattle homes" },
      {
        type: "p",
        text: "Many Seattle homes were built before the 1970s, when clay and cast iron were standard sewer pipe materials, not PVC. Those are also the materials where root intrusion and corrosion show up most. Our guide to [what is under older Seattle homes](/blog/clay-cast-iron-orangeburg-pipe-seattle) covers each one.",
      },
      {
        type: "p",
        text: "A camera also helps tell two situations apart. Parts of Seattle have combined sewer systems, and heavy rain can overload them and cause a backup that has little to do with your own line. Looking inside the line shows whether the problem is yours or not, instead of assuming the worst, or the best, about a line nobody has looked at. If you are not sure where your responsibility ends, see [who owns the pipe under your yard](/blog/side-sewer-seattle-who-owns-it).",
      },
      { type: "h2", id: "when-to-scope", text: "When it is worth scoping the line" },
      {
        type: "p",
        text: "**A drain or backup that keeps coming back,** even after clearing it. That usually means the cause is structural rather than a simple clog.",
      },
      {
        type: "p",
        text: "**Buying or selling a home with an older sewer line** and no inspection history. A pre-purchase scope can catch problems no walkthrough would, and you keep the footage for the purchase decision or an insurance claim. Our guide to [scoping the sewer before you buy](/blog/sewer-inspection-before-buying-a-house-seattle) covers timing and cost.",
      },
      {
        type: "p",
        text: "**Major tree or landscaping work near the line,** since roots can shift or re-enter even after a tree is removed.",
      },
      {
        type: "p",
        text: "**An older home with no known inspection history,** simply to know what is down there before it becomes a weekend emergency.",
      },
      { type: "h2", id: "what-it-costs", text: "What a sewer camera inspection costs" },
      {
        type: "p",
        text: "The price depends mostly on the length of the line, the pipe material, and how hard the access point is to reach. A short, straightforward run is the simplest case, while a long or older line, or an access point that takes work to reach, adds to it. Call for a quote for your property. Whatever the inspection finds is quoted separately, since the inspection and the repair are two different jobs.",
      },
      { type: "h2", id: "after-the-inspection", text: "What happens after the inspection" },
      {
        type: "p",
        text: "You get the video and the written report first, and there is no obligation to book a repair with us. What fixes a line depends on what the camera found. Buildup and light root intrusion are usually a [hydro jetting](/services/hydro-jetting) job. A cracked, offset or root-damaged section in an otherwise sound line is often a candidate for [trenchless repair](/services/trenchless-sewer-repair), which relines the pipe through the existing access point instead of digging up the yard. A line with collapse or damage across a long stretch is where [full replacement](/services/sewer-replacement) is the honest answer.",
      },
      {
        type: "figure",
        src: "/blog/sewer-camera-inspection-seattle/match-the-fix.webp",
        alt: "Each camera finding matched to its repair: buildup or light roots to hydro jetting, a cracked or offset section to trenchless lining, and collapse over a long stretch to full replacement",
        caption: "The point is not paying for the wrong fix twice. What fits depends entirely on the footage.",
      },
      {
        type: "p",
        text: "Gary's Pipelining offers sewer camera inspections across [Seattle](/service-area/seattle-wa), [Tacoma](/service-area/tacoma-wa), [Bellevue](/service-area/bellevue-wa), [Renton](/service-area/renton-wa), [Tukwila](/service-area/tukwila-wa) and [Federal Way](/service-area/federal-way-wa). See [what a sewer inspection includes](/services/sewer-inspection), then call **(206) 535-8460** to schedule.",
      },
    ],
    faqs: [
      {
        q: "What does a sewer camera inspection show?",
        a: "Root intrusion, offset or separated joints, bellies, cracks and fractures, corrosion in old pipe, and blockages or buildup. A line can have more than one at once, and a sonde locator marks each defect above ground.",
      },
      {
        q: "Do I need to be home for a sewer camera inspection?",
        a: "Not necessarily. The technician needs access to a cleanout or other entry point, and the video report can be sent directly to you.",
      },
      {
        q: "Should I scope the sewer line before buying a house?",
        a: "Yes, on an older home especially. A sewer scope before closing can catch problems a visual walkthrough never would, and you keep the footage.",
      },
      {
        q: "Am I obligated to book a repair after the inspection?",
        a: "No. The inspection is the deliverable. You get the footage and a written report, and what you do with the findings is up to you.",
      },
    ],
  },
  {
    slug: "signs-failing-sewer-line-seattle",
    title: "8 Signs of a Failing Sewer Line in Seattle (And What to Do Before It Backs Up)",
    metaTitle: "8 Signs of a Failing Sewer Line in Seattle",
    metaDescription:
      "Discover 8 signs of a failing sewer line in Seattle, what causes them, and when to schedule a professional sewer inspection.",
    excerpt:
      "Slow drains, gurgling toilets and clogs that keep coming back can point to the main line. Here are the 8 signs to watch for and what to do next.",
    category: "Homeowner guide",
    publishedAt: "2026-11-23",
    cover: {
      src: "/blog/signs-failing-sewer-line-seattle/beneath-your-home.webp",
      alt: "Illustration of the sewer line beneath a Seattle home showing root intrusion at a damaged joint, a separated pipe connection, a sagging belly and a cracked pipe before the public sewer main",
    },
    shareImage: "/blog/signs-failing-sewer-line-seattle/beneath-your-home-share.jpg",
    takeaways: [
      "Several slow drains at once, gurgling and clogs that keep returning point further down the line than one fixture.",
      "Sewage backing up into a tub or floor drain is urgent: stop using water and call for help.",
      "A camera inspection finds the cause first, so the fix matches the problem instead of a guess.",
    ],
    keywords: [
      "failing sewer line Seattle",
      "signs of a failing sewer line",
      "sewer line problems Seattle",
      "main sewer line symptoms",
      "sewer line inspection Seattle",
      "sewer backup warning signs",
      "side sewer Seattle",
      "trenchless sewer repair Seattle",
    ],
    relatedServices: ["sewer-inspection", "drain-cleaning", "trenchless-sewer-repair", "sewer-replacement"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "A sewer line can develop problems long before wastewater enters your home. Early clues may include a toilet that bubbles after a flush, several slow drains, or an unpleasant smell that keeps returning.",
      },
      {
        type: "p",
        text: "These symptoms have several possible causes, but when they recur together, they may point to a main sewer line problem. Recognizing them early can help Seattle homeowners limit damage.",
      },
      { type: "h2", id: "eight-signs", text: "8 signs of a failing sewer line" },
      {
        type: "p",
        text: "**1. Multiple drains are slowing down.** One slow sink may have a local clog. If several fixtures, such as a shower, toilets, and sinks, begin draining slowly around the same time, the restriction may be farther down the drainage system. A shared drain or main sewer line could be involved.",
      },
      {
        type: "figure",
        src: "/blog/signs-failing-sewer-line-seattle/one-drain-or-the-main.webp",
        alt: "Illustration comparing one slow drain in a single bathroom, which is usually a local or branch clog, with several slow and gurgling fixtures across the house that point to a shared drain or the main sewer line, and wastewater backing up into a basement",
        caption: "One slow drain is usually a local clog. Several at once point further down the line.",
      },
      {
        type: "p",
        text: "**2. Toilets and drains gurgle.** Bubbling after a flush or gurgling when the washing machine drains can indicate trapped air or restricted wastewater flow. Repeated noises across fixtures deserve attention, particularly with slow drains or recurring clogs.",
      },
      {
        type: "p",
        text: "**3. Clogs keep coming back.** A drain that repeatedly clogs after being cleared may have an underlying problem. Tree roots, damaged joints, or sagging pipe sections can create places where waste and debris collect. Clearing the immediate blockage may not fix the cause. If the same problem returns, consider a professional [sewer inspection](/services/sewer-inspection).",
      },
      {
        type: "p",
        text: "**4. You notice persistent sewer odors.** A lingering sewage smell in a basement, bathroom, or yard deserves investigation. Damaged connections, dry plumbing traps, and ventilation problems can all cause odors, so smell alone cannot confirm underground pipe damage.",
      },
      {
        type: "p",
        text: "**5. Your yard has unusually wet or green patches.** A patch of grass that stays greener than the surrounding lawn, or ground that remains unusually wet, may indicate an underground leak. However, irrigation problems, poor drainage, and leaking water lines can cause similar changes. Have persistent changes along the suspected sewer route checked.",
      },
      {
        type: "p",
        text: "**6. Wastewater backs up into tubs or floor drains.** This is an urgent warning sign. Wastewater rising in a bathtub when a toilet is flushed, or sewage appearing in a basement floor drain, can indicate a serious blockage or sewer problem.",
      },
      {
        type: "callout",
        title: "Sewage coming back up? Stop using water",
        text: "Stop using water throughout the home. Keep children and pets away, avoid contact with sewage, and contact a plumbing professional. Follow [Seattle Public Utilities' sewer backup guidance](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/backups) and take precautions around electrical hazards.",
      },
      {
        type: "p",
        text: "**7. The ground above your sewer line starts settling.** An unexplained depression or sunken patch along the suspected sewer route deserves investigation. In some cases, damaged joints allow surrounding soil to enter a pipe. Soil movement can contribute to voids beneath the surface and ground settlement. Not every sunken area indicates sewer damage. Keep people and vehicles away until unstable ground is assessed.",
      },
      {
        type: "p",
        text: "**8. Your older home has no sewer inspection history.** This is not proof of sewer failure, but it is a reason to consider an inspection. Older Seattle properties may have clay, cast-iron, or Orangeburg pipe, and some lines contain a mix of materials from previous repairs. Age alone does not determine pipe condition. A camera inspection can help identify visible defects, root intrusion, and other concerns. Read our guide to [older sewer pipe materials in Seattle homes](/blog/clay-cast-iron-orangeburg-pipe-seattle).",
      },
      { type: "h2", id: "side-sewer", text: "Why Seattle homeowners should understand their side sewer" },
      {
        type: "p",
        text: "A side sewer carries wastewater from a property to the public sewer main. Seattle Public Utilities says property owners are generally responsible for their side sewer up to its connection with the public main. Shared side sewers can involve additional maintenance responsibilities.",
      },
      {
        type: "figure",
        src: "/blog/side-sewer-seattle/where-your-side-sewer-ends.webp",
        alt: "Diagram showing a side sewer running from the house, past the property line, under the sidewalk and street to the city sewer main. Everything up to the main is the owner's; only the main belongs to SPU.",
        caption: "It does not stop at the property line. It runs all the way to the city main under the street.",
      },
      {
        type: "p",
        text: "Learn more about responsibilities from [Seattle Public Utilities' side sewer resource](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers), or read our guide to [who owns the side sewer in Seattle](/blog/side-sewer-seattle-who-owns-it).",
      },
      { type: "h2", id: "what-to-do", text: "What should you do if you notice these warning signs?" },
      {
        type: "p",
        text: "Symptoms do not automatically mean the entire line needs replacing. First, identify the cause. A camera inspection lets a technician look for cracks, root intrusion, offset joints, blockages, and sagging sections. Gary's Pipelining & Drain Cleaning offers [sewer inspection services](/services/sewer-inspection).",
      },
      {
        type: "p",
        text: "Depending on the findings, possible solutions include [drain cleaning](/services/drain-cleaning), which removes debris and obstructions that restrict wastewater flow; [trenchless sewer repair](/services/trenchless-sewer-repair), where pipe lining or pipe bursting may repair certain pipes while reducing excavation, when conditions allow; and [sewer replacement](/services/sewer-replacement) for severely damaged or collapsed sections.",
      },
      {
        type: "p",
        text: "The right approach depends on pipe condition and site layout. Trenchless repair is not suitable for every line. For more on sewage exposure risks, see the [EPA's sanitary sewer overflow guidance](https://www.epa.gov/npdes/sanitary-sewer-overflow-sso-frequent-questions).",
      },
      {
        type: "callout",
        title: "Get your sewer line checked before it backs up",
        text: "Investigate recurring symptoms before wastewater enters your home. Gary's Pipelining & Drain Cleaning provides sewer inspections, trenchless repairs, and sewer replacement in the Seattle area. Call or [request your free estimate](/contact).",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqTitle: "Sewer line questions we hear most",
    faqs: [
      {
        q: "How do I know if my main sewer line is failing?",
        a: "Several slow drains, recurring clogs, gurgling toilets, persistent odors, and wastewater backups can indicate a main sewer line problem. These symptoms are not conclusive; an inspection can help identify the cause.",
      },
      {
        q: "Can a sewer line fail without warning?",
        a: "Yes. A line can become blocked or collapse unexpectedly. Recurring drainage problems, unusual odors, and changes in your yard may provide earlier clues.",
      },
      {
        q: "How often should a sewer line be inspected?",
        a: "No schedule fits every home. Pipe material, age, repair history, and recurring symptoms all matter.",
      },
      {
        q: "Does sewer line repair always require digging?",
        a: "No. Trenchless methods can reduce excavation when the pipe and site conditions are suitable. Severely damaged or collapsed sections may require traditional excavation.",
      },
    ],
  },
  {
    slug: "water-service-line-repair-seattle",
    title: "Water Service Line Repair in Seattle: Who Pays for the Pipe From the Meter to Your House?",
    metaTitle: "Seattle Water Service Line Repair: Who Pays?",
    metaDescription:
      "Learn who pays for a leaking Seattle water service line, where SPU responsibility ends, and what to do before repairs are covered.",
    excerpt:
      "A high bill, a wet patch of lawn, low pressure everywhere. Before anyone digs, find out whether the leak is on your side of the city's union or SPU's.",
    category: "Homeowner guide",
    publishedAt: "2026-11-25",
    cover: {
      src: "/blog/water-service-line-repair-seattle/meter-to-house-whose-pipe.webp",
      alt: "Diagram of a Seattle water service: the water main under the street feeds the meter, SPU's side ends at the city union beside the meter, and the private line from the union to the house belongs to the homeowner",
    },
    shareImage: "/blog/water-service-line-repair-seattle/meter-to-house-whose-pipe-share.jpg",
    takeaways: [
      "SPU's water service ends at the city's union by the meter. The private line from there to the house is the owner's to maintain.",
      "A 30-minute meter test with everything off tells you whether a leak is inside the house or underground.",
      "SPU must inspect any repaired or replaced line before it is covered, and won't accept photos instead.",
    ],
    keywords: [
      "water service line repair Seattle",
      "Seattle water line leak repair",
      "private water line repair Seattle",
      "Seattle water service line replacement",
      "SPU water service union",
      "water meter leak detection",
      "trenchless water line replacement",
      "water main repair Seattle",
    ],
    relatedServices: ["water-main-repair", "pipe-bursting", "trenchless-sewer-repair"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "A water bill jumps. A patch of lawn stays wet. Pressure drops all over the house. Before anyone digs, Seattle homeowners need to know whether the leak is on their side or on Seattle Public Utilities' (SPU's) side.",
      },
      {
        type: "p",
        text: "The water service line brings drinking water in from the public main. It is a different pipe from the side sewer, which carries wastewater out. For that one, see our guide to [Seattle side sewer responsibility](/blog/side-sewer-seattle-who-owns-it).",
      },
      { type: "h2", id: "where-spu-ends", text: "Where does SPU's water service end?" },
      {
        type: "p",
        text: "SPU's service runs from the water main, through the meter, to the **city's union**, the fitting where private pipe is allowed to connect. From that union to the building's plumbing, the line is private and the property owner maintains it.",
      },
      {
        type: "p",
        text: "So \"from the meter to the house\" is useful shorthand, but the official boundary is the union. SPU's [private water line requirements](https://www.seattle.gov/utilities/construction-resources/water/water-line-inspections) say the customer's pipe must connect to the city's union only. If you are unsure where it sits on your property, ask SPU.",
      },
      { type: "h2", id: "who-pays", text: "Who pays for a water service line leak?" },
      {
        type: "p",
        text: "Leaks past the city union are generally the owner's to repair. If you suspect the leak is on SPU's side, contact SPU.",
      },
      {
        type: "p",
        text: "SPU offers billing adjustments for most types of leaks, but approval is not automatic. Under its [leak adjustment requirements](https://www.seattle.gov/utilities/your-services/accounts-and-payments/bills-and-payments/my-bill-seems-too-high/leak-adjustments), the repair must be completed within 60 days of the first high bill. For an underground leak between the meter and the house, an inspection is required, so contact SPU before the repair is covered. Call **(206) 684-5800** to ask about eligibility.",
      },
      { type: "h2", id: "four-signs", text: "Four signs your water service line may be leaking" },
      {
        type: "p",
        text: "No single symptom confirms a service line leak, but these are the clues to watch for.",
      },
      {
        type: "p",
        text: "**1. An unexplained high water bill.** Compare usage with your normal pattern for the same season.",
      },
      {
        type: "p",
        text: "**2. A meter that moves with the water off.** Turn off faucets and water-using appliances, note the meter dial, and check it again after 30 minutes.",
      },
      {
        type: "p",
        text: "**3. Ground that stays wet.** Damp or soft soil along the route between the meter and the house can point to a buried leak.",
      },
      {
        type: "p",
        text: "**4. Low pressure throughout the home.** A whole-house pressure drop can point to a supply problem, though it has other possible causes.",
      },
      {
        type: "figure",
        src: "/blog/water-service-line-repair-seattle/thirty-minute-meter-test.webp",
        alt: "Three-step meter test: turn all water off and note the 1 cubic foot dial, wait 30 minutes and read again, then close the building shut-off. If the dial stops the leak is inside; if it keeps moving the leak is underground between the meter and the shut-off valve.",
        caption: "SPU's meter test narrows it down: inside the house, or underground between the meter and the shut-off.",
      },
      {
        type: "p",
        text: "If the dial has moved, close the building's main shut-off valve. If the dial then stops, the leak is inside. If it keeps moving, SPU says the leak is underground, between the meter and the shut-off valve. Follow [SPU's leak detection steps](https://www.seattle.gov/utilities/your-services/water/metering/detect-leaks). Treat it as a screening check, not a diagnosis.",
      },
      { type: "h2", id: "repair-or-replace", text: "Should you repair one section or replace the line?" },
      {
        type: "p",
        text: "A spot repair can suit an isolated leak when the rest of the pipe is sound. Replacement makes more sense when corrosion, failing joints or repeat leaks affect a longer stretch.",
      },
      {
        type: "p",
        text: "We locate the failure with pressure testing and acoustic or visual methods, then repair the affected section or replace the full line based on its age, material and condition. When the site allows, a full replacement can be done trenchless, though [pipe bursting](/services/pipe-bursting) still needs an access pit at each end. See our [water main repair service](/services/water-main-repair).",
      },
      { type: "h2", id: "before-backfill", text: "What must happen before the trench is covered?" },
      {
        type: "p",
        text: "Before any digging, request an underground utility locate through 811. Washington's [Dig Law](https://www.utc.wa.gov/public-safety/pipeline-safety/call-you-dig/dig-law) asks excavators for two to ten full business days' notice before the work-to-begin date. Since January 1, 2026, digging cannot start until every operator with underground facilities in the area has responded.",
      },
      {
        type: "p",
        text: "SPU must [inspect all water service piping outside the building](https://www.seattle.gov/utilities/construction-resources/water/water-line-inspections) before it is covered, whether it is new, repaired or replaced. If it is covered before approval, the whole line has to be uncovered again. SPU does not accept photos or videos instead.",
      },
      {
        type: "figure",
        src: "/blog/water-service-line-repair-seattle/before-the-trench-is-covered.webp",
        alt: "Four steps: call 811 two to ten full business days before work begins, wait for every operator to respond, repair or replace the line, then have SPU inspect it before covering. SPU inspection lines are (206) 684-5803 from 8 to 9 a.m. and (206) 684-5800 after 9 a.m.",
        caption: "Locate before you dig. Inspect before you cover.",
      },
      {
        type: "callout",
        title: "Book the SPU inspection before you backfill",
        text: "Call **(206) 684-5803** between 8 and 9 a.m., or **(206) 684-5800** after 9 a.m., for a same-day inspection. Keep the inspection report the inspector leaves. For water coming from the street or flooding the street, call SPU's 24/7 Operations Response Center.",
        phone: { label: "SPU (206) 386-1800", href: "tel:+12063861800" },
      },
      { type: "h2", id: "get-help", text: "Need help with a water line leak in Seattle?" },
      {
        type: "callout",
        title: "Find the leak before anyone digs",
        text: "Gary's Pipelining & Drain Cleaning locates, repairs and replaces water service lines across [Seattle](/service-area/seattle-wa) from our Tukwila base, with 24/7 emergency dispatch. Call or [request your free estimate](/contact).",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqTitle: "Water line questions we hear most",
    faqs: [
      {
        q: "Is the water pipe from the meter to my house my responsibility?",
        a: "Yes, from SPU's city union to the building's plumbing. The union is the fitting by the meter where private pipe connects. Confirm the boundary for your property with SPU.",
      },
      {
        q: "Will SPU lower my bill after an underground leak?",
        a: "SPU offers adjustments for most leaks, but you have to meet its requirements, including finishing the repair within 60 days of the first high bill. For an underground leak, contact SPU before the repair is covered.",
      },
      {
        q: "How can I tell whether a leak is inside or outside?",
        a: "With all water off, compare two meter readings 30 minutes apart. If the dial moved, close the building shut-off. If it keeps moving, the leak is underground between the meter and that valve.",
      },
      {
        q: "Can a water service line be replaced without digging up the whole yard?",
        a: "Often, yes. Trenchless methods can cut down excavation, but whether they fit depends on the pipe's condition, route, access and site conditions.",
      },
    ],
  },
  {
    slug: "sewer-inspection-before-buying-a-house-seattle",
    title: "Buying an Older Seattle Home? Scope the Sewer First",
    metaTitle: "Sewer Inspection Before Buying a House in Seattle",
    metaDescription:
      "A standard home inspection skips the sewer line. Here's why a sewer inspection before buying a house in Seattle belongs on your checklist.",
    excerpt:
      "The general inspection came back clean, but it never looked inside the sewer line. Here is why a scope is worth adding, when to book it and what it costs.",
    category: "Homeowner guide",
    publishedAt: "2026-12-01",
    cover: {
      src: "/blog/sewer-inspection-before-buying-a-house-seattle/scope-the-sewer-first.webp",
      alt: "Illustration of a house with its sewer line running underground to the street and a camera marker on the line, with the headline buying an older Seattle home? Scope the sewer first",
    },
    shareImage: "/blog/sewer-inspection-before-buying-a-house-seattle/scope-the-sewer-first-share.jpg",
    takeaways: [
      "InterNACHI's home inspection standards do not require inspectors to inspect underground utilities, and the sewer line runs underground.",
      "Book the scope as soon as your offer is accepted, so it fits inside the inspection period with time left to act.",
      "Angi's Seattle data puts a standard camera inspection at $220 to $440, with HD and specialty cameras costing more.",
    ],
    keywords: [
      "sewer inspection before buying a house Seattle",
      "sewer scope before buying a house",
      "pre-purchase sewer scope Seattle",
      "sewer scope Seattle",
      "sewer camera inspection cost Seattle",
      "home inspection contingency Washington",
    ],
    relatedServices: ["sewer-inspection", "trenchless-sewer-repair", "hydro-jetting", "sewer-replacement"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "You found a house you like in one of Seattle's older neighborhoods. The general inspector has come and gone, and the report looks clean enough to move forward. What that inspection almost certainly did not look inside is the sewer line that runs from the house to the street.",
      },
      {
        type: "p",
        text: "A general home inspector is not required to inspect that line. Here is why a sewer inspection before buying a house in Seattle is worth booking on its own, when to fit it into your timeline, and what it tends to cost.",
      },
      { type: "h2", id: "not-automatic", text: "Why a sewer inspection is not part of a standard home inspection" },
      {
        type: "p",
        text: "Many home inspectors follow the [InterNACHI Standards of Practice](https://www.nachi.org/sop.htm), and those standards are clear about what is out of scope. The inspector is not required to inspect \"underground utilities\" or \"underground items,\" and the sewer lateral runs underground. [InterNACHI's page on sewer scopes](https://nachi.org/sewer-scope-inspection.htm) says it directly: a sewer scope \"is not required by InterNACHI's Home Inspection Standards of Practice,\" and many inspectors offer it as a separate add-on.",
      },
      {
        type: "figure",
        src: "/blog/sewer-inspection-before-buying-a-house-seattle/what-a-home-inspection-skips.webp",
        alt: "A general home inspection covers visible items like a cracked foundation or an aging water heater, while the sewer line running underground from the house to the street is outside InterNACHI's standards of practice",
        caption: "A walkthrough sees what is visible. The sewer line is underground, and only a camera sees inside it.",
      },
      {
        type: "p",
        text: "That is not a gap in your inspector's work. It is simply outside what a general inspection is built to check. A walkthrough can flag a cracked foundation or an aging water heater because those are visible. A sewer line runs underground for the length of the yard, and the only way to see inside it is with a camera.",
      },
      { type: "h2", id: "what-it-finds", text: "What a sewer scope actually finds" },
      {
        type: "p",
        text: "A sewer scope is a camera run down the line from an existing cleanout, the same process we use for [sewer camera inspections](/services/sewer-inspection) across Seattle. The footage shows whether the pipe is sound, cracked, bellied, full of roots or partly collapsed, and it shows which pipe material is actually in the ground. Our guide to [what a sewer camera inspection shows](/blog/sewer-camera-inspection-seattle) goes deeper on the findings, and our guide to [clay, cast iron and Orangeburg pipe](/blog/clay-cast-iron-orangeburg-pipe-seattle) explains why the material matters, since a home's age alone does not tell you which one is under the yard.",
      },
      {
        type: "figure",
        src: "/blog/sewer-inspection-before-buying-a-house-seattle/what-the-camera-shows.webp",
        alt: "Five pipe conditions a sewer scope camera shows: sound, cracked, bellied, root-choked and partly collapsed, plus whether the pipe is clay, cast iron or Orangeburg",
        caption: "The camera also shows which pipe material is under the yard.",
      },
      {
        type: "p",
        text: "For a buyer, the point is simple: the scope turns an unknown into a known before you own the house. A line with years of life left changes nothing about the deal. A line that is already failing is something you want to know about before closing, not after.",
      },
      { type: "h2", id: "when-to-schedule", text: "When to schedule it so it fits your timeline" },
      {
        type: "p",
        text: "A Washington purchase and sale agreement usually includes an inspection period, and [most buyers give themselves 7 to 10 days](https://www.sammamishmortgage.com/how-a-home-inspection-contingency-works-in-washington) to use it. The exact window is whatever your agreement says. A sewer scope needs to happen inside that window, alongside the general inspection, not after it.",
      },
      {
        type: "figure",
        src: "/blog/sewer-inspection-before-buying-a-house-seattle/scope-inside-the-inspection-window.webp",
        alt: "Timeline of a Washington inspection period of typically 7 to 10 days: offer accepted, the general inspection and sewer scope inside the same window, then time left to negotiate a repair, a credit or a price adjustment",
        caption: "Book the scope the day your offer is accepted, not after the general inspection.",
      },
      {
        type: "p",
        text: "Pre-purchase scopes are one of the most common reasons we get called, and we can usually book them same-day or next-day. Line up the scope as soon as your offer is accepted, so there is still time on the clock to negotiate a repair, a credit or a price adjustment if the footage turns something up.",
      },
      { type: "h2", id: "what-it-costs", text: "What a sewer scope costs in Seattle" },
      {
        type: "p",
        text: "[Angi's Seattle cost data](https://www.angi.com/articles/sewer-camera-inspection-cost/wa/seattle) breaks the price down by camera type. A standard camera, a basic visual check with no recording, runs **$220 to $440**. An HD camera runs **$440 to $870** and may include a recording and a report. Specialty cameras, such as 360-degree or self-leveling units or ones made for unusual pipe materials, run **$870 or more**. Across all job types, Angi's Seattle range is $451 to $3,342, with an average of $1,781.",
      },
      {
        type: "figure",
        src: "/blog/sewer-inspection-before-buying-a-house-seattle/what-a-sewer-scope-costs.webp",
        alt: "Seattle sewer camera inspection cost by camera type from Angi: standard $220 to $440, HD $440 to $870, specialty $870 or more, and who pays for a failing line found before closing versus after closing",
        caption: "Found before closing, it is something to negotiate. Found after closing, it is your repair.",
      },
      {
        type: "p",
        text: "The price within each tier moves with the length of the run, the access point and the pipe material, so we quote on the actual property rather than a flat rate. Weighed against that, a failing line found after closing is entirely your repair, on your schedule and your budget, with no seller left to negotiate with. If the scope does turn up a defect, [trenchless sewer repair](/services/trenchless-sewer-repair) can often fix it without a trench down the yard, using small excavations at the access points instead.",
      },
      { type: "h2", id: "get-help", text: "Need a sewer scope before you close?" },
      {
        type: "callout",
        title: "Get the footage before your inspection window closes",
        text: "Gary's Pipelining & Drain Cleaning offers pre-purchase sewer scopes across [Seattle](/service-area/seattle-wa), [Tacoma](/service-area/tacoma-wa), [Bellevue](/service-area/bellevue-wa), [Renton](/service-area/renton-wa), [Tukwila](/service-area/tukwila-wa) and [Federal Way](/service-area/federal-way-wa). See what a [sewer inspection](/services/sewer-inspection) includes, or call to get a scope booked.",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqTitle: "Pre-purchase sewer scope questions",
    faqs: [
      {
        q: "Does a standard home inspection include the sewer line?",
        a: "No. InterNACHI's Standards of Practice do not require inspectors to inspect underground utilities or underground items, and a sewer scope is an optional add-on that many inspectors offer separately.",
      },
      {
        q: "Will a sewer scope fit inside my inspection period?",
        a: "Usually, yes. Many Washington buyers have 7 to 10 days, and pre-purchase scopes can usually be booked same-day or next-day, so there is normally time to get the footage back and act on it. Check the deadline in your own agreement.",
      },
      {
        q: "What does a sewer scope cost in Seattle?",
        a: "Angi's Seattle data puts a standard camera inspection at $220 to $440, an HD camera at $440 to $870, and specialty cameras at $870 or more. The price moves with the length of the line, the access point and the pipe material.",
      },
      {
        q: "What happens if the scope finds a problem?",
        a: "You get the video and a written report first, with no obligation to book anything. Depending on what it shows, the fix is usually a cleaning, a trenchless repair through the existing access point, or a full replacement, and you can take the findings into your negotiation with the seller.",
      },
    ],
  },
  {
    slug: "sewer-backup-when-it-rains-seattle",
    title: "Sewer Backup When It Rains in Seattle: Causes & What to Do",
    metaTitle: "Sewer Backup When It Rains in Seattle: Causes & Fixes",
    metaDescription:
      "Sewer backing up during heavy Seattle rain? Understand infiltration, inflow, side sewer problems and what homeowners should do next.",
    excerpt:
      "Your sewer line works fine, then backs up after heavy rain. The storm may be the trigger, not the root cause. Here is what to check and what to do.",
    category: "Homeowner guide",
    publishedAt: "2026-12-08",
    cover: {
      src: "/blog/sewer-backup-when-it-rains-seattle/heavy-rain-sewer-backup.webp",
      alt: "Illustration of heavy rain soaking the ground, groundwater entering a cracked sewer pipe, roots restricting the flow and wastewater backing up through a floor drain",
    },
    shareImage: "/blog/sewer-backup-when-it-rains-seattle/heavy-rain-sewer-backup-share.jpg",
    takeaways: [
      "Heavy rain is often the trigger, not the root cause, of a sewer backup.",
      "Groundwater through cracks, stormwater through connections and narrowed pipes can each contribute.",
      "During a backup, stop using water, call a plumber and report it to SPU at (206) 386-1800.",
    ],
    keywords: [
      "sewer backup when it rains in Seattle",
      "sewer backing up during heavy rain",
      "Seattle sewer backup",
      "side sewer backup",
      "sewer line groundwater infiltration",
      "sewer camera inspection Seattle",
    ],
    relatedServices: ["sewer-inspection", "drain-cleaning", "trenchless-sewer-repair", "hydro-jetting"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "A sewer backup when it rains in Seattle may appear suddenly. Your sewer line handles everyday wastewater normally, then backs up after heavy rain. A toilet gurgles, the shower drains slowly, or wastewater appears at a basement floor drain.",
      },
      {
        type: "p",
        text: "The storm may be the trigger, not the root cause. Heavy rain can expose weaknesses such as cracked joints, improper stormwater connections, or pipes narrowed by roots and debris.",
      },
      { type: "h2", id: "why-rain-affects-your-sewer", text: "Why Seattle rain can affect your sewer" },
      {
        type: "p",
        text: "Seattle has combined, separated and partially separated sewer systems. Combined systems carry stormwater and wastewater together; separated systems keep them apart. In partially separated areas, household wastewater and roof runoff may share a pipe.",
      },
      {
        type: "p",
        text: "According to [Seattle Public Utilities (SPU)](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/for-our-waters/reducing-combined-sewer-overflows), approximately one-third of Seattle has a combined sewer system. Heavy rain can contribute to overflows into local waterways. However, a combined sewer overflow is not the same as sewage backing up inside your home.",
      },
      { type: "h2", id: "three-ways-rain-contributes", text: "Three ways rain can contribute to a backup" },
      {
        type: "figure",
        src: "/blog/sewer-backup-when-it-rains-seattle/three-ways-rain-causes-backups.webp",
        alt: "Three ways rain contributes to sewer backups: groundwater entering a cracked pipe, rainwater entering through a downspout connection, and roots and debris reducing flow",
        caption: "Infiltration, inflow and a restriction can each turn heavy rain into a backup.",
      },
      {
        type: "p",
        text: "**1. Infiltration: groundwater enters through defects.** Older clay, cast-iron or Orangeburg pipes can develop cracks, loose joints and deteriorated sections. After prolonged rain, rising groundwater can seep through these openings.",
      },
      {
        type: "p",
        text: "This extra water increases flow, which can overwhelm a pipe already narrowed by roots, grease or sediment. Learn more about [clay, cast-iron and Orangeburg sewer pipe materials](/blog/clay-cast-iron-orangeburg-pipe-seattle).",
      },
      {
        type: "p",
        text: "**2. Inflow: stormwater enters through a connection.** Inflow occurs when rainwater enters through a direct connection rather than a pipe defect. Sources can include downspouts, area drains or sump-pump connections.",
      },
      {
        type: "p",
        text: "In partially separated areas, roof runoff may share a pipe with household wastewater. Check the approved drainage arrangement with Seattle Public Utilities before changing any connections.",
      },
      {
        type: "p",
        text: "**3. A restriction leaves too little room for extra flow.** A sewer line does not have to be completely blocked to cause trouble. Roots, grease, wipes, sediment, misaligned joints or sagging sections can narrow the passage.",
      },
      {
        type: "p",
        text: "Normal household wastewater may still get through, but additional wet-weather flow can overwhelm the restricted section.",
      },
      { type: "h2", id: "side-sewer-or-public-main", text: "Is the problem in your side sewer or the public main?" },
      {
        type: "p",
        text: "In Seattle, property owners generally maintain their private side sewer up to its connection with the public sewer main. Seattle Public Utilities maintains the public main. Some properties share a side sewer and may also share responsibility for its common section.",
      },
      {
        type: "p",
        text: "Several fixtures backing up together may indicate a downstream blockage. Recurring wet-weather problems make infiltration, inflow or capacity worth investigating.",
      },
      {
        type: "p",
        text: "If you experience a backup, contact a plumber and report the issue to Seattle Public Utilities at **(206) 386-1800**, its 24-hour emergency line. [SPU's sewer backup information](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/backups) explains what homeowners should know and how to report potential problems. SPU can investigate potential public-main problems and provide information about side-sewer responsibility. Read our guide to [who owns and maintains a Seattle side sewer](/blog/side-sewer-seattle-who-owns-it).",
      },
      { type: "h2", id: "before-the-next-storm", text: "What to check before the next storm" },
      {
        type: "p",
        text: "These checks can help identify trouble before heavy rain.",
      },
      {
        type: "p",
        text: "**Find the cleanout.** Locate it and keep its cap in place. Do not open it during an active backup because wastewater may escape.",
      },
      {
        type: "p",
        text: "**Understand your downspouts.** Find out where roof runoff goes. The correct arrangement varies by neighborhood and property.",
      },
      {
        type: "p",
        text: "**Ask about a backwater valve.** Some homes have one to help prevent sewage from flowing backward. Follow the manufacturer's maintenance instructions.",
      },
      {
        type: "p",
        text: "**Record the pattern.** Note when backups start, which fixtures are affected, how much rain has fallen and whether neighbors report similar problems.",
      },
      { type: "h2", id: "during-an-active-backup", text: "What to do during an active sewer backup" },
      {
        type: "p",
        text: "If wastewater enters your home, protect people first.",
      },
      {
        type: "p",
        text: "**Stay clear of electrical hazards.** Turn off power to the affected area only if you can do so safely. Never enter standing water to reach electrical equipment.",
      },
      {
        type: "p",
        text: "**Stop using water.** Avoid flushing toilets, running sinks or operating washing machines.",
      },
      {
        type: "p",
        text: "**Call a qualified plumber.** Have the side sewer investigated for blockages or pipe damage.",
      },
      {
        type: "p",
        text: "**Contact Seattle Public Utilities.** Call (206) 386-1800 if you suspect a public sewer main or connection problem.",
      },
      {
        type: "p",
        text: "**Document the damage.** Photograph affected areas and keep cleanup invoices and repair records. If the backup resulted from a city sewer issue, you can [submit a damage claim to the City of Seattle](https://www.seattle.gov/city-finance/file-a-damage-claim). Reimbursement depends on the City's investigation and claim review.",
      },
      {
        type: "p",
        text: "**Keep children and pets away.** Sewage can contain harmful microorganisms, so contaminated areas need appropriate cleanup and disinfection.",
      },
      {
        type: "p",
        text: "Do not mechanically clear an unknown exterior blockage yourself. [Puget Sound Energy](https://www.pse.com/en/safety/natural-gas-safety) advises contacting its team before sewer clearing because natural gas lines can cross sewer lines, helping prevent damage and potential gas leaks.",
      },
      { type: "h2", id: "inspection-before-repair", text: "Why inspection should come before repair" },
      {
        type: "p",
        text: "A backup is a symptom, not a diagnosis. A [sewer camera inspection](/services/sewer-inspection) can reveal roots, cracks, separated joints, deterioration or a sag where debris collects.",
      },
      {
        type: "figure",
        src: "/blog/sewer-backup-when-it-rains-seattle/what-a-camera-inspection-reveals.webp",
        alt: "A technician runs a sewer camera through a pipe and finds root intrusion, a cracked or separated joint and a pipe sag",
        caption: "The camera shows which problem is behind the backup.",
      },
      {
        type: "p",
        text: "If the pipe is completely blocked and filled with standing wastewater, the camera may not be able to inspect beyond the obstruction. The blockage may need to be cleared first.",
      },
      {
        type: "p",
        text: "At Gary's Pipelining, HD camera surveys help identify pipe conditions so homeowners can review findings and repair options.",
      },
      {
        type: "p",
        text: "If structural damage is present, cured-in-place pipe (CIPP) lining may be suitable. It rehabilitates an existing pipe from the inside without conventional full-length excavation. Suitability depends on the pipe's condition and extent of damage. See our [trenchless sewer repair options](/services/trenchless-sewer-repair).",
      },
      { type: "h2", id: "find-the-cause", text: "Find the cause before the next downpour" },
      {
        type: "callout",
        title: "Backups every time it rains?",
        text: "For recurring sewer problems, [contact Gary's Pipelining](/contact) to discuss a sewer inspection and the repair options available for your property.",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqTitle: "Rain and sewer backup questions",
    faqs: [
      {
        q: "Why does my sewer back up only when it rains?",
        a: "Rain is often the trigger, not the root cause. Groundwater can enter through cracks and loose joints, stormwater can enter through a connection, and a pipe already narrowed by roots, grease or sediment can run out of room for the extra flow.",
      },
      {
        q: "Who do I call for a sewer backup in Seattle?",
        a: "Contact a plumber and report the backup to Seattle Public Utilities at (206) 386-1800, its 24-hour emergency line. SPU can investigate potential problems in the public main.",
      },
      {
        q: "Should I open the cleanout during a backup?",
        a: "No. Keep the cap in place during an active backup, because wastewater may escape.",
      },
      {
        q: "Can the pipe be repaired without digging it all up?",
        a: "Sometimes. Cured-in-place pipe lining rehabilitates an existing pipe from the inside without full-length excavation, but whether it suits your line depends on the pipe's condition and the extent of damage.",
      },
    ],
  },
  {
    slug: "pipe-bursting-vs-pipe-lining",
    title: "Pipe Bursting vs Pipe Lining: How Gary's Decides Your Fix",
    metaTitle: "Pipe Bursting vs Pipe Lining: How Gary's Decides",
    metaDescription:
      "Pipe bursting vs pipe lining comes down to pipe condition. See how Gary's Pipelining inspects your Seattle sewer to recommend the right trenchless fix.",
    excerpt:
      "The choice is not about picking the newer method. It comes down to the condition, slope and diameter of the pipe under your yard. Here is how to read it yourself.",
    category: "Homeowner guide",
    publishedAt: "2026-12-08",
    cover: {
      src: "/blog/pipe-bursting-vs-pipe-lining/pipe-bursting-or-lining.webp",
      alt: "Cover graphic for pipe bursting vs pipe lining guide showing how Gary's Pipelining evaluates Seattle sewer lines",
    },
    shareImage: "/blog/pipe-bursting-vs-pipe-lining/pipe-bursting-or-lining-share.jpg",
    takeaways: [
      "Lining rebuilds inside a pipe that still holds its shape. Bursting replaces one that is collapsed, badly shifted or too small.",
      "Neither method is zero-dig, but both avoid an open trench across your yard.",
      "Seattle's side sewer loan program does not cover installing only a liner, so check before you sign.",
    ],
    keywords: [
      "pipe bursting vs pipe lining",
      "trenchless sewer repair Seattle",
      "CIPP lining Seattle",
      "cured-in-place pipe",
      "pipe bursting Seattle",
      "HDPE sewer pipe",
      "side sewer repair Seattle",
    ],
    relatedServices: ["pipe-bursting", "trenchless-sewer-repair", "sewer-inspection", "hydro-jetting"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "A floor drain backs up for the second time in a month. A technician runs a camera down your side sewer, turns the monitor toward you, and points out cracks or roots forty feet under the front lawn. Hearing you can avoid an open trench across the yard is a relief, until you have to make sense of pipe bursting vs pipe lining on your own.",
      },
      {
        type: "p",
        text: "The choice between the two is not about personal preference or picking the newer method. It comes down to the physical condition, slope, and diameter of the buried pipe running from your house to the city main. Knowing what each method actually does lets you read the camera footage yourself and see why a crew recommends one over the other.",
      },
      { type: "h2", id: "how-pipe-bursting-vs-pipe-lining-actually-works", text: "How Pipe Bursting vs. Pipe Lining Actually Works" },
      {
        type: "p",
        text: "Both methods are forms of trenchless repair, meaning crews rehabilitate or replace an underground sewer line without digging a long open trench across your lawn, driveway, or garden. Neither method is literally zero-digging, since crews still need small access points at one or both ends of the run, but the ground above the middle of the pipe stays intact.",
      },
      {
        type: "p",
        text: "The core difference is what happens to the old pipe.",
      },
      {
        type: "p",
        text: "**Pipe lining rebuilds inside the old pipe.** Also called CIPP, short for cured-in-place pipe, [trenchless sewer repair](/services/trenchless-sewer-repair) pulls or inverts a flexible, resin-saturated liner through the existing line. Crews inflate the liner against the host wall and cure it with hot water, steam, or UV light depending on the line, forming a smooth, jointless structural pipe inside the old one.",
      },
      {
        type: "p",
        text: "**Pipe bursting replaces the old pipe completely.** During [pipe bursting](/services/pipe-bursting), crews pull a pneumatic or static steel bursting head through the failing line on a cable. As the head moves forward, it fractures the old pipe outward into the surrounding soil and pulls a brand-new fused, jointless HDPE (high-density polyethylene) pipe directly into its place.",
      },
      {
        type: "p",
        text: "According to [NASSCO's pipe rehabilitation standards](https://nassco.org/trenchless-technology/rehabilitation/pipe-rehabilitation?scLang=en), CIPP lining has been used for more than 50 years to build a jointless pipe within a deteriorated host pipe, while pipe bursting is the only trenchless technology that can upsize an existing pipeline to meet higher flow demands.",
      },
      {
        type: "figure",
        src: "/blog/pipe-bursting-vs-pipe-lining/when-each-method-is-needed.webp",
        alt: "Diagram showing pipe bursting vs pipe lining criteria and underground residential lateral conditions",
        caption: "Lining needs a pipe that still holds its shape. Bursting replaces one that does not.",
      },
      { type: "h2", id: "when-pipe-lining-is-the-right-call", text: "When Pipe Lining Is the Right Call" },
      {
        type: "p",
        text: "On its pipe bursting service page, Gary's Pipelining draws a plain boundary between the two methods: lining rebuilds a structurally intact pipe, while bursting replaces a pipe that is too damaged or undersized to line.",
      },
      {
        type: "p",
        text: "Because a liner uses the old pipe as its form while curing, a residential lateral is usually a strong candidate for CIPP lining when these conditions hold true:",
      },
      {
        type: "p",
        text: "**The host pipe still holds its shape.** Clay, cast iron, Orangeburg, and PVC pipes with hairline cracks, pinhole leaks, surface corrosion, or minor offset joints can usually be lined as long as the pipe has not collapsed.",
      },
      {
        type: "p",
        text: "**Tree roots are entering through joints.** Once crews clear roots, scale, and debris with hydro jetting, a high-pressure water cleaning process, a jointless liner eliminates the joints that roots exploit in the first place.",
      },
      {
        type: "p",
        text: "**The existing pipe diameter is already adequate.** A cured liner sits inside the old wall and slightly reduces the interior diameter. Because the smooth resin surface improves flow over rough cast iron or clay, that slight reduction rarely causes trouble if the original line is properly sized.",
      },
      {
        type: "p",
        text: "**The grade still drains downhill.** A liner follows the exact path of the existing pipe. If the line drains consistently without a deep sag holding standing water, lining preserves that slope and is typically completed in a single day through an existing cleanout or one or two small access pits.",
      },
      { type: "h2", id: "when-pipe-bursting-is-the-better-option", text: "When Pipe Bursting Is the Better Option" },
      {
        type: "p",
        text: "When the buried pipe is too far gone to support a liner, or when your household needs a larger pipe, [pipe bursting](/services/pipe-bursting) is the honest answer.",
      },
      {
        type: "p",
        text: "Gary's crew moves away from lining and recommends pipe bursting when the camera shows any of these issues:",
      },
      {
        type: "p",
        text: "**Collapsed or crushed sections.** If a section of clay, concrete, or cast iron pipe has caved in or flattened under soil pressure, a liner cannot inflate properly through the obstruction. A bursting head breaks through the failed pipe and pulls a full-diameter HDPE replacement behind it.",
      },
      {
        type: "p",
        text: "**Severely shifted or root-shattered pipe.** An offset joint occurs when two pipe sections shift out of alignment, creating a sharp lip. Minor offsets can sometimes be lined, but heavy shifting or shattered walls leave no stable host pipe to line.",
      },
      {
        type: "p",
        text: "**Severe bellies that will not drain.** A belly is a low spot or sag where wastewater and solids pool. Because a liner simply mirrors the sag, severely bellied sections often require pipe bursting or targeted re-grading to restore reliable flow.",
      },
      {
        type: "p",
        text: "**Undersized sewer lines.** Older Seattle homes sometimes have narrow laterals that struggle after a remodel, an added bathroom, or a basement unit. Within limits, pipe bursting can pull in a larger-diameter replacement pipe in the same operation, something lining cannot do.",
      },
      {
        type: "p",
        text: "Pipe bursting requires two small access pits, one at each end of the section being replaced. Before any pit is dug in Washington, crews request an 811 underground utility locate, then reconnect branch lines and flow-test the new HDPE pipe before backfilling.",
      },
      { type: "h2", id: "how-garys-evaluates-your-line-before-recommending-either-one", text: "How Gary's Evaluates Your Line Before Recommending Either One" },
      {
        type: "p",
        text: "No crew should guess between pipe bursting vs pipe lining over the phone or from a yard walk. Every job at Gary's starts with a full [sewer inspection](/services/sewer-inspection) using a self-leveling HD color camera so you see the exact same footage the technician sees.",
      },
      {
        type: "p",
        text: "If you have ever reviewed a [sewer inspection before buying a house in Seattle](/blog/sewer-inspection-before-buying-a-house-seattle), the evaluation looks familiar. During a repair scope, the crew checks four specific details:",
      },
      {
        type: "p",
        text: "**Pipe material and structural condition.** Confirming whether the line is clay, cast iron, Orangeburg, or PVC, and whether the walls can handle hydro jetting and lining.",
      },
      {
        type: "p",
        text: "**Exact depth and defect location.** Using a sonde transmitter, a locating beacon built into the camera head, to pinpoint cracks, roots, or collapses to the foot and measure depth from the surface.",
      },
      {
        type: "p",
        text: "**Access pit clearance and property boundaries.** Checking where the line runs under driveways, retaining walls, or sidewalks, and confirming whether the failure sits on a private or shared run. If you are unsure where private ownership stops in Seattle, see our guide on [who owns the side sewer under your yard](/blog/side-sewer-seattle-who-owns-it).",
      },
      {
        type: "p",
        text: "**Written report and video handoff.** Giving you the recorded video and a plain-language written summary so you can compare repair options without upsell pressure.",
      },
      {
        type: "figure",
        src: "/blog/pipe-bursting-vs-pipe-lining/how-pipe-defects-decide.webp",
        alt: "Five sewer pipe defects found during a camera inspection showing lining candidates versus pipe bursting candidates",
        caption: "Five common defects and the method each one points to.",
      },
      { type: "h2", id: "what-seattle-homeowners-should-know-about-cost-and-city-loans", text: "What Seattle Homeowners Should Know About Cost and City Loans" },
      {
        type: "p",
        text: "In Seattle, [Seattle Public Utilities' side sewer care guide](https://www.seattle.gov/documents/Departments/SPU/Services/DrainageSewer/TakingCareofYourSewerPipe.pdf) puts ballpark trenchless repair costs at roughly $100 to $170 per foot for relining or pipe bursting, depending on site conditions, depth, and pipe length. SPU also recommends checking with at least three companies to compare costs, which is sensible advice even when you call us for a quote.",
      },
      {
        type: "p",
        text: "One local detail catches many homeowners off guard if they plan to use city financing. The [City of Seattle Side Sewer Assistance Program](https://www.seattle.gov/housing/homeowners/home-repair/side-sewer-assistance-program) offers interest-free repair loans for income-eligible homeowners with a broken or collapsed side sewer, but the program explicitly excludes \"installing only a liner.\" If you expect to apply for a city loan, confirm what repair scope qualifies before signing a contract.",
      },
      {
        type: "figure",
        src: "/blog/pipe-bursting-vs-pipe-lining/cost-and-loan-rules.webp",
        alt: "Seattle trenchless sewer repair ballpark costs per foot and City of Seattle Side Sewer Assistance Program loan eligibility",
        caption: "SPU's ballpark range and the city loan rule on liners.",
      },
      { type: "h2", id: "get-a-clear-answer-on-your-sewer-line", text: "Get a Clear Answer on Your Sewer Line" },
      {
        type: "p",
        text: "If your main line keeps backing up or an inspection flagged damage under your yard, start with real HD camera footage instead of a guess. Gary's Pipelining and Drain Cleaning, LLC is based in Tukwila and serves homeowners across Seattle, Tukwila, Renton, Bellevue, Tacoma, and Federal Way with 24/7 emergency dispatch, [sewer inspection](/services/sewer-inspection), [trenchless sewer repair](/services/trenchless-sewer-repair), and [pipe bursting](/services/pipe-bursting).",
      },
      {
        type: "callout",
        title: "Lining or bursting? Find out for sure.",
        text: "Call (206) 535-8460 for a free estimate and a plain-language recommendation based on what is actually inside your pipe.",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqTitle: "Pipe bursting and pipe lining questions",
    faqs: [
      {
        q: "Does pipe lining make my sewer pipe too narrow?",
        a: "A liner adds a thin structural layer inside the existing pipe, slightly reducing the interior diameter. Because the cured resin wall is smooth and jointless, flow typically stays strong if the original pipe was already properly sized. If your sewer line is undersized, pipe bursting is the better call because it can maintain or increase pipe diameter.",
      },
      {
        q: "Do pipe bursting and pipe lining really require zero digging?",
        a: "No. Both trenchless methods avoid digging an open trench across your yard or driveway, but crews still need access. CIPP lining works through an existing cleanout or one or two small access pits, while pipe bursting requires two small access pits, one at each end of the replaced run.",
      },
      {
        q: "How long do pipe lining and pipe bursting take on a residential line?",
        a: "A standard residential CIPP lining job is typically inspected, cleaned, lined, and cured in a single visit. Pipe bursting timelines depend on pipe length, depth, pit excavation, and branch reconnections, which the crew maps out after the camera inspection.",
      },
      {
        q: "Can you tell whether I need pipe bursting or pipe lining without a camera inspection?",
        a: "No. Symptoms like slow drains, gurgling toilets, or recurring backups look identical from inside the house whether a pipe has root intrusion at one joint or a collapsed section forty feet out. A camera inspection with sonde locating is the only way to choose the right method accurately.",
      },
    ],
  },
  {
    slug: "sewer-line-repair-cost-seattle",
    title: "Sewer Line Repair Cost in Seattle: What Actually Moves the Price",
    metaTitle: "Sewer Line Repair Cost in Seattle | Gary's Pipelining",
    metaDescription:
      "Seattle sewer line repair costs vary by method, pipe length, depth, permits, and restoration. Learn what drives an estimate and how to compare quotes.",
    excerpt:
      "Two homes on the same block can get very different sewer repair quotes. Here is what actually moves the price, and how to compare estimates fairly.",
    category: "Cost guide",
    publishedAt: "2026-12-09",
    cover: {
      src: "/blog/sewer-line-repair-cost-seattle/sewer-repair-cost-factors.webp",
      alt: "Infographic of the 7 factors that decide sewer repair cost in Seattle: repair method, pipe length, depth and access, permits and street work, pipe condition, restoration, and emergency timing",
    },
    shareImage: "/blog/sewer-line-repair-cost-seattle/sewer-repair-cost-factors-share.jpg",
    takeaways: [
      "There is no single Seattle sewer repair price: method, length, depth, permits, damage, restoration and timing all move it.",
      "Seattle side sewer permits now come from SPU, and work in the street also needs an SDOT permit.",
      "Compare quotes on the same scope: camera footage, method, permits, cleaning, restoration and warranty.",
    ],
    keywords: [
      "sewer line repair cost Seattle",
      "side sewer repair cost Seattle",
      "sewer repair estimate",
      "trenchless sewer repair Seattle",
      "pipe bursting Seattle",
      "CIPP lining Seattle",
      "side sewer permit Seattle",
    ],
    relatedServices: ["sewer-inspection", "trenchless-sewer-repair", "pipe-bursting", "sewer-replacement"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "Two homes on the same Seattle block can receive very different sewer repair quotes, even when both contractors are being honest. One line may need a short repair through an access point; another may need replacement beneath a driveway or public street. The label is the same, but the scope is not.",
      },
      {
        type: "p",
        text: "To understand sewer line repair cost in Seattle, look beyond the final number. A useful estimate explains what is damaged, which method fits, and what the price includes.",
      },
      { type: "h2", id: "why-there-is-no-single-seattle-sewer-repair-price", text: "Why there is no single Seattle sewer repair price" },
      {
        type: "p",
        text: "Cost depends on the pipe's condition and location, not simply the home's size or age. The main drivers are repair method, length, depth and access, permits, existing damage, restoration, and timing. A video inspection helps establish which factors apply.",
      },
      { type: "h2", id: "1-repair-method-lining-bursting-or-excavation", text: "1. Repair method: lining, bursting, or excavation" },
      {
        type: "p",
        text: "Cured-in-place pipe (CIPP) lining places a resin-saturated liner inside the existing pipe and cures it. When the pipe is suitable, lining can address cracks, root intrusion, and offset joints without a trench along the entire run. Read about Gary's [trenchless sewer repair process](/services/trenchless-sewer-repair).",
      },
      {
        type: "p",
        text: "Pipe bursting replaces the old pipe by pulling a new one through its path while breaking apart the original. It may suit a line too damaged to line and generally uses access pits instead of a continuous trench. See [how pipe bursting works](/services/pipe-bursting).",
      },
      {
        type: "p",
        text: "Open-cut replacement exposes the pipe in a trench. It may be necessary when shallow depth, utility conflicts, or structural obstacles make trenchless work impractical. Gary's [sewer replacement options](/services/sewer-replacement) explain when the company considers excavation.",
      },
      {
        type: "p",
        text: "No method is automatically best or cheapest. The right choice depends on the inspection and site conditions.",
      },
      {
        type: "figure",
        src: "/blog/sewer-line-repair-cost-seattle/three-repair-methods.webp",
        alt: "Three sewer repair methods compared: pipe lining installs a resin liner inside the old pipe, pipe bursting pulls a new pipe through the old path, and open-cut replacement digs out the damaged section",
        caption: "Lining, bursting and open-cut replacement each fit different pipe conditions.",
      },
      { type: "h2", id: "2-pipe-length-depth-and-access", text: "2. Pipe length, depth, and access" },
      {
        type: "p",
        text: "A longer sewer lateral generally requires more material, labor, and time. In Seattle, the side sewer can run from the building to the public sewer main, including beneath the street. Property owners generally own and maintain it up to, but not including, its connection to the main. Shared lines can involve shared responsibilities where neighboring pipes join. See the City's [side sewer guidance](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers) and Gary's explanation of [who owns a Seattle side sewer](/blog/side-sewer-seattle-who-owns-it).",
      },
      {
        type: "p",
        text: "Depth and access also affect labor. A shallow pipe near a cleanout is different from a deep line beneath a driveway, retaining wall, or mature tree. Tight access may require extra setup or excavation even when the damaged section is short.",
      },
      { type: "h2", id: "3-permits-and-public-right-of-way-work", text: "3. Permits and public right-of-way work" },
      {
        type: "p",
        text: "Seattle requires a side sewer permit for repair work. Since October 1, 2025, Seattle Public Utilities (SPU) has issued these permits. If staging, excavation, or restoration takes place in the public right-of-way, a separate Seattle Department of Transportation (SDOT) side sewer permit is also required. Check the City's [side sewer permit information](https://www.seattle.gov/utilities/construction-resources/sewer-and-drainage/side-sewer-permits) and [SDOT right-of-way requirements](https://seattlegov.zendesk.com/hc/en-us/articles/1500004813821-SDOT-Right-of-Way-Work-Side-Sewer-FAQs).",
      },
      {
        type: "p",
        text: "Permits, inspections, traffic control, and street restoration can affect the total. Ask which approvals apply, who obtains them, and whether fees and related work are included.",
      },
      { type: "h2", id: "4-pipe-material-and-existing-damage", text: "4. Pipe material and existing damage" },
      {
        type: "p",
        text: "Clay, cast iron, Orangeburg, and PVC can fail in different ways. Cracks, corrosion, roots, collapsed sections, and low spots that hold wastewater may call for different solutions. Material alone does not determine the repair; condition, shape, and location matter too. Gary's guide to [older sewer pipe materials](/blog/clay-cast-iron-orangeburg-pipe-seattle) explains why identifying the pipe is more useful than guessing from a home's age.",
      },
      {
        type: "p",
        text: "A line may also need cleaning before repair. Ask whether removing roots or buildup is included and why it is necessary.",
      },
      { type: "h2", id: "5-restoration-after-the-repair", text: "5. Restoration after the repair" },
      {
        type: "p",
        text: "The estimate should account for what must be put back. Open-cut work may disturb concrete, pavers, landscaping, fencing, or a driveway, which can require separate restoration. Trenchless methods can reduce the area disturbed, although access pits still need attention. Compare quotes on the same basis: a lower price may exclude restoring your property.",
      },
      { type: "h2", id: "6-emergency-work-versus-planned-work", text: "6. Emergency work versus planned work" },
      {
        type: "p",
        text: "A sewer backup cannot always wait. After-hours response or urgent scheduling may affect the price, depending on the contractor and work required. When an inspection identifies a problem before the line fails, scheduling ahead gives you time to compare options. Ask whether emergency dispatch, inspection, and repair are priced separately.",
      },
      { type: "h2", id: "how-to-compare-sewer-repair-quotes", text: "How to compare sewer repair quotes" },
      {
        type: "p",
        text: "Ask for the camera footage and a written scope. Confirm the proposed method and why it fits. Check whether permits, inspections, traffic control, cleaning, excavation, and restoration are included. Ask what could trigger extra charges, what the warranty covers, and whether the price is fixed.",
      },
      {
        type: "p",
        text: "An inspection should make the estimate specific, not simply produce a sales recommendation. Gary's [sewer inspection service](/services/sewer-inspection) records the line and provides footage and a written summary. Learn more about [what a sewer camera inspection can reveal](/blog/sewer-camera-inspection-seattle).",
      },
      { type: "h2", id: "what-to-expect-from-garys-pipelining", text: "What to expect from Gary's Pipelining" },
      {
        type: "p",
        text: "Gary's states that every estimate begins with an HD camera inspection and that customers receive the footage. The company describes its approach as trenchless first, with digging when the line or site requires it. It also advertises written, flat-rate estimates, with pricing agreed upon before work begins. Ask the team to explain the findings and options for your property.",
      },
      { type: "h2", id: "get-a-price-based-on-the-actual-pipe", text: "Get a price based on the actual pipe" },
      {
        type: "p",
        text: "A meaningful estimate starts with evidence: where the damage is, how much pipe is affected, and what access, permits, and restoration the job requires.",
      },
      {
        type: "callout",
        title: "Get a price based on your actual pipe.",
        text: "For an inspection and estimate, call (206) 535-8460 or [request a free estimate online](/contact).",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqs: [],
  },
  {
    slug: "sewer-scope-for-real-estate-agents-seattle",
    title: "Sewer Scope for Real Estate Agents: A Seattle Guide",
    metaTitle: "Sewer Scope for Real Estate Agents | Seattle Guide",
    metaDescription:
      "A sewer scope for real estate agents can uncover hidden pipe issues before closing. Learn what Seattle agents should know about findings and repairs.",
    excerpt:
      "A clean home inspection can still miss the side sewer. Here is when to recommend a scope, how to read the findings, and how to keep a sewer issue from derailing the deal.",
    category: "Real estate guide",
    publishedAt: "2026-12-09",
    cover: {
      src: "/blog/sewer-scope-for-real-estate-agents-seattle/what-a-sewer-scope-can-see.webp",
      alt: "Illustration of a technician running a sewer camera from a Seattle house into the side sewer, with roots, a crack, an offset joint and a belly labelled along the pipe",
    },
    shareImage: "/blog/sewer-scope-for-real-estate-agents-seattle/what-a-sewer-scope-can-see-share.jpg",
    takeaways: [
      "SPU recommends inspecting the side sewer before buying, and the owner is responsible for it up to the public main.",
      "Schedule the scope early in the inspection period so there is time for a second opinion or estimate.",
      "A bad scope does not always mean digging: lining or pipe bursting may fit, and a written estimate gives both sides a real number.",
    ],
    keywords: [
      "sewer scope for real estate agents",
      "sewer scope Seattle",
      "side sewer inspection before buying",
      "sewer camera inspection Seattle",
      "real estate sewer inspection",
    ],
    relatedServices: ["sewer-inspection", "trenchless-sewer-repair", "pipe-bursting", "sewer-replacement"],
    relatedLocations: ["seattle-wa", "bellevue-wa", "renton-wa", "tukwila-wa"],
    body: [
      {
        type: "p",
        text: "A clean home inspection can still leave one costly system unseen. In Seattle, that system is often the side sewer running from the house to the public main. A buyer may love the property, then a camera finds roots, a shifted joint, or a damaged section underground.",
      },
      {
        type: "p",
        text: "That is why a **sewer scope for real estate agents** is worth understanding before the inspection contingency closes. It gives buyers evidence about a pipe they may be responsible for after closing and gives both sides time to respond before a repair question threatens the deal.",
      },
      {
        type: "p",
        text: "For a buyer-focused overview, see our guide to a [sewer inspection before buying a house in Seattle](/blog/sewer-inspection-before-buying-a-house-seattle).",
      },
      { type: "h2", id: "what-a-sewer-scope-actually-shows", text: "What a sewer scope actually shows" },
      {
        type: "p",
        text: "A sewer scope is a video inspection of the wastewater line. A technician sends a camera through an accessible cleanout or other entry point and identifies defects such as root intrusion, cracks, offsets, bellies, or blockages.",
      },
      {
        type: "p",
        text: "Our [sewer inspection service](/services/sewer-inspection) uses a self-leveling HD camera and sonde locating to identify the position and depth of defects. Clients receive the footage and a plain-language summary.",
      },
      { type: "h2", id: "why-sewer-scopes-matter-in-seattle", text: "Why sewer scopes matter in Seattle" },
      {
        type: "p",
        text: "[Seattle Public Utilities recommends having the side sewer inspected before purchasing a property](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/maintenance). The property owner generally owns and maintains the side sewer to its connection with the public sewer main, including portions beyond the property line.",
      },
      {
        type: "p",
        text: "Older pipe materials, mature trees, soil movement, and years of use can affect a line. But age alone does not prove a pipe needs repair. An older line may still function well, while a newer one can have an offset, blockage, or installation issue.",
      },
      { type: "h2", id: "when-should-agents-recommend-a-sewer-scope", text: "When should agents recommend a sewer scope?" },
      {
        type: "p",
        text: "A **sewer scope for real estate agents** becomes especially useful on resale purchases where the home is older, large trees sit near the sewer route, the seller has limited repair records, or the inspection reveals slow drains, gurgling, recurring clogs, or signs of a previous backup.",
      },
      {
        type: "p",
        text: "Schedule the scope within the inspection period. Waiting until the final days can create pressure if the camera uncovers something that needs a second opinion or estimate.",
      },
      { type: "h2", id: "how-to-read-the-sewer-scope-results", text: "How to read the sewer scope results" },
      {
        type: "p",
        text: "Focus on three questions: Where is the defect? How severe is it? What repair, if any, is appropriate?",
      },
      {
        type: "p",
        text: "**Roots and blockages.** Light root intrusion or buildup may sometimes be addressed with cleaning. Significant roots can point to an opening, failed joint, or pipe defect that needs closer evaluation.",
      },
      {
        type: "p",
        text: "**Cracks, offsets, and bellies.** Cracks range from minor defects to structural damage. Offset joints can catch debris or let roots enter. Bellies are low sections where water and waste collect, and their significance depends on how much they affect flow.",
      },
      {
        type: "p",
        text: "**Collapse or severe deformation.** A collapsed or badly deformed section may require replacement.",
      },
      {
        type: "figure",
        src: "/blog/sewer-scope-for-real-estate-agents-seattle/common-sewer-scope-findings.webp",
        alt: "Four common sewer scope findings: roots entering a joint, an offset joint, a belly holding water, and a severely damaged section",
        caption: "For every finding, ask where it is, how bad it is, and what the next step should be.",
      },
      { type: "h2", id: "a-bad-scope-does-not-always-mean-a-dug-up-yard", text: "A bad scope does not always mean a dug-up yard" },
      {
        type: "p",
        text: "Sewer repair does not automatically mean excavating the full line.",
      },
      {
        type: "p",
        text: "Our [trenchless sewer repair](/services/trenchless-sewer-repair) uses cured-in-place pipe lining when the host pipe is suitable. A resin-saturated liner is installed inside the existing pipe and cured to form a continuous new wall. For lines that cannot be lined, [pipe bursting](/services/pipe-bursting) can pull a replacement pipe through the old path using limited access points.",
      },
      {
        type: "p",
        text: "Some conditions, including certain collapses or severe grade problems, can still require excavation. In Seattle, structural side-sewer repairs require a [side-sewer permit](https://www.seattle.gov/utilities/construction-resources/sewer-and-drainage/side-sewer-permits), and work affecting the public right-of-way may require additional SDOT permitting. As of October 1, 2025, Seattle Public Utilities issues these permits.",
      },
      {
        type: "figure",
        src: "/blog/sewer-scope-for-real-estate-agents-seattle/not-every-repair-means-digging.webp",
        alt: "Three sewer repair methods compared: pipe lining forms a new wall inside the old pipe, pipe bursting replaces the pipe through the existing path, and open-cut excavation when digging is needed",
        caption: "Lining and bursting often avoid a full trench; open-cut is for when excavation is truly needed.",
      },
      { type: "h2", id: "how-agents-can-keep-a-sewer-issue-from-derailing-the-deal", text: "How agents can keep a sewer issue from derailing the deal" },
      {
        type: "p",
        text: "Start with documentation, not assumptions. Get the video, written findings, and a repair estimate if work is recommended. A real number gives buyers and sellers something concrete to discuss.",
      },
      {
        type: "figure",
        src: "/blog/sewer-scope-for-real-estate-agents-seattle/sewer-problem-to-next-step.webp",
        alt: "Four steps for real estate agents: scope the line, document the video and findings, get a repair estimate, then decide on a credit, repair or price change",
        caption: "Evidence first, negotiation second.",
      },
      {
        type: "p",
        text: "The parties can then evaluate a repair credit, price adjustment, seller-completed repair, or another solution appropriate to the transaction. We diagnose by camera before quoting and provide written flat-rate estimates.",
      },
      {
        type: "p",
        text: "Agents and other professionals can also review our [contractor partnership program](/contractor-partnership) for priority scheduling and dedicated support.",
      },
      { type: "h2", id: "turn-a-sewer-surprise-into-a-solvable-problem", text: "Turn a sewer surprise into a solvable problem" },
      {
        type: "p",
        text: "For a real estate transaction, a sewer scope should reduce uncertainty, not create it. The value comes from having clear evidence early enough to help buyers and sellers make a practical decision.",
      },
      {
        type: "p",
        text: "Gary's Pipelining & Drain Cleaning provides sewer camera inspections across the greater Seattle area with video documentation and plain-language findings. We currently offer a [$149 camera inspection](/coupons), subject to its posted terms and availability.",
      },
      {
        type: "callout",
        title: "Scope it before the contingency closes.",
        text: "Call (206) 535-8460 or [request a free estimate](/contact) to schedule an inspection or get a repair recommendation based on what the camera shows.",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqs: [
      {
        q: "Is a sewer scope required when buying a Seattle home?",
        a: "It is not part of a standard home inspection, but Seattle Public Utilities recommends inspecting the side sewer before purchasing a property.",
      },
      {
        q: "Who pays for a damaged side sewer in Seattle?",
        a: "SPU states that the property owner is responsible for the private side sewer up to its connection with the public main. Shared side sewers can involve shared responsibility.",
      },
      {
        q: "Does every sewer defect need immediate replacement?",
        a: "No. Some findings may call for cleaning, monitoring, lining, spot repair, or replacement. The right response depends on the defect's type, severity, and location.",
      },
    ],
    faqTitle: "FAQs for Seattle real estate agents",
  },
  {
    slug: "shared-side-sewer-repair-cost-seattle",
    title: "Shared Side Sewer Repair in Seattle: Who Pays What",
    metaTitle: "Shared Side Sewer Repair Cost in Seattle: Who Pays",
    metaDescription:
      "What a shared side sewer repair costs in Seattle, how the bill gets split between neighbors, and what happens when one of them will not pay at all.",
    excerpt:
      "When the break sits past the point where your pipe joins the neighbor's, the repair is not only yours. Here is how the cost works and who pays.",
    category: "Homeowner guide",
    publishedAt: "2026-12-16",
    cover: {
      src: "/blog/shared-side-sewer-repair-cost-seattle/shared-side-sewer-who-pays.webp",
      alt: "Cover graphic for a Seattle shared side sewer repair cost guide showing two private branches joining before the public main",
    },
    shareImage: "/blog/shared-side-sewer-repair-cost-seattle/shared-side-sewer-share.jpg",
    takeaways: [
      "Past the join point, every owner on a shared side sewer shares repair responsibility.",
      "Seattle code makes each responsible party jointly and severally liable, so enforcement can land on one owner.",
      "SPU puts no-dig repair at roughly $100 to $170 per foot, and repair always needs a permit.",
    ],
    keywords: [
      "shared side sewer repair cost seattle",
      "shared side sewer Seattle",
      "side sewer Seattle",
      "joint and several liability side sewer",
      "side sewer permit Seattle",
      "sewer camera inspection Seattle",
      "side sewer card",
    ],
    relatedServices: ["sewer-inspection", "pipe-bursting", "sewer-replacement", "trenchless-sewer-repair"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "The camera goes forty feet down the line, stops, and shows a break. Then comes the sentence nobody is ready for. The break sits past the point where your pipe joins the neighbor's, so this is not only your repair.",
      },
      {
        type: "p",
        text: "That turns a plumbing problem into a money problem with more than one name on it. Shared side sewer repair cost in Seattle comes down to where the defect sits, how long the shared run is, and whether the owners on that line can agree on anything. The rules are clearer than most people expect, and they are not in your favor by default.",
      },
      { type: "h2", id: "what-a-shared-side-sewer-is", text: "What a shared side sewer actually is" },
      {
        type: "p",
        text: "[Seattle Public Utilities](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers) puts it simply. Sharing a side sewer means the pipe leaving your property combines with a pipe from a neighboring property before it reaches the public main under the street.",
      },
      {
        type: "p",
        text: "From the point where those pipes meet, you and your neighbors share maintenance and repair responsibility for the rest of the run. Above that point, your own branch is yours alone. That join point decides everything else here.",
      },
      {
        type: "figure",
        src: "/blog/shared-side-sewer-repair-cost-seattle/branch-join-point-shared-run.webp",
        alt: "Diagram of a shared side sewer in Seattle showing each owner's own branch, the join point, and the shared run to the public main",
        caption: "The join point is what decides whether a defect is yours alone or everyone on the run.",
      },
      {
        type: "p",
        text: "If you are still working out who owns what, start with our post on [who owns the side sewer under your yard](/blog/side-sewer-seattle-who-owns-it).",
      },
      { type: "h2", id: "shared-is-not-split", text: "Shared does not mean split down the middle" },
      {
        type: "p",
        text: "Sharing responsibility is not the same as sharing the bill in equal parts. The city does not referee the arithmetic.",
      },
      {
        type: "p",
        text: "[Seattle's side sewer code](https://seattle.gov/Documents/Departments/SDCI/Codes/SideSewerSeattleMunicipalCode.pdf) says each responsible party is jointly and severally liable for a violation of the chapter. It also says the Director may take enforcement action, in whole or in part, against any responsible party, and that applicable civil penalties may be imposed against each one.",
      },
      {
        type: "p",
        text: "In plain words, if a shared line is failing and nobody fixes it, the city can come after one owner for the whole thing, even though two other houses use the same pipe. Getting a share back from the others is private.",
      },
      {
        type: "figure",
        src: "/blog/shared-side-sewer-repair-cost-seattle/joint-and-several-liability.webp",
        alt: "Three Seattle homes on one shared side sewer, with Seattle Municipal Code 21.16.354 on joint and several liability for the whole repair",
        caption: "Liable for the whole repair is not the same as liable for a third of it.",
      },
      { type: "h2", id: "find-the-join-point", text: "Find the join point before anyone talks money" },
      {
        type: "p",
        text: "You cannot see a join point from the surface, and guessing is expensive. A [camera inspection](/services/sewer-inspection) settles it. A self-leveling camera runs the full length of the line, and a sonde transmitter, which is a small signal emitter on the camera head, marks the depth and position of each defect to the foot.",
      },
      { type: "p", text: "That footage answers the questions the whole split depends on:" },
      {
        type: "p",
        text: "**Where the defect sits.** Above the join it is your repair alone. Below it, it is shared.",
      },
      {
        type: "p",
        text: "**How long the shared run is.** The footage gives the distance from the join to the main, which is what a per-foot price multiplies.",
      },
      {
        type: "p",
        text: "**What the pipe is made of.** [Clay, cast iron and Orangeburg](/blog/clay-cast-iron-orangeburg-pipe-seattle) each fail in their own way, and each one changes the method.",
      },
      {
        type: "p",
        text: "**How deep the line sits.** Depth drives access, restoration and the size of the job.",
      },
      {
        type: "p",
        text: "Your property's [side sewer card](https://maps.seattle.gov/sidesewercardviewer/) from Seattle Public Utilities also shows the layout the city has on record.",
      },
      { type: "h2", id: "what-it-costs", text: "What a shared side sewer repair costs in Seattle" },
      {
        type: "p",
        text: "Nobody can price a buried pipe over the phone, but the city publishes a useful anchor. Seattle Public Utilities puts a repair that does not require digging, meaning re-lining or pipe bursting, at [roughly $100 to $170 per foot](https://www.seattle.gov/documents/Departments/SPU/Services/DrainageSewer/SPU_Taking-Care-of-Your-Sewer-Pipe.pdf), depending on the circumstances.",
      },
      {
        type: "p",
        text: "On a shared line, the length that matters is the stretch from the join point to the main, because that is the part everyone is responsible for. A short shared run can be a modest job. A long one under a street is not.",
      },
      {
        type: "p",
        text: "Two other figures are worth knowing. Routine cleaning of a side sewer generally runs under $1,500 and needs no city permit. Repair is different. [Permits are always required](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/repair-methods) for side sewer repair work, on private property and in the right of way, and the permit cost depends on the scope.",
      },
      {
        type: "figure",
        src: "/blog/shared-side-sewer-repair-cost-seattle/shared-side-sewer-costs-permits.webp",
        alt: "Seattle Public Utilities figures for side sewer work, $100 to $170 per foot for no-dig repair, routine cleaning under $1,500, and a permit always required for repair",
        caption: "The city publishes the per-foot range. The length of the shared run is what makes the bill big or small.",
      },
      {
        type: "p",
        text: "Treat that as a ballpark. The real number comes from a written estimate after someone has looked inside the pipe. The factors that move it are in our guide to [sewer line repair cost in Seattle](/blog/sewer-line-repair-cost-seattle).",
      },
      { type: "h2", id: "agree-first", text: "Agree on the scope and the contractor first" },
      {
        type: "p",
        text: "SPU's advice for shared lines is practical. Come to an agreement with your neighbors on the scope of repairs required, and agree on which contractor will do the work. The city also recommends getting at least three written bids before any repair starts.",
      },
      { type: "p", text: "A few things make that easier:" },
      {
        type: "p",
        text: "**One contractor, one permit.** Splitting a single run between two companies creates a seam nobody wants to stand behind.",
      },
      {
        type: "p",
        text: "**The same scope on every bid.** Three quotes only compare if all three price the same length and the same method.",
      },
      {
        type: "p",
        text: "**Share the footage.** Every owner should see the same video before being asked to pay for anything.",
      },
      {
        type: "p",
        text: "**Put the split in writing.** Agree the shares and the payment timing before the crew is booked, not after.",
      },
      { type: "h2", id: "neighbor-will-not-pay", text: "If a neighbor will not pay" },
      { type: "p", text: "It happens, and it is the main reason shared repairs stall." },
      {
        type: "p",
        text: "Waiting is not neutral. A failing shared line keeps failing, and the code lets the city act against any single owner, so delay shifts the risk onto whoever is easiest to reach.",
      },
      {
        type: "p",
        text: "Keep the paperwork. The camera footage, the bids, the permit and the invoice are what any later conversation about reimbursement rests on.",
      },
      {
        type: "p",
        text: "If the question is whether the defect is even on the private side, SPU's side sewer team will help establish responsibility at SideSewerRequests@seattle.gov. Recovering a neighbor's share is a question for a lawyer, not a plumber.",
      },
      { type: "h2", id: "one-number", text: "Get one number everyone on the line can see" },
      {
        type: "p",
        text: "Gary's Pipelining and Drain Cleaning is based in Tukwila and works on side sewers across Seattle, Tacoma, Bellevue, Renton and Federal Way. Every job starts with a camera inspection and a written estimate, so every owner on a shared line sees the same footage and the same figure. If the answer is a [full sewer replacement](/services/sewer-replacement), we pull the permits and handle the restoration.",
      },
      {
        type: "callout",
        title: "One inspection, one estimate for the whole line.",
        text: "Call (206) 535-8460 for a free estimate, or any time at all if a line is backing up now. You can also [request an estimate online](/contact).",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqs: [
      {
        q: "How do I know if my side sewer is shared?",
        a: "A camera inspection shows the join point directly, and your property's side sewer card shows the layout the city has on record. If that is not clear, SPU's side sewer team can help.",
      },
      {
        q: "Does the city split the cost between the neighbors?",
        a: "No. The city's part is the code and the permit. Because each responsible party is jointly and severally liable, enforcement can land on one owner for the whole repair. Dividing the bill is left to the owners.",
      },
      {
        q: "Do we need a permit to repair a shared side sewer?",
        a: "Yes. Permits are always required for repair work on side sewers, both on private property and in the right of way. Root removal and unclogging do not need one.",
      },
      {
        q: "Can a shared line be fixed without digging up both yards?",
        a: "Often, yes. Lining rebuilds the pipe from the inside. Pipe bursting pulls a new line through using two access pits instead of a trench along the whole run. Which one fits depends on the pipe's condition, which is what the camera shows.",
      },
    ],
    faqTitle: "Shared side sewer questions we get asked",
  },
  {
    slug: "hydro-jetting-vs-snaking-seattle",
    title: "Hydro Jetting vs Snaking When Rain Backs Up Your Sewer",
    metaTitle: "Hydro Jetting vs Snaking: Seattle Sewer Backups in Rain",
    metaDescription:
      "Snaking cleared the line, then heavy rain backed it up again. See how hydro jetting vs snaking compares in Seattle, and when neither one is the real fix.",
    excerpt:
      "When a cleared line keeps failing in heavy rain, the method matters. One opens a path through the clog, the other cleans the pipe wall.",
    category: "Homeowner guide",
    publishedAt: "2026-12-22",
    cover: {
      src: "/blog/hydro-jetting-vs-snaking-seattle/hydro-jetting-vs-snaking-cover.webp",
      alt: "Cover graphic for a Seattle guide to hydro jetting vs snaking, showing a cable opening a path and a jet cleaning the pipe wall",
    },
    shareImage: "/blog/hydro-jetting-vs-snaking-seattle/hydro-jetting-vs-snaking-share.jpg",
    takeaways: [
      "King County estimates groundwater and stormwater make up 75% of peak winter sewer flow.",
      "Snaking opens a path through the clog. Hydro jetting cleans grease, scale and roots off the pipe wall.",
      "A camera inspection comes first, because high-pressure cleaning can damage a pipe that is already failing.",
    ],
    keywords: [
      "hydro jetting vs snaking",
      "hydro jetting costs in Seattle",
      "sewer camera inspection",
      "side sewer cleaning",
      "rooter machine",
      "sewer backups when it rains",
      "tree roots",
    ],
    relatedServices: ["hydro-jetting", "rooter-service", "sewer-inspection", "trenchless-sewer-repair"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "It rains hard for 2 days and the basement floor drain comes up again. Last time, someone ran a cable through the line, the water dropped and the job looked finished. It held until the next big storm.",
      },
      {
        type: "p",
        text: "When a cleared line keeps failing in heavy rain, the choice of hydro jetting vs snaking matters, because the 2 methods leave the pipe in very different shape. One opens a path through the clog. The other cleans the pipe wall. And sometimes the camera shows that neither one is the real fix.",
      },
      { type: "h2", id: "why-it-backs-up-again", text: "Why a cleared line backs up again when it rains" },
      {
        type: "p",
        text: "In dry weather, your sewer line only has to carry what the house sends down it. In a wet Seattle winter it can be carrying a lot more.",
      },
      {
        type: "p",
        text: "[King County](https://kingcounty.gov/en/dept/dnrp/waste-services/wastewater-treatment/programs/infiltration-inflow) tracks 2 kinds of extra water in the sewers. One is groundwater that leaks in through cracks, holes and failed joints. The other is stormwater that gets in from sources like roof drains. The county estimates that together they make up 75% of peak flows in its sewer system during the winter months. It puts most of that down to aging infrastructure, and it points to side sewers on private property in particular.",
      },
      {
        type: "p",
        text: "Now picture an older pipe with grease, scale or roots still stuck to the wall. In a dry week, the narrow opening is enough. In a storm, groundwater can take up part of that same opening, and what your house sends down has less room to leave.",
      },
      {
        type: "figure",
        src: "/blog/hydro-jetting-vs-snaking-seattle/storm-adds-water-same-pipe.webp",
        alt: "The same narrowed sewer pipe in a dry week and in heavy rain, when groundwater leaks in at a loose joint and fills the opening",
        caption: "The pipe has not changed between the 2 drawings. Only the amount of water in it has.",
      },
      {
        type: "p",
        text: "Our guide to [sewer backups when it rains in Seattle](/blog/sewer-backup-when-it-rains-seattle) covers the causes and who to call. This post is about the cleaning itself.",
      },
      { type: "h2", id: "what-each-one-does", text: "Hydro jetting vs snaking: what each one does to the pipe" },
      { type: "p", text: "Both can clear a blocked sewer. The difference is what they leave behind." },
      {
        type: "p",
        text: "**Snaking, also called cabling.** A [rooter machine](/services/rooter-service) feeds a motorized cable with a rotating cutting head down the pipe. It is often the fastest way to get a backed-up line flowing. It can also leave grease and scale on the pipe wall.",
      },
      {
        type: "p",
        text: "**Hydro jetting.** A hose with a special nozzle sends pressurized water forward and backward through the line. [Hydro jetting](/services/hydro-jetting) scours grease, scale, sludge and roots off the wall, at up to several thousand PSI, or pounds per square inch.",
      },
      {
        type: "p",
        text: "An older [EPA fact sheet on sewer cleaning](https://mwrd.org/media/3694) draws a similar line. It says jetting directs water at high speed against the pipe walls. Rodding, a close relative of snaking, breaks up grease and cuts roots but does not effectively remove sand or grit. The sheet is from 1999 and covers public sewers, so treat it as background.",
      },
      {
        type: "p",
        text: "For a line that only fails in heavy rain, that difference counts. The more of the pipe's width you get back, the more room there is when groundwater joins the flow.",
      },
      {
        type: "figure",
        src: "/blog/hydro-jetting-vs-snaking-seattle/snaking-vs-jetting-pipe-wall.webp",
        alt: "Hydro jetting vs snaking compared inside a sewer pipe: before cleaning, after snaking and after hydro jetting",
        caption: "Snaking gets the water moving. Jetting gives the pipe its width back.",
      },
      { type: "h2", id: "when-snaking-is-right", text: "When snaking is still the right call" },
      { type: "p", text: "Snaking is not the lesser option. It makes sense when:" },
      {
        type: "p",
        text: "**The line is backed up right now.** Getting the water moving comes first. The wall can be cleaned after that.",
      },
      {
        type: "p",
        text: "**It is one localized clog.** Cabling is quick, and it works well on a single blockage.",
      },
      {
        type: "p",
        text: "**The camera cannot get through.** A fully blocked pipe may need to be opened before anyone can see what is behind the blockage.",
      },
      {
        type: "p",
        text: "One safety step is easy to miss. [Seattle Public Utilities (SPU)](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/backups) says to call Puget Sound Energy at 1 (888) 225-5773 before anyone tries to clear a blocked side sewer, so a gas line is not damaged.",
      },
      { type: "h2", id: "camera-before-the-jet", text: "Why the camera goes down before the jet" },
      {
        type: "p",
        text: "Jetting is strong enough to do harm in the wrong pipe. SPU's own [side sewer page](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/repair-methods) warns that high-pressure cleaning tools can damage pipes further. Older Seattle homes often sit on [clay, cast iron or Orangeburg pipe](/blog/clay-cast-iron-orangeburg-pipe-seattle), and nobody can judge its condition from the lawn.",
      },
      {
        type: "p",
        text: "So we run a [camera inspection](/services/sewer-inspection) first to confirm the pipe can handle it. The pressure and nozzle are then matched to the pipe's age, material and condition. If the pipe is too far gone to jet, you hear that before any water goes in. Our post on [what a sewer camera inspection shows](/blog/sewer-camera-inspection-seattle) walks through the footage.",
      },
      { type: "h2", id: "what-jetting-will-not-fix", text: "What jetting will not fix" },
      {
        type: "p",
        text: "A clean pipe is not always a sound pipe. Jetting will not solve these 3 problems:",
      },
      {
        type: "p",
        text: "**Cracks and open joints.** Jetting clears the roots but does not close the gap they came through. Groundwater can still get in, and the [roots can grow back](/blog/tree-roots-sewer-line-seattle). [Lining the pipe from the inside](/services/trenchless-sewer-repair) removes the joints.",
      },
      {
        type: "p",
        text: "**A collapsed or badly sagging section.** Water cannot push a pipe back into shape. That stretch may need [pipe bursting](/services/pipe-bursting), which pulls a new pipe through the old one.",
      },
      {
        type: "p",
        text: "**A full public main.** About one third of Seattle has a [combined sewer system](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/for-our-waters/reducing-combined-sewer-overflows), where stormwater and sewage share the same pipes. SPU says [heavy rain can overwhelm the sewers](https://www.seattle.gov/utilities/your-services/emergencies/weather) in some areas and cause backups. Cleaning your own pipe does not change that. If your contractor suspects the main, call SPU at (206) 386-1800.",
      },
      {
        type: "figure",
        src: "/blog/hydro-jetting-vs-snaking-seattle/what-jetting-will-not-fix.webp",
        alt: "What can fit each sewer problem: snaking, hydro jetting, lining or pipe bursting, plus 2 limits on any sewer cleaning in Seattle",
        caption: "Match the fix to what is wrong with the pipe, not to the storm.",
      },
      { type: "h2", id: "hydro-jetting-cost", text: "What hydro jetting costs in Seattle" },
      {
        type: "p",
        text: "[Angi's Seattle data](https://www.angi.com/articles/hydro-jetting-cost/wa/seattle) puts the average hydro jetting job at $528, with most homeowners paying $389 to $667. Heavy clogs and tree roots run about $700 to $800. Treat those numbers as a ballpark and not a quote.",
      },
      {
        type: "p",
        text: "SPU's [sewer pipe care guide](https://www.seattle.gov/documents/Departments/SPU/Services/DrainageSewer/SPU_Taking-Care-of-Your-Sewer-Pipe.pdf) says routine side sewer cleaning is generally under $1,500, depending on length, access and debris. Our estimates are free, and the [current coupons](/coupons) change every month, so look before you book. If the camera finds damage instead, see what moves [sewer line repair cost in Seattle](/blog/sewer-line-repair-cost-seattle).",
      },
      { type: "h2", id: "before-the-next-storm", text: "Find out what your line needs before the next storm" },
      {
        type: "p",
        text: "Gary's Pipelining and Drain Cleaning is based in Tukwila and works on sewer lines across Seattle, Tacoma, Bellevue, Renton and Federal Way. If yours keeps backing up in the rain, start with a sewer [camera inspection](/services/sewer-inspection). You see the footage, and you know whether the line needs a cable, [hydro jetting](/services/hydro-jetting) or a repair before you decide.",
      },
      {
        type: "callout",
        title: "See inside the line before anyone picks a method.",
        text: "Call (206) 535-8460 for a free estimate, or any time if a line is backing up now. You can also [request an estimate online](/contact).",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqs: [
      {
        q: "Is hydro jetting safe for old clay or cast iron pipe?",
        a: "It can be, once a camera has confirmed the pipe can take it and the pressure is set to match. Badly deteriorated pipe may need lining or replacement instead.",
      },
      {
        q: "Does hydro jetting get rid of tree roots?",
        a: "It clears the roots inside the pipe. It does not seal the crack or joint they came through, so they can come back unless that gap is closed.",
      },
      {
        q: "How often should an older sewer line be jetted?",
        a: "It depends on root activity and the age of the pipe. Many older homes benefit from maintenance jetting every 1 to 2 years. SPU also recommends a video inspection at least every 8 to 10 years, or at least every 2 to 3 years if large trees or shrubs grow near the pipe.",
      },
      {
        q: "Do I need a permit to have my side sewer cleaned in Seattle?",
        a: "No. SPU says permits are not required for root removal or unclogging. Repair work on a side sewer does need one.",
      },
    ],
    faqTitle: "Common questions about hydro jetting and snaking",
  },
  {
    slug: "sump-pump-maintenance-seattle",
    title: "Sump Pump Maintenance in Seattle: Checks Worth Doing",
    metaTitle: "Sump Pump Maintenance in Seattle: Checks Worth Doing",
    metaDescription:
      "Sump pump maintenance is best done before a storm, not during one. Use these simple checks on the float, pit and discharge line in your Seattle house.",
    excerpt:
      "The middle of a storm is a poor time to find out your sump pump does not work. Here is what to check, what each result means and when to call someone.",
    category: "Homeowner guide",
    publishedAt: "2026-12-29",
    cover: {
      src: "/blog/sump-pump-maintenance-seattle/sump-pump-maintenance-seattle-cover.webp",
      alt: "Cover graphic for a Seattle sump pump maintenance guide, showing a house in the rain with a pump, float and discharge line below the basement floor",
    },
    shareImage: "/blog/sump-pump-maintenance-seattle/sump-pump-maintenance-seattle-share.jpg",
    takeaways: [
      "About 75% of Sea-Tac's yearly precipitation falls from October through March, so the pump is needed most in winter.",
      "Turn off the breaker and unplug the pump first. Zoeller says to wait 2.5 hours before servicing a submersible pump.",
      "Pour water into the pit and make the pump turn on and off at least twice. Zoeller says to inspect and test it at least every 3 months.",
    ],
    keywords: [
      "sump pump maintenance seattle",
      "sump pump test",
      "float switch",
      "sump pit",
      "discharge line",
      "check valve",
      "battery backup",
    ],
    relatedServices: ["sump-pump-installation", "sewer-inspection", "drain-cleaning", "water-main-repair"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "It has rained since yesterday. You walk past the sump pit in the basement, see the lid, and realize you cannot remember the last time you heard the pump run.",
      },
      {
        type: "p",
        text: "The middle of a storm is a poor time to find out it does not work. Sump pump maintenance in Seattle is mostly a matter of looking, clearing out dirt and pouring in some water. Here is what to check, what each result means and when to stop and call someone.",
      },
      { type: "h2", id: "why-wet-months-are-hard", text: "Why Seattle's wet months are hard on a sump pump" },
      {
        type: "p",
        text: "[NOAA's averages for Sea-Tac Airport](https://www.ncei.noaa.gov/access/us-climate-normals/#dataset=normals-monthly&timeframe=30&location=WA&station=USW00024233) cover 1991 to 2020. About 75% of the year's precipitation falls from October through March. November averages 6.31 inches and July only 0.60. So a pump can sit quiet all summer, then be needed again and again.",
      },
      {
        type: "p",
        text: "Groundwater collects in the sump pit, a basin set into the low point of a basement or crawl space. The rising water lifts the float switch, which turns the pump on. The pump pushes the water up the discharge line and out of the house. When the level drops, the float turns it off.",
      },
      {
        type: "p",
        text: "A failed or undersized [sump pump](/services/sump-pump-installation) is one of the more common causes of a flooded basement in a heavy storm.",
      },
      {
        type: "figure",
        src: "/blog/sump-pump-maintenance-seattle/sump-pump-parts-to-check.webp",
        alt: "Cutaway of a basement sump pump with 5 things to check: power, pit and inlet, float, check valve and discharge line",
        caption: "The 5 checks follow the pump from its power supply to the end of the pipe outside.",
      },
      { type: "h2", id: "five-checks-in-order", text: "Sump pump maintenance: 5 checks to do in order" },
      {
        type: "p",
        text: "Safety comes first. Pump maker Zoeller's [July 2026 manual](https://zoellerpumps.com/wp-content/uploads/sites/3/2026/07/fm2676-3-Year-Warranty-Installation-Instructions.pdf) says to shut off the breaker and unplug the pump before servicing it. For a submersible pump, which sits down in the pit, it says to wait 2.5 hours after that because the oil inside gets hot and pressurized. Do not stand in water while you work. If the basement has already flooded, [Seattle's flood safety page](https://www.seattle.gov/flood-safety) says to stay out until the flooding has gone down.",
      },
      {
        type: "p",
        text: "**1. The plug.** The pump should be plugged straight into the outlet, never into an extension cord. If the outlet has test and reset buttons, make sure it has not tripped. Then turn off the breaker and unplug the pump for the next 3 checks.",
      },
      {
        type: "p",
        text: "**2. The pit and the inlet.** Lift the lid and use a flashlight. The [City of Ann Arbor's sump pump checklist](https://www.a2gov.org/media/oebhtqz3/sumppumpmaintenancechecklist.pdf) says a little sand at the bottom is normal, but too much causes problems. Clear out mud, rocks and anything loose. Make sure the inlet, where water enters the pump, is not plugged.",
      },
      {
        type: "p",
        text: "**3. The float.** It should move freely without touching the pit wall, the pipe or anything else.",
      },
      {
        type: "p",
        text: "**4. The check valve and vent hole.** The check valve is a one-way valve on the discharge pipe. It stops pumped water from falling back into the pit. Below it there should be a small vent hole that lets trapped air out. Clear the hole if it is blocked.",
      },
      {
        type: "p",
        text: "**5. The discharge line.** Follow it to the end outside. Look for leaks, damage or a blockage.",
      },
      { type: "h2", id: "bucket-test", text: "How to run a sump pump test with a bucket" },
      {
        type: "p",
        text: "Plug the pump back in, turn the breaker on and pour water into the pit. [North Dakota State University Extension](https://www.ag.ndsu.edu/news/newsreleases/2016/march-14-2016/check-your-sump-pump-now) says to pour slowly, at about the speed water would normally come in. Make the pump turn on and off at least twice. Ann Arbor's checklist says 3 to 4 gallons is usually enough to start it.",
      },
      {
        type: "p",
        text: "Watch the float, and listen. A small stream of water from the vent hole while the pump runs is normal. A pump that sounds like it is moving gravel, or a float that is slow to respond, may mean you need a new pump.",
      },
      {
        type: "p",
        text: "If something is off, Zoeller's service checklist gives you a place to start:",
      },
      {
        type: "p",
        text: "**It will not start.** Check the power, then see if the float is being held down.",
      },
      {
        type: "p",
        text: "**It starts and stops too often.** The check valve may be stuck, or the pit may be too small.",
      },
      {
        type: "p",
        text: "**It will not shut off.** Look for debris under the float, or a float caught on the side of the pit.",
      },
      {
        type: "p",
        text: "**It runs but moves little water.** Check for a blocked strainer, discharge pipe or vent hole.",
      },
      {
        type: "figure",
        src: "/blog/sump-pump-maintenance-seattle/sump-pump-test-results.webp",
        alt: "What a sump pump test tells you: 4 problems matched to where to look first, plus 2 signs to take seriously",
        caption: "Start with the simple causes: power, dirt and a float that cannot move.",
      },
      {
        type: "p",
        text: "One more sign only shows up in a storm. If the pump runs almost constantly in heavy rain, or the basement still gets damp, it may be too small for the groundwater around your home.",
      },
      { type: "h2", id: "where-the-water-goes", text: "Check where the water goes outside" },
      {
        type: "p",
        text: "During the test, have someone watch the end of the discharge line. Water should come out freely and run away from the house.",
      },
      {
        type: "p",
        text: "Seattle Public Utilities' [wet weather tips](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/drainage-issues/wet-weather-preparation) say to send downspout water at least 5 feet from the foundation and off the neighbors' property. That distance is written for downspouts, not pumps, so treat it as a starting point. The same page says never to discharge water over the edge of a steep hill.",
      },
      {
        type: "p",
        text: "Some discharge lines run into an underground pipe instead. In Seattle, connecting to a public sewer or storm drain needs a [side sewer permit](https://www.seattle.gov/utilities/construction-resources/sewer-and-drainage/side-sewer-permits). That does not mean every hookup is allowed, so ask about your line at SideSewerInfo@seattle.gov. Outside Seattle, ask your own city.",
      },
      { type: "h2", id: "how-often", text: "How often to do sump pump maintenance in Seattle" },
      {
        type: "p",
        text: "Zoeller says to inspect and test the system at least every 3 months. Your own pump's manual comes first. If you have lost it, this schedule keeps to the 3-month rule and fits the local rain:",
      },
      {
        type: "p",
        text: "**September: full check.** Do all 5 checks and the test pour before the rain sets in.",
      },
      {
        type: "p",
        text: "**December: test pour.** Check the plug, the outlet and the end of the pipe outside as well.",
      },
      {
        type: "p",
        text: "**March: test pour.** Listen for any sound that was not there in winter.",
      },
      {
        type: "p",
        text: "**June: clean and test.** Clear out any mud and grit left in the pit.",
      },
      {
        type: "figure",
        src: "/blog/sump-pump-maintenance-seattle/sump-pump-maintenance-schedule-seattle.webp",
        alt: "Seattle sump pump maintenance schedule for September, December, March and June, with average Sea-Tac precipitation for each month",
        caption: "The months are our suggestion. The 3-month gap comes from the pump maker.",
      },
      {
        type: "p",
        text: "If it is already winter and you have never tested the pump, do the full check now.",
      },
      { type: "h2", id: "water-from-somewhere-else", text: "Signs the water is coming from somewhere else" },
      {
        type: "p",
        text: "A sump pump only handles the groundwater that reaches its pit. If water is coming up through a floor drain, or your toilets gurgle and showers drain slowly, look at the sewer line. These are among the [8 signs of a failing sewer line](/blog/signs-failing-sewer-line-seattle). Our guide to [sewer backups when it rains in Seattle](/blog/sewer-backup-when-it-rains-seattle) covers the causes, and a [camera inspection](/services/sewer-inspection) shows what is wrong inside the pipe.",
      },
      {
        type: "p",
        text: "If the ground between the water meter and the house stays wet, you may have a leak instead. Start with our post on [water service line repair](/blog/water-service-line-repair-seattle).",
      },
      { type: "h2", id: "before-the-next-heavy-rain", text: "Get your pump looked at before the next heavy rain" },
      {
        type: "p",
        text: "Gary's Pipelining and Drain Cleaning is based in Tukwila and works across Seattle, Tacoma, Bellevue, Renton and Federal Way. We service and replace [sump pumps](/services/sump-pump-installation) that have failed or cannot keep up. If your test turned up something you cannot clear yourself, [ask for a free estimate](/contact) and tell us what the pump did. Check the [current coupons](/coupons) before you book.",
      },
      {
        type: "callout",
        title: "Water coming in now?",
        text: "Call (206) 535-8460, any time of day or night if water is coming in now.",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqs: [
      {
        q: "Why does my sump pump keep turning on and off?",
        a: "The check valve may be stuck or missing. Water falls back into the pit after each run and starts the pump again. That extra switching shortens the pump's life.",
      },
      {
        q: "Can I pour cleaning chemicals into the sump pit?",
        a: "No. Zoeller warns that harmful chemicals, such as solvents and degreasers, can break down the seals and other parts and make the pump fail early.",
      },
      {
        q: "Will my sump pump work in a power outage?",
        a: "Not without a backup. A battery backup keeps it running when the power goes out, and we can install one.",
      },
    ],
    faqTitle: "Common questions about sump pumps",
  },
  {
    slug: "water-main-vs-sewer-line-problem",
    title: "Water Main vs Sewer Line Problem: How to Tell",
    metaTitle: "Water Main vs Sewer Line Problem: How to Tell",
    metaDescription:
      "Water main vs sewer line problem? Check your faucets, your drains and your water meter. Here is how to tell which pipe is failing and who has to fix it.",
    excerpt:
      "A soggy patch in the yard could be rain, or one of the 2 pipes under it. Your faucets, your drains and your water meter can tell you which one.",
    category: "Homeowner guide",
    publishedAt: "2026-12-30",
    cover: {
      src: "/blog/water-main-vs-sewer-line-problem/water-main-vs-sewer-line-problem-cover.webp",
      alt: "Cover graphic for a Seattle guide to a water main vs sewer line problem, showing a house with a water line on one side and a sewer line on the other",
    },
    shareImage: "/blog/water-main-vs-sewer-line-problem/water-main-vs-sewer-line-problem-share.jpg",
    takeaways: [
      "A failing water line tends to show up at your faucets and on your bill. A failing sewer line tends to show up at your drains.",
      "Seattle Public Utilities' 30-minute meter test can show an underground leak between the meter and the building's shut-off valve.",
      "In Seattle you look after the water line from the city union to the building, and you own your side sewer all the way to the public main.",
    ],
    keywords: [
      "water main vs sewer line problem",
      "water service line",
      "side sewer",
      "water meter",
      "slow drains",
      "sewer camera inspection",
      "water main repair",
    ],
    relatedServices: ["water-main-repair", "sewer-inspection", "trenchless-sewer-repair", "pipe-bursting"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "There is a soggy patch in the front yard that was not there last week. It could be rain. It could also be one of the 2 pipes buried under it.",
      },
      {
        type: "p",
        text: "To sort out a water main vs sewer line problem, start with 3 things you can check yourself: your faucets, your drains and your water meter. Here is what each one tells you, who owns which pipe and who to call.",
      },
      { type: "h2", id: "two-pipes-two-jobs", text: "Water main vs sewer line: 2 pipes, 2 different jobs" },
      {
        type: "p",
        text: "One pipe brings clean water in. The other takes used water out.",
      },
      {
        type: "p",
        text: "**The water line.** This is the small buried pipe that brings water from the main in the street to your house. Its proper name is the [water service line](https://www.mytpu.org/payment-billing/payment-assistance/water-grants-and-loans/), though our page calls it [water main repair](/services/water-main-repair).",
      },
      {
        type: "p",
        text: "**The sewer line.** This carries wastewater from your sinks, showers and toilets to the public sewer. Seattle calls it a side sewer.",
      },
      {
        type: "p",
        text: "[Angi's guide to home plumbing](https://www.angi.com/articles/how-does-my-home-plumbing-system-work.htm) explains that the supply side runs on pressure and the drain side runs on gravity. So a failing water line tends to show up at your faucets and on your bill. A failing sewer line tends to show up at your drains.",
      },
      {
        type: "figure",
        src: "/blog/water-main-vs-sewer-line-problem/water-line-and-sewer-line-under-yard.webp",
        alt: "Cutaway of a Seattle yard showing the water line running through the meter to the house and the side sewer sloping down to the public sewer main",
        caption: "Both pipes cross the same yard, but only the water line passes through the meter.",
      },
      { type: "h2", id: "signs-water-line", text: "Signs the water line is the problem" },
      {
        type: "p",
        text: "**Low pressure around the house.** Look for a drop throughout the home, not at just 1 faucet.",
      },
      {
        type: "p",
        text: "**A higher bill with no change in use.** Water that leaks out past the meter still gets counted.",
      },
      {
        type: "p",
        text: "**Wet or very green ground.** The [City of Grand Rapids leak guide](https://www.grandrapidsmi.gov/departments/water-system/water-leak-detection-guide/) lists both as signs of an underground service line leak.",
      },
      {
        type: "p",
        text: "**Rusty water, dirt or air at the tap.** These are on the same list, but discolored water can also come from the city's side.",
      },
      { type: "h2", id: "signs-sewer-line", text: "Signs the sewer line is the problem" },
      {
        type: "p",
        text: "**More than 1 slow drain.** One slow sink is usually a local clog. Slow drains in several parts of the house [suggest the main sewer line](https://www.angi.com/articles/warning-signs-main-sewer-line-clog.htm).",
      },
      {
        type: "p",
        text: "**Gurgling toilets or drains.** That can mean trapped air or a restricted flow.",
      },
      {
        type: "p",
        text: "**Water where you did not use any.** If you flush a toilet and water rises in a basement drain, look to the main sewer line.",
      },
      {
        type: "p",
        text: "**A sewage smell, indoors or outside.** A dry drain trap or a vent problem can smell too, so do not rely on smell alone.",
      },
      {
        type: "p",
        text: "**Wet or very green ground.** A leaking sewer line can do this too.",
      },
      {
        type: "p",
        text: "Our post on the [8 signs of a failing sewer line](/blog/signs-failing-sewer-line-seattle) covers these in more detail.",
      },
      {
        type: "figure",
        src: "/blog/water-main-vs-sewer-line-problem/water-line-vs-sewer-line-signs.webp",
        alt: "Signs of a water line problem next to signs of a sewer line problem, plus wet ground, which can come from either pipe",
        caption: "Wet ground is on both lists, so it cannot settle the question by itself.",
      },
      { type: "h2", id: "water-meter-test", text: "Wet yard? Let the water meter decide" },
      {
        type: "p",
        text: "Either pipe can cause a wet patch. So can rain, poor drainage or an irrigation problem. The meter helps because it only counts water coming in.",
      },
      {
        type: "p",
        text: "This is [Seattle Public Utilities' own leak check](https://seattle.gov/utilities/your-services/water/metering/detect-leaks):",
      },
      {
        type: "p",
        text: "**1. Turn everything off.** That means every faucet and every appliance that uses water.",
      },
      {
        type: "p",
        text: "**2. Read the meter.** It is usually in the parking strip or sidewalk at the front or side of the house. Write down the reading on the 1 cubic foot dial.",
      },
      {
        type: "p",
        text: "**3. Wait 30 minutes and read it again.** The 2 readings should be the same.",
      },
      {
        type: "p",
        text: "**4. If the dial moved, close the building's shut-off valve.** Then watch the dial again.",
      },
      {
        type: "p",
        text: "Now read the result:",
      },
      {
        type: "p",
        text: "**The dial stops with the valve closed.** The leak is inside the building. Check for running toilets and faucets first.",
      },
      {
        type: "p",
        text: "**The dial keeps moving with the valve closed.** The leak is underground, between the meter and the valve. That is your water line.",
      },
      {
        type: "p",
        text: "**The dial never moved.** The test found no leak on your side of the meter. If your drains are slow as well, look at the sewer line next.",
      },
      {
        type: "p",
        text: "This test cannot clear the sewer line, because used water never goes back through the meter. For a longer check, the [EPA's version](https://www.epa.gov/watersense/fix-leak-week) waits 2 hours.",
      },
      {
        type: "figure",
        src: "/blog/water-main-vs-sewer-line-problem/water-meter-test-water-line-leak.webp",
        alt: "Water meter test in 4 steps, with what it means if the dial stops, keeps moving or never moves",
        caption: "Seattle Public Utilities' 30-minute check, and what each result points to.",
      },
      { type: "h2", id: "who-is-responsible", text: "Who is responsible for which pipe" },
      {
        type: "p",
        text: "In Seattle, you look after the [private water line](https://seattle.gov/utilities/construction-resources/water) from the city union to the building. The union is the fitting after the meter where the city's side ends. The sewer goes further. You own your [side sewer](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers) all the way to the public main, which usually runs under the street.",
      },
      {
        type: "p",
        text: "Nearby cities have their own rules:",
      },
      {
        type: "p",
        text: "**Tacoma.** You own the [water line from the meter to the house](https://www.mytpu.org/payment-billing/payment-assistance/water-grants-and-loans/), and the [side sewer](https://tacoma.gov/government/departments/environmental-services/wastewater/wastewater-resources/) is yours to maintain and repair.",
      },
      {
        type: "p",
        text: "**Renton.** The [side sewer](https://www.rentonwa.gov/City-Services/Utilities/Utility-Systems/Wastewater-Utility-Engineering) is yours from the house to the City main. For the water line, ask whoever sends your water bill where your part starts.",
      },
      {
        type: "p",
        text: "**Bellevue.** The water line is yours [from the meter to your home](https://bellevuewa.gov/city-government/departments/utilities/manage-your-utility-services/water/water_resiliency/water-leaks). The City maintains [sewer service connections](https://bellevuewa.gov/city-government/departments/utilities/manage-your-utility-services/wastewater) within its right of way and easements.",
      },
      {
        type: "p",
        text: "Anywhere else, ask your own utility. If your sewer joins a neighbor's, read [who owns a side sewer in Seattle](/blog/side-sewer-seattle-who-owns-it) before you agree to a repair.",
      },
      { type: "h2", id: "what-to-do-next", text: "What to do once you know" },
      {
        type: "p",
        text: "**It looks like the water line.** In Seattle, do not cover an underground repair until the city has [inspected the pipe](https://www.seattle.gov/utilities/construction-resources/water/water-line-inspections). You may also get a [bill adjustment for the leak](https://seattle.gov/utilities/your-services/accounts-and-payments/bills-and-payments/my-bill-seems-too-high/leak-adjustments) if the repair is finished within 60 days of the first high bill. See our guide to [water service line repair](/blog/water-service-line-repair-seattle).",
      },
      {
        type: "p",
        text: "**It looks like the sewer line.** If it is backing up, stop using water and keep people away from the sewage. Turn off the power too, if you can reach the panel without stepping in water. A [sewer camera inspection](/services/sewer-inspection) shows [what is wrong inside the pipe](/blog/sewer-camera-inspection-seattle). Before anyone clears a blocked side sewer, Seattle says to [call Puget Sound Energy](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/backups) at 1 (888) 225-5773, so a gas line is not damaged.",
      },
      {
        type: "p",
        text: "**It looks like the city's side.** For a water, sewer or drainage emergency in Seattle, call the city's [24-hour line](https://seattle.gov/utilities/about/contacts) at (206) 386-1800.",
      },
      {
        type: "p",
        text: "If the repair means digging, [Washington law](https://www.utc.wa.gov/public-safety/pipeline-safety/call-you-dig/dig-law) requires notice through 811 at least 2 full business days before. Digging cannot start until every utility with lines there has responded.",
      },
      { type: "h2", id: "call-us-anyway", text: "Not sure which pipe it is? Call us anyway" },
      {
        type: "p",
        text: "Gary's Pipelining and Drain Cleaning is based in Tukwila and works across Seattle, Tacoma, Bellevue, Renton and Federal Way. We work on both pipes, so you do not have to name the right one first. We can find the leak on a [water line](/services/water-main-repair) or run a [camera down the sewer](/services/sewer-inspection). Check the [current coupons](/coupons) before you book, or [ask for a free estimate](/contact).",
      },
      {
        type: "callout",
        title: "Water or sewage coming in now?",
        text: "Call (206) 535-8460, any time of day or night if water or sewage is coming in now.",
        phone: { label: "(206) 535-8460", href: "tel:+12065358460" },
      },
    ],
    faqs: [
      {
        q: "Can a broken sewer line raise my water bill?",
        a: "Not by itself. The meter counts water on its way in, and the sewer line only carries it away afterward. If your bill jumps, check the toilets first, then the water line.",
      },
      {
        q: "Does brown water mean my water line is failing?",
        a: "Not always. Seattle says an outage can stir up rust and sediment in the pipes. Run the cold water for a few minutes. If it does not clear, wait 1 to 2 hours and try again. Still discolored? Call (206) 386-1800.",
      },
      {
        q: "Is a leaking water line an emergency?",
        a: "It can be. A failing line can quickly flood a basement or undermine a foundation. Our emergency line is open 24/7.",
      },
      {
        q: "Can either pipe be fixed without a trench across the yard?",
        a: "Often, but not always. Lining forms a new pipe inside the old sewer line. Pipe bursting pulls a new pipe along the old one's path, and can suit sewer or water lines. Expect small access points, not zero digging. For a sewer job, see what moves the sewer line repair cost in Seattle.",
      },
    ],
    faqTitle: "Common questions about water and sewer lines",
  },
  {
    slug: "sewer-subcontractor-for-builders",
    title: "Sewer Subcontractor for Builders: How Gary's Works With You",
    metaTitle: "Sewer Subcontractor for Builders in Seattle",
    metaDescription:
      "Looking for a sewer subcontractor for builders in Seattle? See what Gary's takes on, how scheduling and pricing work, and what to check before you sign.",
    excerpt:
      "What Gary's takes on as a sewer subcontractor, how a first job gets scheduled, what you get in writing and how to check any sewer sub before you sign.",
    category: "Contractor guide",
    publishedAt: "2026-12-31",
    cover: {
      src: "/blog/sewer-subcontractor-for-builders/sewer-subcontractor-for-builders-cover.webp",
      alt: "Cover graphic for a guide to hiring a sewer subcontractor for builders, showing a framed building with a sewer line running down to the public main",
    },
    shareImage: "/blog/sewer-subcontractor-for-builders/sewer-subcontractor-for-builders-share.jpg",
    takeaways: [
      "In Seattle, the pipe outside the building is the side sewer. It needs its own permit from Seattle Public Utilities.",
      "Partner jobs get a flat, written estimate, a written workmanship warranty and a place at the front of the queue.",
      "In Washington, using an unregistered sub is a gross misdemeanor, so check every sub on the state's Verify tool before you sign.",
    ],
    keywords: [
      "sewer subcontractor for builders",
      "contractor partnership",
      "trenchless subcontractor",
      "side sewer permit",
      "pipe lining",
      "pipe bursting",
      "sewer inspection",
    ],
    relatedServices: ["trenchless-sewer-repair", "pipe-bursting", "sewer-inspection", "sewer-replacement", "hydro-jetting"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "The framing crew is booked and the plans are approved. Then you get to the sewer line, and nobody on your own crew does that work.",
      },
      {
        type: "p",
        text: "That is the gap a sewer subcontractor for builders fills. Here is what Gary's takes on, how a first job gets scheduled and what you get in writing. You will also see how to check any sewer sub before you sign.",
      },
      { type: "h2", id: "what-a-sewer-subcontractor-for-builders", text: "What a sewer subcontractor for builders takes on" },
      {
        type: "p",
        text: "Start with where the work splits. In Seattle, the pipe outside the building is the [side sewer](https://www.seattle.gov/utilities/construction-resources/sewer-and-drainage/side-sewer-permits), and it runs all the way to the public main. Pipe inside the building counts as plumbing, which Public Health permits and inspects. The property owner is responsible for the whole side sewer, as our post on [who owns a side sewer in Seattle](/blog/side-sewer-seattle-who-owns-it) explains.",
      },
      {
        type: "figure",
        src: "/blog/sewer-subcontractor-for-builders/side-sewer-scope-on-a-new-build.webp",
        alt: "Cutaway of a Seattle building site showing plumbing inside the building, the side sewer outside it, the street and the public sewer main, with the permit for each part",
        caption: "In Seattle, the pipe outside the building is the side sewer, and it has its own permit.",
      },
      {
        type: "p",
        text: "We regularly work as a trenchless and drain subcontractor under general contractors, builders and plumbing companies. Trenchless means the pipe is fixed or replaced without a long open trench. You can hand us:",
      },
      {
        type: "p",
        text: "**Rough-in and tie-ins.** This is the underground pipe for a new build and its connections.",
      },
      {
        type: "p",
        text: "**A check of the old pipe.** Keeping an existing line? A [sewer inspection](/services/sewer-inspection) records it on video and locates each defect to the foot.",
      },
      {
        type: "p",
        text: "**Pipe lining.** We cure a new pipe inside the old one, working from 1 or 2 access points. See [trenchless sewer repair](/services/trenchless-sewer-repair).",
      },
      {
        type: "p",
        text: "**Pipe bursting.** If the old pipe is too damaged to line, [pipe bursting](/services/pipe-bursting) pulls a new one along the same path from 2 small access pits. Our guide to [pipe bursting vs pipe lining](/blog/pipe-bursting-vs-pipe-lining) shows how we choose.",
      },
      {
        type: "p",
        text: "**Hydro jetting.** High-pressure water [cleans the full width of the pipe](/services/hydro-jetting). Our trailer and truck units are rated up to 4,000 PSI.",
      },
      {
        type: "p",
        text: "Trenchless does not suit every site. Other utilities may be in the way, or the line may be very shallow. In that case, we price an open-cut [sewer replacement](/services/sewer-replacement) and give you a written estimate before digging starts.",
      },
      { type: "h2", id: "how-your-first-job-gets-scheduled", text: "How your first job gets scheduled" },
      {
        type: "p",
        text: "Our [contractor partnership](/contractor-partnership) has 5 steps:",
      },
      {
        type: "p",
        text: "**Send a request.** Tell us about your company and the work you need help with. You can attach a plan as a PDF, JPG, PNG or DWG file, up to 10 MB.",
      },
      {
        type: "p",
        text: "**Have a short call.** We typically respond within 1 business day. On the call, we ask about your project types, volume and timelines.",
      },
      {
        type: "p",
        text: "**Go through your workflow.** We fit our process to the way your team already works.",
      },
      {
        type: "p",
        text: "**Meet your contact.** You get a direct line to 1 person who knows your account.",
      },
      {
        type: "p",
        text: "**Book the job.** Partner jobs move to the front of the queue.",
      },
      {
        type: "p",
        text: "If something breaks and cannot wait for a scheduled visit, partners get priority access to our 24/7 emergency line.",
      },
      {
        type: "figure",
        src: "/blog/sewer-subcontractor-for-builders/contractor-partnership-5-steps.webp",
        alt: "The 5 steps from a partnership request to the first scheduled job, next to what contractor partners get",
        caption: "The 5 steps from your request to your first job.",
      },
      { type: "h2", id: "pricing-what-you-get-in-writing", text: "Pricing: what you get in writing" },
      {
        type: "p",
        text: "You get a flat, written estimate, with no surprise change orders on your invoice. Partner work also comes with a written workmanship warranty.",
      },
      {
        type: "p",
        text: "We do not list a set trade discount on our website. Pricing is built to scale with repeat work, so tell us how many jobs you expect in a year and ask what that does to your rate.",
      },
      {
        type: "p",
        text: "Comparing bids? Ask every sewer sub the same 4 questions:",
      },
      {
        type: "p",
        text: "Is the permit in the price, and who applies for it?",
      },
      {
        type: "p",
        text: "Who digs, backfills and restores the surface?",
      },
      {
        type: "p",
        text: "Is a camera check included, before and after the work?",
      },
      {
        type: "p",
        text: "What would change the number, and who has to approve it?",
      },
      {
        type: "p",
        text: "Our post on [sewer line repair cost in Seattle](/blog/sewer-line-repair-cost-seattle) covers what moves a price up or down.",
      },
      { type: "h2", id: "job-records-you-can-pass-to", text: "Job records you can pass to your client" },
      {
        type: "p",
        text: "We take photos and video at each stage, so you can show your client what was done. If the job includes a camera inspection, you also get the footage and a plain written report. Here is [what a sewer camera inspection shows](/blog/sewer-camera-inspection-seattle).",
      },
      { type: "h2", id: "check-any-sewer-sub-before-you", text: "Check any sewer sub before you sign" },
      {
        type: "p",
        text: "In Washington, it is a gross misdemeanor for a contractor to [subcontract to or use an unregistered contractor](https://app.leg.wa.gov/rcw/default.aspx?cite=18.27.020). There is a limited exception if the sub was registered when you signed. Look up every sub, including us:",
      },
      {
        type: "p",
        text: "**Registration.** The state's [Verify tool](https://lni.wa.gov/Verify) shows whether a contractor's registration is active.",
      },
      {
        type: "p",
        text: "**Workers' comp.** The same tool shows whether the account is active and paid up. Labor & Industries (L&I) warns that a general contractor [could be held responsible](https://lni.wa.gov/forms-publications/F262-262-000.pdf) for a sub's unpaid premiums.",
      },
      {
        type: "p",
        text: "**Alerts.** File a tracking request with L&I. For 1 year, it will send you a letter if the sub fails to pay premiums or renew its registration.",
      },
      {
        type: "p",
        text: "Our license number is GARYSPC881RE. On December 31, 2026, [our state record](https://secure.lni.wa.gov/verify/Detail.aspx?UBI=603247793&LIC=GARYSPC881RE&SAW=) showed an active registration and a workers' comp account marked current. Check again on the day you sign.",
      },
      { type: "h2", id: "put-the-sewer-permits-on-your", text: "Put the sewer permits on your schedule" },
      {
        type: "p",
        text: "These are Seattle's rules, plus the state law on digging. If your site is in another city, ask its permit office what applies.",
      },
      {
        type: "p",
        text: "**Construction permit first.** Seattle Public Utilities [cannot issue a side sewer permit](https://www.seattle.gov/utilities/construction-resources/sewer-and-drainage/side-sewer-permits) for new construction until the construction permit is issued. It then processes a complete application within 3 business days.",
      },
      {
        type: "p",
        text: "**Watch for the design review.** If your project disturbs 750 square feet of land or more, the city now [reviews the sewer design](https://buildingconnections.seattle.gov/2026/09/01/seattle-public-utilities-launches-updated-sanitary-and-side-sewer-review/) alongside the building permit. Send those comments to your sewer sub early.",
      },
      {
        type: "p",
        text: "**Street work is separate.** Digging or staging equipment in the public right-of-way also needs a [Seattle Department of Transportation permit](https://seattlegov.zendesk.com/hc/en-us/articles/360059441134-How-Do-I-Apply-for-a-Street-Use-Side-Sewer-Permit).",
      },
      {
        type: "p",
        text: "**Contact 811 before digging.** State law asks for [2 to 10 full business days](https://app.leg.wa.gov/RCW/default.aspx?cite=19.122.030) of notice. Digging has to wait until the utilities have marked their lines and responded. The marks expire 45 calendar days after the notice.",
      },
      {
        type: "p",
        text: "**Leave time for the test.** Seattle requires a pressure test on new sewer pipe longer than 10 feet. The line must be under test when the inspector arrives and hold for at least 10 minutes with no leaks.",
      },
      {
        type: "figure",
        src: "/blog/sewer-subcontractor-for-builders/side-sewer-permit-steps-seattle.webp",
        alt: "4 things to plan around on a Seattle build: construction permit, side sewer permit, 811 notice and pressure test, plus a separate permit for street work",
        caption: "What Seattle and state law ask for before you dig and once the pipe is in.",
      },
      { type: "h2", id: "send-us-the-plans-before-you", text: "Send us the plans before you set the sewer date" },
      {
        type: "p",
        text: "Gary's Pipelining and Drain Cleaning is based in Tukwila and works across Seattle, Tacoma, Bellevue, Renton and Federal Way. Tell us what you are building and when you need the pipe in the ground. You can [submit a partnership request](/contractor-partnership) online with your plans attached.",
      },
      {
        type: "p",
        text: "Or call (206) 535-8460 and ask about contractor work.",
      },
    ],
    faqs: [
      {
        q: "Who pulls the side sewer permit?",
        a: "When we replace a sewer line that needs a permit, we pull and manage it as part of the job. On a new build, settle it in writing first. Seattle says anyone can apply, including the owner, the builder or the side sewer contractor. If your job reaches the street, email SideSewerInfo@seattle.gov to confirm who can do that work.",
      },
      {
        q: "Is there a minimum project size?",
        a: "No. We work on everything from a repair in a single rental unit to commercial and municipal projects with several phases.",
      },
      {
        q: "Do you take jobs outside Seattle?",
        a: "Yes. We serve the greater Seattle area across King and Pierce counties. If your project is farther out, ask us and we will tell you if it is a fit.",
      },
      {
        q: "Can 1 account cover several offices?",
        a: "Yes. A single partnership account can cover several offices, properties or regional teams, all with the same contact.",
      },
    ],
    faqTitle: "Common questions from builders",
  },
  {
    slug: "rooter-service-vs-sewer-camera-inspection",
    title: "Rooter Service vs Sewer Camera Inspection: Which First?",
    metaTitle: "Rooter Service vs Sewer Camera Inspection: Which First?",
    metaDescription:
      "Rooter service vs sewer camera inspection: clear a backed-up line first, but if the same clog keeps coming back, look inside before you pay to clear it.",
    excerpt:
      "Backed up now, or clogged again? Clear a blocked line first, but when the same clog keeps coming back, look inside the pipe before you pay to clear it again.",
    category: "Homeowner guide",
    publishedAt: "2027-01-01",
    cover: {
      src: "/blog/rooter-service-vs-sewer-camera-inspection/rooter-service-vs-sewer-camera-inspection-cover.webp",
      alt: "Cover graphic for a Seattle guide to rooter service vs sewer camera inspection, showing a cable clearing a clog and a camera screen showing a cracked pipe",
    },
    shareImage: "/blog/rooter-service-vs-sewer-camera-inspection/rooter-service-vs-sewer-camera-inspection-share.jpg",
    takeaways: [
      "If the line is backed up right now, clear it first. A camera cannot see inside a pipe full of water.",
      "If it drains but the same clog keeps coming back, get a camera inspection before you pay to clear it again.",
      "Seattle Public Utilities says to get the cause and the location of a blockage in writing, signed and dated.",
    ],
    keywords: [
      "rooter service vs sewer camera inspection",
      "rooter service",
      "sewer camera inspection",
      "drain special",
      "main sewer clog",
      "side sewer",
      "hydro jetting",
    ],
    relatedServices: ["rooter-service", "sewer-inspection", "drain-cleaning", "hydro-jetting", "trenchless-sewer-repair"],
    relatedLocations: ["seattle-wa", "tukwila-wa", "renton-wa", "bellevue-wa", "tacoma-wa", "federal-way-wa"],
    body: [
      {
        type: "p",
        text: "The main sewer line was cleared a few months ago. Tonight the shower is filling up again, and there is a coupon on the fridge for a cheap drain special.",
      },
      {
        type: "p",
        text: "Do you book the same job again, or pay someone to look inside the pipe? With rooter service vs sewer camera inspection, the order matters. If the line is backed up right now, clear it first. If it drains but the clog keeps coming back, get the camera in before you pay to clear it again.",
      },
      { type: "h2", id: "what-each-one-does", text: "Rooter service vs sewer camera inspection: what each one does" },
      {
        type: "p",
        text: "One moves the clog. The other shows you the pipe.",
      },
      {
        type: "p",
        text: "**Rooter service.** A [rooter machine](/services/rooter-service) feeds a motorized cable with a rotating cutting head down the line to break up the blockage. We check that water moves freely before we finish. It gets the line draining again, but it does not show you the inside of the pipe.",
      },
      {
        type: "p",
        text: "**Sewer camera inspection.** A [camera](/services/sewer-inspection) travels the full length of the line, records it on video and locates each problem to the foot. You get the footage and a plain written report. It does not clear anything.",
      },
      { type: "h2", id: "backed-up-right-now", text: "Backed up right now? Clear the line first" },
      {
        type: "p",
        text: "It sounds backward to clear a pipe before anyone knows what is wrong with it. Seattle Public Utilities (SPU) gives the reason in its [sewer troubleshooting guide](https://www.seattle.gov/documents/Departments/SPU/Services/DrainageSewer/TroubleshootingYourSewerProblem.pdf): cameras cannot see under water. If the line is blocked and not draining, the camera cannot see inside the pipe.",
      },
      {
        type: "p",
        text: "Once the blockage is cleared, the same camera can show what condition the pipe is in and where the next problem might turn up.",
      },
      {
        type: "figure",
        src: "/blog/rooter-service-vs-sewer-camera-inspection/sewer-camera-blocked-vs-cleared-line.webp",
        alt: "A sewer camera in a blocked pipe full of water, where it cannot see, next to the same camera in a cleared pipe, where it shows buildup and a crack",
        caption: "Clear the line first and the camera has something to look at.",
      },
      {
        type: "p",
        text: "If sewage is coming up, stop using water and keep people away from it. SPU also says to [turn off the power](https://www.seattle.gov/utilities/your-services/sewer-and-drainage/side-sewers/backups). Only do that if you can reach the panel without stepping in water. Your side sewer is the pipe from your house to the public main. Before anyone clears a blocked one, SPU says to call Puget Sound Energy at 1 (888) 225-5773 so a gas line is not damaged.",
      },
      { type: "h2", id: "when-rooter-service-is-enough", text: "When rooter service is enough" },
      {
        type: "p",
        text: "[Cabling](/services/drain-cleaning), the job a rooter machine does, is fast and effective on a single clog in 1 place. It may be all you need when:",
      },
      {
        type: "p",
        text: "**It is the first time.** The line has not backed up before.",
      },
      {
        type: "p",
        text: "**You know what caused it.** SPU lists grease, tree roots and flushed items other than toilet paper as common reasons for a blockage. If someone flushed wipes, you have a likely answer.",
      },
      {
        type: "p",
        text: "**It stays clear.** Weeks later, everything still drains the way it should.",
      },
      { type: "h2", id: "when-a-clog-keeps-coming-back", text: "When a clog that keeps coming back needs a camera" },
      {
        type: "p",
        text: "A cable opens a path through the clog. It does not repair the pipe around it. Look inside first when:",
      },
      {
        type: "p",
        text: "**The same line has clogged again.** This is when we recommend a camera inspection, so you fix the cause and not just the symptom.",
      },
      {
        type: "p",
        text: "**Several drains are slow at once.** That can point to the main line. Our post on the [8 signs of a failing sewer line](/blog/signs-failing-sewer-line-seattle) covers the rest.",
      },
      {
        type: "p",
        text: "**You have been quoted for a bigger job.** Ask to see the footage before you agree to lining or a new pipe. On a repair, we start with the camera too.",
      },
      {
        type: "figure",
        src: "/blog/rooter-service-vs-sewer-camera-inspection/rooter-or-camera-which-first.webp",
        alt: "3 sewer clog situations and what comes first: rooter for a line that is backed up now, rooter may be enough for a first clog, camera for a clog that keeps coming back",
        caption: "What is happening right now decides which one you book.",
      },
      {
        type: "p",
        text: "Backed up now, and it has happened before? Do both. Clear the line first, then put the camera down it.",
      },
      {
        type: "p",
        text: "What the camera finds decides the fix:",
      },
      {
        type: "p",
        text: "**Grease or scale on the pipe wall.** A cable often leaves it behind, and the same clog can return in a few months. [Hydro jetting](/services/hydro-jetting) scours it off. See how [jetting compares with snaking](/blog/hydro-jetting-vs-snaking-seattle).",
      },
      {
        type: "p",
        text: "**Cracks or shifted joints.** Clearing the line does not close them. [Lining](/services/trenchless-sewer-repair) forms a new pipe inside the old one.",
      },
      {
        type: "p",
        text: "**A collapsed or badly sagging section.** This may need [pipe bursting](/services/pipe-bursting), which pulls a new pipe along the same path.",
      },
      {
        type: "p",
        text: "Our guide to [what a sewer camera inspection shows](/blog/sewer-camera-inspection-seattle) goes through each of these. If the cause is roots, read [why they come back](/blog/tree-roots-sewer-line-seattle).",
      },
      { type: "h2", id: "read-the-small-print-on-a-drain-special", text: "Read the small print on a cheap drain special" },
      {
        type: "p",
        text: "A drain special can be a fair price for 1 task. Ours is an example. On January 1, 2027, the drain cleaning offer on our [coupons page](/coupons) covered cable clearing only, from an accessible cleanout. A cleanout is the capped pipe that gives a crew a way into your line. An offer like that suits a single clog, but it is not a diagnosis.",
      },
      {
        type: "p",
        text: "SPU says to get [answers in writing](https://www.seattle.gov/documents/Departments/SPU/Services/DrainageSewer/TroubleshootingYourSewerProblem.pdf) at the time of service, signed and dated. These questions come from its guide:",
      },
      {
        type: "p",
        text: "**What caused the blockage?** Have them write down the probable cause.",
      },
      {
        type: "p",
        text: "**Where was it?** Ask for the distance in feet along the line, and a mark on the ground.",
      },
      {
        type: "p",
        text: "**Does your cable reach the public main?** In Seattle, your side sewer runs all the way there.",
      },
      {
        type: "p",
        text: "**Can I have a copy of the inspection video?** If a camera is part of the job, put the copy in the bid.",
      },
      {
        type: "p",
        text: "Keep the answers. If the clog comes back, the next crew knows where to look.",
      },
      {
        type: "figure",
        src: "/blog/rooter-service-vs-sewer-camera-inspection/drain-special-questions-to-ask.webp",
        alt: "4 questions to ask a rooter crew, next to 3 things to check before you book a drain special",
        caption: "Get these answers in writing, and check what the offer covers before you book.",
      },
      { type: "h2", id: "what-they-cost-in-seattle", text: "What rooter service and a camera cost in Seattle" },
      {
        type: "p",
        text: "[Angi's Seattle guide](https://www.angi.com/articles/how-much-does-drain-cleaning-cost/wa/seattle), updated in February 2026, puts a simple main sewer clog at $300 to $500 to clear. SPU's [sewer pipe guide](https://www.seattle.gov/documents/Departments/SPU/Services/DrainageSewer/SPU_Taking-Care-of-Your-Sewer-Pipe.pdf) says a video inspection generally costs $230 to $845, depending on the condition of the pipe. That guide has no date on it.",
      },
      {
        type: "p",
        text: "[Angi's camera guide](https://www.angi.com/articles/sewer-camera-inspection-cost/wa/seattle), updated in May 2026, goes higher. It lists $440 to $870 for an HD camera and an average of $1,781 in Seattle. Treat all of these as ballpark figures, not a quote.",
      },
      {
        type: "p",
        text: "At Angi's prices, clearing the same line twice costs $600 to $1,000, and you still have not seen the pipe.",
      },
      {
        type: "p",
        text: "Our estimates are free. Our [coupons](/coupons) change every month, and on January 1, 2027, they included 1 for drain cleaning and 1 for a camera inspection. Check them before you book. If the camera finds damage, see what moves [sewer line repair cost in Seattle](/blog/sewer-line-repair-cost-seattle).",
      },
      { type: "h2", id: "find-out-why-it-keeps-coming-back", text: "Find out why it keeps coming back" },
      {
        type: "p",
        text: "Gary's Pipelining and Drain Cleaning is based in Tukwila and works across Seattle, Tacoma, Bellevue, Renton and Federal Way. If your line is backed up, ask for [rooter service](/services/rooter-service). If it drains but keeps clogging, ask for a [sewer inspection](/services/sewer-inspection). It helps to tell us when the line was last cleared and what the crew found.",
      },
      {
        type: "p",
        text: "Call (206) 535-8460 for a free estimate, or any time of day or night if a line is backing up now.",
      },
    ],
    faqs: [
      {
        q: "Is rooter service the same as snaking a drain?",
        a: "It is the same idea on a bigger scale. A rooter machine is motorized, with more torque and a wider range of cutting heads than a handheld snake.",
      },
      {
        q: "Do I need to be home for a camera inspection?",
        a: "Not always. We need access to a cleanout or another way into the line, and we can send the video report to you.",
      },
      {
        q: "How often should I have my side sewer inspected?",
        a: "SPU recommends at least every 8 to 10 years, or at least every 2 to 3 years if large trees or shrubs grow near the pipe.",
      },
      {
        q: "Do I have to book the repair with whoever runs the camera?",
        a: "Not with us. We go through the footage and the realistic options, and there is no obligation to book. SPU suggests getting at least 3 written bids before you hire anyone.",
      },
    ],
    faqTitle: "Common questions about rooters and sewer cameras",
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function postsForService(slug: string) {
  return posts.filter((p) => p.relatedServices.includes(slug));
}

export function postsForLocation(slug: string) {
  return posts.filter((p) => p.relatedLocations.includes(slug));
}

export function postHeadings(post: Post) {
  return post.body.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));
}

export function readingMinutes(post: Post) {
  return Math.max(1, Math.round(postWordCount(post) / 220));
}

export function postWordCount(post: Post) {
  return post.body
    .map((b) => ("text" in b ? b.text : ""))
    .join(" ")
    .split(/\s+/).length;
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
