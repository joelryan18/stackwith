export default {
  // Primary nav — rendered by partials/nav.njk and partials/nav-wf.njk.
  //
  // `index` is not decorative: styles.css:206 renders it via
  // `.nav__links a::before { content: "[" attr(data-index) "] " }` as a hover
  // affordance on the dark surfaces. Drop it and hover renders a bare "[] ".
  // `data-cursor` is read by about3d.js and lab3d.js to label the custom cursor.
  primary: [
    { href: "/blog/", label: "Notes", key: "blog", index: "01" },
    { href: "/#catalog", label: "Projects", key: "projects", index: "02" },
    { href: "/about.html", label: "About", key: "about", index: "03" },
  ],

  // Right-hand call to action. Swaps to Notes when you are already on Contact.
  contact: { href: "/contact.html", label: "Contact", key: "contact", index: "04" },

  // Footer columns — the full site index.
  footer: [
    {
      heading: "Projects",
      links: [
        { href: "/#catalog", label: "All projects" },
        { href: "/axon.html", label: "AXON" },
        { href: "/anime.html", label: "Stackime" },
        { href: "/lab.html", label: "The Lab" },
        { href: "/game.html", label: "Signal Strike" },
      ],
    },
    {
      heading: "Writing",
      links: [
        { href: "/blog/", label: "Field notes" },
        { href: "/blog/feed.xml", label: "RSS feed" },
      ],
    },
    {
      heading: "Workshop",
      links: [
        { href: "/about.html", label: "About Joel" },
        { href: "/contact.html", label: "Contact" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { href: "/privacy.html", label: "Privacy" },
        { href: "/terms.html", label: "Terms" },
      ],
    },
  ],
};
