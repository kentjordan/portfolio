/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages from before the redesign that are now sections of the home page.
  redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/works", destination: "/#work", permanent: true },
      { source: "/portfolio", destination: "/#work", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/blogs", destination: "/", permanent: false },
      // The awards shared a page until each got its own.
      { source: "/certs/others", destination: "/#certificates", permanent: true },
    ];
  },
};

module.exports = nextConfig;
