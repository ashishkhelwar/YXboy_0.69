/*
  All site content lives here. To add a post, copy one object and edit it.
  - type:     "news" or "blog"
  - slug:     unique, used in the URL (article.html?p=slug)
  - date:     YYYY-MM-DD
  - category: any short word; categories are built from what you use here
  - body:     array of blocks: plain strings are paragraphs,
              {h: "..."} is a sub-heading, {quote: "...", by: "..."} is a pull quote,
              {list: ["...", "..."]} is a bullet list
*/
window.POSTS = [
  {
    type: "news",
    slug: "lakdi-ka-pul-one-way-loop",
    title: "A retired banker's hand-drawn map could reshape traffic around Lakdi-ka-pul",
    dek: "Hyderabad Traffic Police are studying a one-way loop around Lakdi-ka-pul and Saifabad, first suggested by a 73-year-old citizen in an email.",
    category: "City",
    author: "City Desk",
    date: "2026-11-09",
    featured: true,
    body: [
      "A 73-year-old retired bank employee's hand-drawn map has given Hyderabad Traffic Police an idea they are now seriously examining: a one-way traffic loop around Lakdi-ka-pul and Saifabad.",
      "What began as an email suggestion nearly a year ago has progressed to a traffic simulation study and inspections by senior police officers. The department is also exploring similar arrangements at other congestion-prone locations across Hyderabad.",
      { h: "What the sketch proposes" },
      "The map turns the roads around the Secretariat, Telephone Bhavan, the AG Office, RBI, Ravindra Bharathi and the Assembly into one-way streets that together form a circuit.",
      { list: [
        "Traffic from Lakdi-ka-pul heading for Saifabad turns up Telephone Bhavan Road, which becomes one-way.",
        "Saifabad Road runs one-way east past the AG Office and RBI.",
        "Vehicles come down beside Ravindra Bharathi and travel west along the Assembly road.",
        "Red cones near the Control Room separate traffic heading for Basheerbagh."
      ] },
      { quote: "Every road carries traffic one way, so vehicles join and leave streams instead of cutting across oncoming lanes.", by: "The idea behind the loop" },
      { h: "What happens next" },
      "The proposal is at the study stage. A simulation and site inspections will decide whether it is adopted, changed or dropped."
    ]
  },
  {
    type: "blog",
    slug: "why-one-way-loops-work",
    title: "Why one-way loops ease junctions, and when they don't",
    dek: "Removing right turns across oncoming traffic frees junctions. The price is longer trips and more load on a few roads.",
    category: "Explainer",
    author: "City Desk",
    date: "2026-11-10",
    body: [
      "At a two-way junction, a vehicle turning right has to wait for a gap in oncoming traffic. Everyone behind it waits too. That single movement is often what turns a busy junction into a jam.",
      "A one-way loop removes that movement. Vehicles only merge into a stream or peel off it, which is quicker and safer.",
      { h: "The trade-offs" },
      { list: [
        "Some trips get longer, because drivers must go round the loop.",
        "Roads that become the only way in carry much more traffic.",
        "One stopped vehicle can hold up the whole circle, since there is no way round it.",
        "Pedestrians face faster traffic with fewer natural gaps."
      ] },
      "A loop works best when every road in it has the width for the extra load, and when crossings for people on foot are planned from the start."
    ]
  },
  {
    type: "blog",
    slug: "can-every-vehicle-reach-every-place",
    title: "Can every vehicle reach every place? Checking a one-way plan",
    dek: "Before a one-way scheme goes live, check that every start point still connects to every destination. It is easy to miss.",
    category: "Analysis",
    author: "City Desk",
    date: "2026-11-10",
    body: [
      "One-way schemes can quietly cut off places. If every road that leads to a building flows the wrong way, a driver at the gate simply has no legal route out, or in.",
      { h: "A simple check" },
      "List the places vehicles start from and the places they want to reach. For each pair, follow the arrows on the map and see whether a legal route exists. A grid of ticks and crosses shows the gaps at a glance.",
      "When we ran this check on our reading of the Lakdi-ka-pul sketch, the result depended heavily on how one mark was read: between 50 and 93 of 101 trips had a legal route.",
      { quote: "A loop that is open at one end is not a loop.", by: "Lesson from the check" },
      "The usual fixes are small: keep one short stretch two-way, or reverse a single block so the circuit closes."
    ]
  },
  {
    type: "blog",
    slug: "bottlenecks-to-watch",
    title: "Five bottlenecks to watch in the Lakdi-ka-pul loop",
    dek: "Even a good one-way plan concentrates traffic. These are the points a simulation should test first.",
    category: "Analysis",
    author: "City Desk",
    date: "2026-11-10",
    body: [
      "Taking crossings away does not take traffic away. It moves it onto fewer roads and junctions.",
      { list: [
        "Telephone Bhavan Road, which becomes the main way in from Lakdi-ka-pul.",
        "The LIC junction, where three streams meet.",
        "The cones near Ravindra Bharathi, where traffic splits and joins in a short distance.",
        "The SB/CID road turn, which becomes the main way out.",
        "The loop as a whole, which can stall if one vehicle stops."
      ] },
      "These are judgments from the sketch's layout, not from traffic counts. Real volumes and road widths will show which of them matter."
    ]
  },
  {
    type: "blog",
    slug: "reading-a-hand-drawn-map",
    title: "What we got wrong reading a hand-drawn traffic map",
    dek: "A single cross on a sketch changed our whole analysis. Notes on reading citizen proposals carefully.",
    category: "Notes",
    author: "City Desk",
    date: "2026-11-11",
    body: [
      "Hand-drawn maps are a gift: they show an idea quickly. They also leave room for different readings.",
      "We first read a red cross on the Lakdi-ka-pul sketch as \"no traffic towards Lakdi-ka-pul\". A thick line next to it, which looks like a median, suggests a two-way road instead. Under that reading most of the gaps we reported disappear.",
      { h: "What we do now" },
      { list: [
        "List every mark we are unsure about before drawing conclusions.",
        "Show results for each reading, side by side.",
        "Ask the author when a mark changes the outcome."
      ] }
    ]
  }
];
