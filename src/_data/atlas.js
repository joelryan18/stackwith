import projects from "./projects.js";

// Keep homepage copy and artwork separate from the shared project index.
const previews = {
  stackime: {
    description: "Pick a series, mark the episode you’re on and see what other people have saved to the shared shelf.",
  },
  arena: {
    description: "Practise against bots, then invite friends to play a round of battle royale or team deathmatch.",
  },
  axon: {
    description: "Step through a simulated automation task and see how AXON explains each decision.",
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
      story: "#story-anime",
      storyLabel: "About the shared shelf",
    },
    lab: {
      action: "Interactive 3D",
      invitation: "What does a crystal sound like?",
      features: ["Descend the shaft", "Play the crystals", "Charge the core"],
      note: "Turn on sound and sweep across the crystals to hear them ring.",
      story: "/blog/instanced-mesh-threejs-crystals.html",
      storyLabel: "How the world is built",
    },
    arena: {
      action: "Multiplayer game",
      invitation: "Bring a friend into the same match.",
      features: ["Play solo against bots", "Share a room code", "Play with friends"],
      note: "Battle royale and team deathmatch, right in the browser.",
      story: "/blog/browser-multiplayer-supabase-realtime.html",
      storyLabel: "Inside the browser game",
    },
    axon: {
      action: "Interface design",
      invitation: "What should an automated task show you?",
      features: ["Follow a sample trace", "Inspect the safeguards", "Read the design decisions"],
      note: "An interactive concept with simulated data.",
      story: "/blog/building-honest-product-interface-study.html",
      storyLabel: "The decisions behind AXON",
    },
  },
};
