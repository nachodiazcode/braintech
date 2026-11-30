const React = require("react")

const themeBoot = `(function () {
  var saved = "dark";
  try { saved = localStorage.getItem("bt_theme") || "dark"; } catch (e) {}
  var root = document.documentElement;
  if (saved === "light") { root.classList.add("theme-light"); root.classList.remove("dark"); }
  else { root.classList.add("dark"); root.classList.remove("theme-light"); }
})();`

exports.onRenderBody = ({ setHeadComponents, setHtmlAttributes, setBodyAttributes }) => {
  setHtmlAttributes({ lang: "es-CL", className: "dark" })
  setBodyAttributes({ className: "bt-spatial" })
  setHeadComponents([
    <link key="preconnect-fonts" rel="preconnect" href="https://fonts.googleapis.com" />,
    <link key="preconnect-gstatic" rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />,
    <link
      key="fonts"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
    />,
    <link key="icon" rel="icon" type="image/svg+xml" href="/favicon.svg" />,
    <meta key="theme-color" name="theme-color" content="#07070b" />,
    <script key="theme-boot" dangerouslySetInnerHTML={{ __html: themeBoot }} />,
  ])
}
