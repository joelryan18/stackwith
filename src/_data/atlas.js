import projects from "./projects.js";

// Keep homepage copy and artwork separate from the shared project index.
const previews = {
  stackime: {
    description: "Pick a series, mark the episode you’re on and see what other people have saved to the shared shelf.",
  },
  lab: {
    image: "/assets/images/lab-polar-1600.webp",
    alt: "Blue ice blocks under the aurora, with a warm glow at the vault entrance",
    description: "Drag a block from the ice vault and follow the light into the chamber. The marks you leave in the snow and frost shape a crystal you can play.",
  },
  arena: {
    description: "Try out a loadout against bots, then invite friends to play a round of battle royale or team deathmatch.",
  },
  axon: {
    description: "Follow a failed payment through a simulated review. See which step stopped the retry and why a person needs to approve it.",
  },
};

export default {
  worlds: projects.map(project => ({ ...project, ...previews[project.key] })),
  projects: {
    stackime: {
      action: "Anime tracker",
      invitation: "What are other people watching?",
      features: ["Discover a series", "Keep a watchlist", "Explore the shared shelf"],
      note: "Browse first. Sign in when you want to keep a list.",
      story: "/projects.html#project-stackime",
      storyLabel: "Behind the shared shelf",
    },
    lab: {
      action: "Interactive 3D",
      invitation: "Leave a mark in the snow.",
      features: ["Lift the ice", "Play the six crystal arms", "Save your ice print"],
      note: "Turn on sound to hear each arm of your crystal.",
      story: "/projects.html#project-lab",
      storyLabel: "How the world is built",
    },
    arena: {
      action: "Multiplayer game",
      invitation: "Bring a friend into the same match.",
      features: ["Play solo against bots", "Choose your loadout", "Link up with a squad"],
      note: "Battle royale and team deathmatch, right in the browser.",
      story: "/projects.html#project-arena",
      storyLabel: "Inside the browser game",
    },
    axon: {
      action: "Interface design",
      invitation: "Trace the decision behind a blocked payment.",
      features: ["Follow a sample trace", "Inspect the approval gate", "Read the design decisions"],
      note: "A simulated review. No real payments are made.",
      story: "/projects.html#project-axon",
      storyLabel: "The decisions behind AXON",
    },
  },
};
