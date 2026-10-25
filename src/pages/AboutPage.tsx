import { Link } from "react-router-dom";
import { PageHead, type RuntimeScript } from "@/components/PageHead";

const runtimeScripts: RuntimeScript[] = [
  { src: "/js/webfont.032b6.js" },
  {
    code: 'WebFont.load({  google: {    families: ["Chivo Mono:300,400,500,600,700","Inter Tight:300,400,500,600,700","Sora:300,400,500,600,700","Space Mono:300,400,500,600,700"]  }});',
  },
  {
    code: '!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);',
  },
  {
    code: '\nwindow.__WF_REVIEW_BRIDGE = {\n  siteId: "69e614e71c223e791e57b46e",\n  version: "0.3.0",\n  marker: "__wf_review_snippet_v1",\n  bridgeToken: "wfbt_dd710fbf61544a90b5193034cad2cb69",\n  reviewSurface: "published-review",\n  reviewScriptUrl: "https://validation-worker.createsomething.workers.dev/app-validator/snippet/review.js"\n};\n',
  },
  { src: "/js/review.bef27.js" },
  {
    code: 'window.__SITE_CURRENCY_SETTINGS = {"currencyCode":"USD","symbol":"$","decimal":".","fractionDigits":2,"group":",","template":"{{wf {\\"path\\":\\"symbol\\",\\"type\\":\\"PlainText\\"} }} {{wf {\\"path\\":\\"amount\\",\\"type\\":\\"CommercePrice\\"} }} {{wf {\\"path\\":\\"currencyCode\\",\\"type\\":\\"PlainText\\"} }}","hideDecimalForWholeNumbers":false};',
  },
  {
    code: 'new MutationObserver(function(){document.querySelectorAll(".w-site-badge").forEach(function(e){e.remove()})}).observe(document.documentElement,{childList:true,subtree:true});',
  },
  { src: "/js/jquery-3.5.1.min.dc5e7f18c8.8c251.js" },
  { src: "/js/site.0e79f083.10c6b4932bc02d7b.040cc.js" },
  { src: "/js/gsap.min.82f27.js" },
  { src: "/js/ScrollTrigger.min.82f27.js" },
  { src: "/js/SplitText.min.82f27.js" },
  { src: "/js/EasePack.min.82f27.js" },
  { src: "/js/lenis.min.b3a60.js" },
  {
    code: '\nwindow.Astrox ||= [];\nwindow.Astrox.push(() => {\n\n  // only desktop\n  if (!window.matchMedia("(min-width: 768px)").matches) return;\n\n  // wait for full load (IMPORTANT)\n  window.addEventListener("load", () => {\n\n    const lenis = new Lenis({\n      duration: 0.9,\n      easing: (t) => 1 - Math.pow(1 - t, 3),\n      smoothWheel: true,\n      smoothTouch: false\n    });\n\n    function raf(time) {\n      lenis.raf(time);\n      requestAnimationFrame(raf);\n    }\n    requestAnimationFrame(raf);\n\n    // sync GSAP\n    lenis.on("scroll", ScrollTrigger.update);\n\n    // refresh after everything loaded\n    ScrollTrigger.refresh();\n\n  });\n\n});\n',
  },
  { src: "/js/gsap.min.022a0.js" },
  { src: "/js/ScrollTrigger.min.022a0.js" },
  {
    code: '\ngsap.registerPlugin(ScrollTrigger);\n\ndocument.querySelectorAll(".counter").forEach(counter => {\n  let targetValue = +counter.getAttribute("data-target");\n\n  gsap.fromTo(counter,\n    { innerText: 0 },\n    {\n      innerText: targetValue,\n      duration: 2,\n      ease: "power1.out",\n      snap: { innerText: 1 },\n      scrollTrigger: {\n        trigger: counter,\n        start: "top 80%",\n        once: true\n      },\n      onUpdate: function () {\n        counter.innerText = Math.floor(counter.innerText);\n      }\n    }\n  );\n});\n',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        title={"About - Astrox Ecommerce website template"}
        bodyClass={""}
        meta={[
          { charSet: "utf-8" },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "description",
          },
          {
            content: "About - Astrox Ecommerce website template",
            property: "og:title",
          },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            property: "og:description",
          },
          {
            content: "images/69f783ee96e4da613b602169_Meta_20Banner.dddf1.webp",
            property: "og:image",
          },
          {
            content: "About - Astrox Ecommerce website template",
            name: "twitter:title",
          },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "twitter:description",
          },
          {
            content: "images/69f783ee96e4da613b602169_Meta_20Banner.dddf1.webp",
            name: "twitter:image",
          },
          { property: "og:type", content: "website" },
          { content: "summary_large_image", name: "twitter:card" },
          { content: "width=device-width, initial-scale=1", name: "viewport" },
          { content: "Astrox", name: "generator" },
        ]}
        links={[
          {
            href: "https://cdn.prod.website-files.com",
            rel: "preconnect",
            crossOrigin: "anonymous",
          },
          { href: "https://fonts.googleapis.com", rel: "preconnect" },
          {
            href: "https://fonts.gstatic.com",
            rel: "preconnect",
            crossOrigin: "anonymous",
          },
          {
            href: "/images/69f63f372867b0daacfd327d_Fav_20Icon_20_1_.dddf1.png",
            rel: "icon",
            type: "image/png",
            sizes: "32x32",
            media: "(prefers-color-scheme: light)",
          },
          {
            href: "/images/69f63f372867b0daacfd327d_Fav_20Icon_20_1_.dddf1.png",
            rel: "icon",
            type: "image/png",
            sizes: "32x32",
            media: "(prefers-color-scheme: dark)",
          },
          {
            href: "/images/69f63f37c556bc5300396b1d_Fav_20Icon_20_1_.dddf1.png",
            rel: "icon",
            type: "image/png",
            sizes: "48x48",
          },
          {
            href: "/images/69f63fa745e4d85f8f588f54_Webclip_20_2_.dddf1.png",
            rel: "apple-touch-icon",
            sizes: "180x180",
          },
          {
            href: "/images/69f63fa7649c1a4c14829057_Webclip_20_2_.dddf1.png",
            rel: "icon",
            type: "image/png",
            sizes: "192x192",
          },
          {
            href: "/images/69f63fa76a62b8cc1596e33b_Webclip_20_2_.dddf1.png",
            rel: "icon",
            type: "image/png",
            sizes: "512x512",
          },
        ]}
        stylesheets={[
          "/css/astrox-studio.site.shared.fe40e6b0f.min.f939b.css",
          "/css/astrox-studio.site.69e614e71c223e791e57b458.3ab699d89.opt.min.f939b.css",
        ]}
        headStyles={[
          'html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-divider), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-divider), [data-scroll="fade"], [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"]:is(.nav-menu-text._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"] :is(.nav-menu-text._02), :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.top, :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.botom, [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"]:is(.footer-menu-text._02), [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"] :is(.footer-menu-text._02), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"]:is(.title-xxl), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"] :is(.title-xxl), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"]:is([ large-title-02 ]), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"] :is([ large-title-02 ]), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-box), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-box), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-line), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-line), [ faq-item ] [ faq-panel ], [ faq-item ] [ faq-arrow-02 ], [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"]:is(.team-info), [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"] :is(.team-info), [ plan-02 ], [ plan-04 ], [ plan-06 ]) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"]:is(.expertise-item-img), [data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"] :is(.expertise-item-img), .team-content-wrap .team-title, .team-content-wrap .team-card-grid) {visibility: hidden !important;}}}',
          ".w-site-badge{display:none!important}",
        ]}
        jsonLd={[
          '{\n  "@context": "https://schema.org",\n  "@type": "AboutPage",\n  "name": "About Astrox",\n  "url": "/about",\n  "inLanguage": "en",\n  "description": "Astrox is a design and automation lab dedicated to removing friction through advanced AI and kinetic workflows, serving clients globally since 2020.",\n  "about": {\n    "@type": "Organization",\n    "@id": "#organization",\n    "name": "Astrox",\n    "alternateName": "Astrox Studio",\n    "description": "A design and automation lab dedicated to removing friction by integrating advanced AI and kinetic workflows, providing bespoke creative solutions for digital transformation.",\n    "address": {\n      "@type": "PostalAddress",\n      "addressLocality": "Berlin",\n      "addressCountry": "DE"\n    },\n    "contactPoint": {\n      "@type": "ContactPoint",\n      "email": "hello@astroxstudio.com",\n      "telephone": "+1-202-555-0143",\n      "contactType": "customer service"\n    },\n    "logo": {\n      "@type": "ImageObject",\n      "url": "https://cdn.prod.website-files.com/69e614e71c223e791e57b46e/69e626d67da1eb9710edfd71_Nav%20Logo.svg"\n    },\n    "image": {\n      "@type": "ImageObject",\n      "url": "https://cdn.prod.website-files.com/69e614e71c223e791e57b46e/69ef497ed5c59222e72a8650_aboudimg.webp"\n    },\n    "slogan": "Navigating the digital transformation through bespoke creative solutions, providing a personal touch.",\n    "numberOfEmployees": {\n      "@type": "QuantitativeValue",\n      "value": 10,\n      "minValue": 10\n    },\n    "aggregateRating": {\n      "@type": "AggregateRating",\n      "ratingValue": "99",\n      "bestRating": "100",\n      "ratingCount": "600"\n    },\n    "award": [\n      "Design Excellence Award (6x 2024)",\n      "Innovation Leader Award (11x 2026)",\n      "Creative Impact Award (4x 2025)",\n      "Branding Mastery Award (3x 2025)",\n      "User Experience Award (15x 2024)",\n      "Visual Craft Award (8x 2023)",\n      "International Web Awards (10x 2024)"\n    ],\n    "member": [\n      {\n        "@type": "Person",\n        "name": "Alex Buckmaster",\n        "jobTitle": "CEO and founder"\n      },\n      {\n        "@type": "Person",\n        "name": "Judith Rodriguez",\n        "jobTitle": "product manager"\n      },\n      {\n        "@type": "Person",\n        "name": "Dennis Callis",\n        "jobTitle": "Brand Manager"\n      },\n      {\n        "@type": "Person",\n        "name": "Ricky Smith",\n        "jobTitle": "SEO Expert"\n      },\n      {\n        "@type": "Person",\n        "name": "Daniel Hamilton",\n        "jobTitle": "ui/ux designer"\n      },\n      {\n        "@type": "Person",\n        "name": "Stephanie Nicol",\n        "jobTitle": "developer"\n      },\n      {\n        "@type": "Person",\n        "name": "Mary Freund",\n        "jobTitle": "marketing head"\n      }\n    ]\n  }\n}',
        ]}
        scripts={runtimeScripts}
      />
      <div className="page-wrapper">
        <div
          data-animation="default"
          className="navbar w-nav"
          data-wf--navbar--variant="black"
          data-easing2="ease"
          data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"
          data-easing="ease"
          data-wf-variant-state="base"
          data-collapse="medium"
          role="banner"
          data-duration="400"
        >
          <div className="nav-container">
            <div className="nav-split">
              <Link to={"/"} className="nav-logo-link w-nav-brand">
                <img
                  loading="lazy"
                  src="/images/69e626d67da1eb9710edfd71_Nav_20Logo.dddf1.svg"
                  alt="Nav Logo "
                  className="nav-logo"
                />
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/about"}
                data-wf--nav-menu-item--variant="black"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="base"
                aria-current="page"
                className="nav-menu-item w-inline-block w--current"
              >
                <div className="nav-menu-text _01">about</div>
                <div className="nav-menu-text _02">about</div>
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/services"}
                data-wf--nav-menu-item--variant="black"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="base"
                className="nav-menu-item w-inline-block"
              >
                <div className="nav-menu-text _01">Services</div>
                <div className="nav-menu-text _02">Services</div>
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/projects"}
                data-wf--nav-menu-item--variant="black"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="base"
                className="nav-menu-item w-inline-block"
              >
                <div className="nav-menu-text _01">Projects (6)</div>
                <div className="nav-menu-text _02">Projects (6)</div>
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/contact"}
                data-wf--nav-menu-item--variant="black"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="base"
                className="nav-menu-item w-inline-block"
              >
                <div className="nav-menu-text _01">Contact</div>
                <div className="nav-menu-text _02">Contact</div>
              </Link>
            </div>
            <div className="nav-split responsive-on">
              <nav role="navigation" className="w-nav-menu"></nav>
            </div>
            <div className="nav-split flex">
              <div className="menu-button-wrap">
                <div className="menu-button w-nav-button">
                  <div
                    className="humbarger"
                    data-w-id="82dd6641-7762-e955-4887-20a54d17d875"
                    data-animation-type="lottie"
                    data-src="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e/69f8b37d0e2fc34d0c8cda11_Hamburger%20Menu.json"
                    data-loop="0"
                    data-direction="1"
                    data-autoplay="1"
                    data-is-ix2-target="0"
                    data-renderer="svg"
                    data-default-duration="0"
                    data-duration="4.083333333333333"
                    data-loading="lazy"
                  ></div>
                </div>
              </div>
              <div className="nav-humbarger">
                <div className="nav-humbarger-line _01"></div>
                <div className="nav-humbarger-line _02"></div>
              </div>
            </div>
          </div>
          <div className="nav-menu-wrap">
            <div className="nav-menu-box">
              <div className="nav-menu-split">
                <div className="nav-menu-head">
                  <a href="#" className="nav-menu-logo-link w-inline-block">
                    <img
                      src="/images/69f9f765c4a6a93364a61858_Astrox_C2_AE_20_2_.dddf1.svg"
                      loading="lazy"
                      alt="Nav Menu Logo "
                      className="nav-menu-logo"
                    />
                  </a>
                  <div className="nav-menu-humbergar">
                    <div className="nav-menu-humbergar-line"></div>
                  </div>
                </div>
                <div className="nav-menu-inner">
                  <Link
                    to={"/"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    className="menu-item w-inline-block"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">01</div>
                      <div className="menu-item-text _02">01</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">Home V1</div>
                      <div className="menu-item-text _02">Home V1</div>
                    </div>
                  </Link>
                  <Link
                    to={"/home-v2"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    className="menu-item w-inline-block"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">02</div>
                      <div className="menu-item-text _02">02</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">Home V2</div>
                      <div className="menu-item-text _02">Home V2</div>
                    </div>
                  </Link>
                  <Link
                    to={"/about"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    aria-current="page"
                    className="menu-item w-inline-block w--current"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">03</div>
                      <div className="menu-item-text _02">03</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">About</div>
                      <div className="menu-item-text _02">About</div>
                    </div>
                  </Link>
                  <Link
                    to={"/projects"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    className="menu-item w-inline-block"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">04</div>
                      <div className="menu-item-text _02">04</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">Project</div>
                      <div className="menu-item-text _02">Project</div>
                    </div>
                  </Link>
                  <Link
                    to={"/services"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    className="menu-item w-inline-block"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">05</div>
                      <div className="menu-item-text _02">05</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">Services</div>
                      <div className="menu-item-text _02">Services</div>
                    </div>
                  </Link>
                  <Link
                    to={"/pricing"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    className="menu-item w-inline-block"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">06</div>
                      <div className="menu-item-text _02">06</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">Pricing</div>
                      <div className="menu-item-text _02">Pricing</div>
                    </div>
                  </Link>
                  <Link
                    to={"/blog"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    className="menu-item w-inline-block"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">07</div>
                      <div className="menu-item-text _02">07</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">Blog</div>
                      <div className="menu-item-text _02">Blog</div>
                    </div>
                  </Link>
                  <Link
                    to={"/contact"}
                    data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"
                    data-wf-variant-state="base"
                    className="menu-item w-inline-block"
                  >
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">08</div>
                      <div className="menu-item-text _02">08</div>
                    </div>
                    <div className="menu-item-line"></div>
                    <div className="menu-item-inner">
                      <div className="menu-item-text _01">Contact</div>
                      <div className="menu-item-text _02">Contact</div>
                    </div>
                  </Link>
                </div>
              </div>
              <div className="nav-menu-split">
                <div className="nav-info-wrap">
                  <a
                    href="mailto:hello@astroxstudio.com?subject=contac%20us"
                    className="nav-info-link margin-bottom-10"
                  >
                    hello@astroxstudio.com
                  </a>
                  <a href="tel:+1202-555-0143" className="nav-info-link-v2">
                    +1 202-555-0143
                  </a>
                  <div className="nav-info-inner">
                    <div className="label is-white-70">
                      Address:&nbsp;4447 Broadway 2nd Fl, Suite 911 New York, NY
                      10013
                    </div>
                  </div>
                </div>
                <div className="nav-social-wrap">
                  <a
                    data-wf--footer-social-item--variant="base"
                    href="https://x.com/"
                    target="_blank"
                    className="footer-social-link w-inline-block"
                  >
                    <img
                      loading="lazy"
                      src="/images/69e9ba219c0a7f14b4578b96_twitter-x.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v2"
                    />
                    <img
                      loading="lazy"
                      src="/images/69e9ba219c0a7f14b4578b96_twitter-x.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v1"
                    />
                    <div className="footer-social-bg">
                      <div className="footer-social-bg-circle top"></div>
                      <div className="footer-social-bg-circle botom"></div>
                    </div>
                  </a>
                  <a
                    data-wf--footer-social-item--variant="base"
                    href="https://www.instagram.com/"
                    target="_blank"
                    className="footer-social-link w-inline-block"
                  >
                    <img
                      loading="lazy"
                      src="/images/69e9bcc8182c2ccbc70dfaa1_instagram.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v2"
                    />
                    <img
                      loading="lazy"
                      src="/images/69e9bcc8182c2ccbc70dfaa1_instagram.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v1"
                    />
                    <div className="footer-social-bg">
                      <div className="footer-social-bg-circle top"></div>
                      <div className="footer-social-bg-circle botom"></div>
                    </div>
                  </a>
                  <a
                    data-wf--footer-social-item--variant="base"
                    href="https://dribbble.com/"
                    target="_blank"
                    className="footer-social-link w-inline-block"
                  >
                    <img
                      loading="lazy"
                      src="/images/69e9bcc8619ef9debe5a4bdb_dribbble.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v2"
                    />
                    <img
                      loading="lazy"
                      src="/images/69e9bcc8619ef9debe5a4bdb_dribbble.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v1"
                    />
                    <div className="footer-social-bg">
                      <div className="footer-social-bg-circle top"></div>
                      <div className="footer-social-bg-circle botom"></div>
                    </div>
                  </a>
                  <a
                    data-wf--footer-social-item--variant="base"
                    href="https://github.com/"
                    target="_blank"
                    className="footer-social-link w-inline-block"
                  >
                    <img
                      loading="lazy"
                      src="/images/69e9bce6d29d54b089a4b9a3_github.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v2"
                    />
                    <img
                      loading="lazy"
                      src="/images/69e9bce6d29d54b089a4b9a3_github.dddf1.svg"
                      alt="Footer Social Icon "
                      className="footer-social-icon v1"
                    />
                    <div className="footer-social-bg">
                      <div className="footer-social-bg-circle top"></div>
                      <div className="footer-social-bg-circle botom"></div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="about-statas">
          <section className="section about">
            <div className="w-layout-blockcontainer container w-container">
              <div
                data-scroll="fade"
                data-wf--banner-head--variant="is-contact"
                className="banner w-variant-8e9fef2d-42d2-13a5-7a78-a928ce1bff4a"
              >
                <div className="banner-ticker">
                  <div className="banner-ticker-item">
                    <div className="banner-ticker-text">modern</div>
                    <div className="banner-ticker-text">creative</div>
                    <div className="banner-ticker-text">aesthetic</div>
                    <div className="banner-ticker-text">premium</div>
                  </div>
                  <div className="banner-ticker-item">
                    <div className="banner-ticker-text">modern</div>
                    <div className="banner-ticker-text">creative</div>
                    <div className="banner-ticker-text">aesthetic</div>
                    <div className="banner-ticker-text">premium</div>
                  </div>
                  <div className="banner-ticker-item">
                    <div className="banner-ticker-text">modern</div>
                    <div className="banner-ticker-text">creative</div>
                    <div className="banner-ticker-text">aesthetic</div>
                    <div className="banner-ticker-text">premium</div>
                  </div>
                </div>
                <h1 banner-title="" className="display-two">
                  about the Astrox&reg;
                </h1>
              </div>
              <div
                data-scroll="fade"
                data-wf--banner-info--variant="varsion-01"
                className="banner-info"
              >
                <div className="label _01">22:01:16 UTC</div>
                <div className="label responsive">
                  [ &copy;2026 Modern Studio ]
                </div>
                <div className="label">Berlin, Germany</div>
              </div>
              <div data-scroll="fade" className="about-wrap">
                <img
                  className="parallax-img"
                  src="/images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg.dddf1.webp"
                  data-wf-component-id="eee89f7f-cdab-7838-c0f6-f0ad2857208c"
                  alt="Parallax Img"
                  parallax-img=""
                  data-wf-variant-state="base"
                  sizes="100vw"
                  loading="lazy"
                  srcSet="/images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg-p-500.dddf1.webp 500w, /images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg-p-800.dddf1.webp 800w, /images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg-p-1080.dddf1.webp 1080w, /images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg-p-1600.dddf1.webp 1600w, /images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg-p-2000.dddf1.webp 2000w, /images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg-p-2600.dddf1.webp 2600w, /images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg-p-3200.dddf1.webp 3200w, /images/69ef497ed5c59222e72a8650_e23cd19855cb4d7b1536d4931de36b0e_aboudimg.dddf1.webp 5600w"
                />
                <div className="about-content-wrap">
                  <div
                    data-scroll="fade"
                    id="w-node-_3cdc0a1d-c27a-4ea7-09ab-148cda5c5b12-1e57b458"
                    className="about-content"
                  >
                    <img
                      src="/images/69ef4a2f4ff6455c2211f6d9_About_20Icon.dddf1.svg"
                      loading="lazy"
                      alt="About Img"
                      className="about-icon"
                    />
                    <p className="text-regular text-white">
                      Navigating the digital transformation through bespoke
                      creative solutions, providing a personal touch.
                    </p>
                    <div className="about-button">
                      <Link
                        to={"/pricing"}
                        data-wf--button--variant="primary-v2"
                        data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                        data-wf-variant-state="7fc94f2a-2c27-8a62-5c18-a487d446c805"
                        className="button w-variant-7fc94f2a-2c27-8a62-5c18-a487d446c805 w-inline-block"
                      >
                        <div className="button-inner">
                          <div className="button-text _01">Start a Project</div>
                          <div className="button-text _02">Start a Project</div>
                        </div>
                        <div className="button-inner arrow">
                          <img
                            loading="lazy"
                            src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                            alt="Button Arrow"
                            className="button-arrow _01"
                          />
                          <img
                            loading="lazy"
                            src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                            alt="Button Arrow"
                            className="button-arrow _02"
                          />
                        </div>
                        <div className="button-overlay">
                          <div className="button-bg _01"></div>
                          <div className="button-bg _02"></div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="about-line-wrap">
                  <div
                    data-wf--bg-line--variant="white-20"
                    className="bg-line-wrap w-variant-8e510edd-927f-21c4-816c-0a794f2aa039"
                  >
                    <div className="bg-line w-variant-8e510edd-927f-21c4-816c-0a794f2aa039 _01"></div>
                    <div className="bg-line w-variant-8e510edd-927f-21c4-816c-0a794f2aa039"></div>
                    <div className="bg-line w-variant-8e510edd-927f-21c4-816c-0a794f2aa039"></div>
                    <div className="bg-line w-variant-8e510edd-927f-21c4-816c-0a794f2aa039"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="section stats-v3">
            <div className="w-layout-blockcontainer container w-container">
              <div data-scroll="fade" className="stats-v3-head-wrap">
                <div className="stats-v3-head-left">
                  <div
                    data-wf--sub-title--variant="black"
                    className="sub-title-wrap"
                  >
                    <div className="sub-title-inner">
                      <div className="sub-title-dot"></div>
                      <div className="sub-title-text">our stats</div>
                    </div>
                  </div>
                </div>
                <div className="stats-v3-head-right">
                  <div className="stats-v3-title-wrap">
                    <h2 className="title-xl">Powerful Journal for growing.</h2>
                  </div>
                  <div className="stats-v3-label-wrap">
                    <div className="label">since 2020</div>
                  </div>
                </div>
              </div>
              <div data-scroll="fade" className="stats-v3-item-wrap grid">
                <div
                  stats-v3-item="01"
                  data-wf--stats-v3-item--variant="varsion-01"
                  className="stats-v3-item _03"
                >
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-dot-wrap">
                      <div className="stats-v3-item-dot _01"></div>
                      <div className="stats-v3-item-dot _02"></div>
                      <div className="stats-v3-item-dot _03"></div>
                      <div className="stats-v3-item-dot"></div>
                    </div>
                  </div>
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-counter">
                      <div data-target="39" className="title-xxl counter">
                        39
                      </div>
                      <div className="title-xxl">+</div>
                    </div>
                    <div className="label">Countries Served</div>
                    <div className="text-regular">
                      Trusted by clients across multiple industries globally.
                    </div>
                  </div>
                </div>
                <div
                  stats-v3-item="02"
                  data-wf--stats-v3-item--variant="varsion-02"
                  className="stats-v3-item w-variant-9d5a128c-f9c4-8ed5-4e7c-98b52bbc498c _03"
                >
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-dot-wrap">
                      <div className="stats-v3-item-dot _01"></div>
                      <div className="stats-v3-item-dot _02 w-variant-9d5a128c-f9c4-8ed5-4e7c-98b52bbc498c"></div>
                      <div className="stats-v3-item-dot _03"></div>
                      <div className="stats-v3-item-dot"></div>
                    </div>
                  </div>
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-counter">
                      <div data-target="600" className="title-xxl counter">
                        600
                      </div>
                      <div className="title-xxl">+</div>
                    </div>
                    <div className="label">Projects Delivered</div>
                    <div className="text-regular">
                      Successfully designed and launched projects across
                      multiple industries globally.
                    </div>
                  </div>
                </div>
                <div
                  stats-v3-item="03"
                  data-wf--stats-v3-item--variant="varsion-03"
                  className="stats-v3-item _03"
                >
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-dot-wrap">
                      <div className="stats-v3-item-dot _01"></div>
                      <div className="stats-v3-item-dot _02 w-variant-a0d12a09-1f75-60ff-3730-bfadac11056b"></div>
                      <div className="stats-v3-item-dot _03 w-variant-a0d12a09-1f75-60ff-3730-bfadac11056b"></div>
                      <div className="stats-v3-item-dot"></div>
                    </div>
                  </div>
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-counter">
                      <div data-target="99" className="title-xxl counter">
                        99
                      </div>
                      <div className="title-xxl">+</div>
                    </div>
                    <div className="label">Client Satisfaction</div>
                    <div className="text-regular">
                      Proven track record of building designs &amp; apps clients
                      love.
                    </div>
                  </div>
                </div>
                <div
                  stats-v3-item="04"
                  data-wf--stats-v3-item--variant="varsion-04"
                  className="stats-v3-item w-variant-04788c5d-9881-e085-c60b-0227d864a224 _03"
                >
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-dot-wrap">
                      <div className="stats-v3-item-dot w-variant-04788c5d-9881-e085-c60b-0227d864a224 _01"></div>
                      <div className="stats-v3-item-dot w-variant-04788c5d-9881-e085-c60b-0227d864a224 _02"></div>
                      <div className="stats-v3-item-dot w-variant-04788c5d-9881-e085-c60b-0227d864a224 _03"></div>
                      <div className="stats-v3-item-dot w-variant-04788c5d-9881-e085-c60b-0227d864a224"></div>
                    </div>
                  </div>
                  <div className="stats-v3-item-split">
                    <div className="stats-v3-item-counter">
                      <div data-target="88" className="title-xxl counter">
                        88
                      </div>
                      <div className="title-xxl">+</div>
                    </div>
                    <div className="label">Faster Development</div>
                    <div className="text-regular">
                      No-code tools and AI cut delivery time almost in half.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div data-wf--bg-line--variant="white" className="bg-line-wrap">
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125 _01"></div>
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125"></div>
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125"></div>
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125"></div>
          </div>
        </div>
        <section className="section believe">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="believe-wrapper">
              <div className="believe-left">
                <div className="img-wrap full-width-height-15">
                  <img
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                    srcSet="/images/69ef5bd05df62b995759e51c_Believe_20Img_20_1_-p-500.dddf1.webp 500w, /images/69ef5bd05df62b995759e51c_Believe_20Img_20_1_-p-800.dddf1.webp 800w, /images/69ef5bd05df62b995759e51c_Believe_20Img_20_1_-p-1080.dddf1.webp 1080w, /images/69ef5bd05df62b995759e51c_Believe_20Img_20_1_.dddf1.webp 1400w"
                    alt="Astrox Img"
                    loading="lazy"
                    src="/images/69ef5bd05df62b995759e51c_Believe_20Img_20_1_.dddf1.webp"
                    className="main-img full-width-height-16"
                  />
                </div>
              </div>
              <div className="believe-right">
                <div data-fill="color" className="title-l is-gray-100">
                  We believe intelligence should be structural, not
                  supplemental. We are a design and automation lab dedicated to
                  removing friction. By integrating advanced AI and kinetic
                  workflows.
                </div>
                <div className="believe-team">
                  <div
                    data-wf--intro-team--variant="variants-02"
                    className="intro-team-wrapper"
                  >
                    <div className="intro-team-wrap">
                      <div className="intro-team-img-wrap">
                        <img
                          loading="lazy"
                          src="/images/69e67b186d7148edc94d64f1_Hero_20V1_20Team_20Img.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img w-variant-1e48aef4-32ab-a6bf-6cb3-63bd9ea99837 _01"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e67b18931f34a034bc5d6e_Hero_20V1_20Team_20Img-1.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img w-variant-1e48aef4-32ab-a6bf-6cb3-63bd9ea99837"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e67b18aefdf1989dde8561_Hero_20V1_20Team_20Img-2.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img w-variant-1e48aef4-32ab-a6bf-6cb3-63bd9ea99837"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e67b18400f62a7e3e456f6_Hero_20V1_20Team_20Img-3.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img w-variant-1e48aef4-32ab-a6bf-6cb3-63bd9ea99837"
                        />
                      </div>
                      <div className="intro-team-text-wrap">
                        <div className="intro-team-text _01 w-variant-1e48aef4-32ab-a6bf-6cb3-63bd9ea99837">
                          Team
                        </div>
                        <div className="intro-team-text _02 w-variant-1e48aef4-32ab-a6bf-6cb3-63bd9ea99837">
                          #creative squad
                        </div>
                      </div>
                    </div>
                    <div className="intro-team-content">
                      <p className="intro-team-details w-variant-1e48aef4-32ab-a6bf-6cb3-63bd9ea99837">
                        Navigating the digital transformation through bespoke
                        creative solutions, providing a personal touch.
                      </p>
                      <Link
                        to={"/projects"}
                        data-wf--button--variant="primary"
                        data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                        data-wf-variant-state="base"
                        className="button w-inline-block"
                      >
                        <div className="button-inner">
                          <div className="button-text _01">
                            Explore All Projects
                          </div>
                          <div className="button-text _02">
                            Explore All Projects
                          </div>
                        </div>
                        <div className="button-inner arrow">
                          <img
                            loading="lazy"
                            src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                            alt="Button Arrow"
                            className="button-arrow _01"
                          />
                          <img
                            loading="lazy"
                            src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                            alt="Button Arrow"
                            className="button-arrow _02"
                          />
                        </div>
                        <div className="button-overlay">
                          <div className="button-bg _01"></div>
                          <div className="button-bg _02"></div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section team">
          <div
            data-scroll-fade=""
            className="w-layout-blockcontainer container w-container"
          >
            <div className="team-content-wrap">
              <div className="team-content-inner">
                <div data-scroll="fade" className="team-head-wrapper">
                  <div
                    data-wf--sub-title--variant="white"
                    className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                  >
                    <div className="sub-title-inner">
                      <div className="sub-title-dot"></div>
                      <div className="sub-title-text">team members</div>
                    </div>
                  </div>
                  <div className="label is-white">10+</div>
                </div>
                <div className="team-card-wrapper flex-center">
                  <div className="team-title-wrap">
                    <h2 className="team-title">astrox authority</h2>
                  </div>
                  <div team-card-v1="" className="team-card-grid">
                    <div
                      data-wf--team-card--variant="varsion-01"
                      data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                      data-wf-variant-state="base"
                      className="team-card"
                    >
                      <div
                        data-wf--img-wrap--variant="responsive-ratio"
                        className="img-wrap"
                      >
                        <img
                          box-img=""
                          loading="lazy"
                          alt="Astrox Img"
                          src="/images/69ef61e69bd517d2c4575299_Team_20Img_2001-1.dddf1.webp"
                          className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                        />
                      </div>
                      <div className="team-info">
                        <div className="team-info-split">
                          <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            className="team-info-ctg"
                          >
                            LinkedIn
                          </a>
                        </div>
                        <div className="team-info-split flex-2">
                          <div className="team-author-name">
                            Alex Buckmaster
                          </div>
                          <div className="team-author-bio">CEO and founder</div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-wf--team-card--variant="varsion-01"
                      data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                      data-wf-variant-state="base"
                      className="team-card"
                    >
                      <div
                        data-wf--img-wrap--variant="responsive-ratio"
                        className="img-wrap"
                      >
                        <img
                          box-img=""
                          loading="lazy"
                          alt="Astrox Img"
                          src="/images/69ef61e6fafcb406a9173ab1_Team_20Img_2001.dddf1.webp"
                          className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                        />
                      </div>
                      <div className="team-info">
                        <div className="team-info-split">
                          <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            className="team-info-ctg"
                          >
                            LinkedIn
                          </a>
                        </div>
                        <div className="team-info-split flex-2">
                          <div className="team-author-name">
                            Alex Buckmaster
                          </div>
                          <div className="team-author-bio">CEO and founder</div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-wf--team-card--variant="varsion-01"
                      data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                      data-wf-variant-state="base"
                      className="team-card"
                    >
                      <div
                        data-wf--img-wrap--variant="responsive-ratio"
                        className="img-wrap"
                      >
                        <img
                          box-img=""
                          loading="lazy"
                          alt="Astrox Img"
                          src="/images/69ef61e6f8a89dc0988bf49e_Team_20Img_2001-2.dddf1.webp"
                          className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                        />
                      </div>
                      <div className="team-info">
                        <div className="team-info-split">
                          <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            className="team-info-ctg"
                          >
                            LinkedIn
                          </a>
                        </div>
                        <div className="team-info-split flex-2">
                          <div className="team-author-name">
                            Alex Buckmaster
                          </div>
                          <div className="team-author-bio">CEO and founder</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="team-card-wrapper grid-col-6">
              <div className="team-card-wrap">
                <div
                  data-wf--team-card--variant="varsion-02"
                  data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                  data-wf-variant-state="cbf87b14-83b9-6708-4453-5c6e21d8e5af"
                  className="team-card"
                >
                  <div
                    data-wf--img-wrap--variant="responsive-ratio"
                    className="img-wrap"
                  >
                    <img
                      box-img=""
                      loading="lazy"
                      alt="Astrox Img"
                      src="/images/69ef67b41c63556fcb3f2dcb_team_20card_20img-1.dddf1.webp"
                      className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                    />
                  </div>
                  <div className="team-info w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                    <div className="team-info-split">
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        className="team-info-ctg"
                      >
                        LinkedIn
                      </a>
                    </div>
                    <div className="team-info-split flex-2 w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                      <div className="team-author-name w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        Judith Rodriguez
                      </div>
                      <div className="team-author-bio w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        product manager
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="team-card-wrap responsive-off"></div>
              <div
                id="w-node-_7600a3cc-4e5b-f46e-5dbd-7d2eb23160d9-1e57b458"
                className="team-card-wrap"
              >
                <div
                  data-wf--team-card--variant="varsion-01"
                  data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                  data-wf-variant-state="base"
                  className="team-card"
                >
                  <div
                    data-wf--img-wrap--variant="responsive-ratio"
                    className="img-wrap"
                  >
                    <img
                      box-img=""
                      loading="lazy"
                      alt="Astrox Img"
                      src="/images/69ef61e69bd517d2c4575299_Team_20Img_2001-1.dddf1.webp"
                      className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                    />
                  </div>
                  <div className="team-info">
                    <div className="team-info-split">
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        className="team-info-ctg"
                      >
                        LinkedIn
                      </a>
                    </div>
                    <div className="team-info-split flex-2">
                      <div className="team-author-name">Alex Buckmaster</div>
                      <div className="team-author-bio">CEO and founder</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="team-card-wrap">
                <div
                  data-wf--team-card--variant="varsion-02"
                  data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                  data-wf-variant-state="cbf87b14-83b9-6708-4453-5c6e21d8e5af"
                  className="team-card"
                >
                  <div
                    data-wf--img-wrap--variant="responsive-ratio"
                    className="img-wrap"
                  >
                    <img
                      box-img=""
                      loading="lazy"
                      alt="Astrox Img"
                      src="/images/69ef67b49bd517d2c458a796_team_20card_20img-4.dddf1.webp"
                      className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                    />
                  </div>
                  <div className="team-info w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                    <div className="team-info-split">
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        className="team-info-ctg"
                      >
                        LinkedIn
                      </a>
                    </div>
                    <div className="team-info-split flex-2 w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                      <div className="team-author-name w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        Dennis Callis
                      </div>
                      <div className="team-author-bio w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        Brand Manager
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="team-card-wrap">
                <div
                  data-wf--team-card--variant="varsion-02"
                  data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                  data-wf-variant-state="cbf87b14-83b9-6708-4453-5c6e21d8e5af"
                  className="team-card"
                >
                  <div
                    data-wf--img-wrap--variant="responsive-ratio"
                    className="img-wrap"
                  >
                    <img
                      box-img=""
                      loading="lazy"
                      alt="Astrox Img"
                      src="/images/69ef67b42eadbb692d6216f6_team_20card_20img-6.dddf1.webp"
                      className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                    />
                  </div>
                  <div className="team-info w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                    <div className="team-info-split">
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        className="team-info-ctg"
                      >
                        LinkedIn
                      </a>
                    </div>
                    <div className="team-info-split flex-2 w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                      <div className="team-author-name w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        Ricky Smith
                      </div>
                      <div className="team-author-bio w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        SEO Expert
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="team-card-wrap">
                <div
                  data-wf--team-card--variant="varsion-02"
                  data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                  data-wf-variant-state="cbf87b14-83b9-6708-4453-5c6e21d8e5af"
                  className="team-card"
                >
                  <div
                    data-wf--img-wrap--variant="responsive-ratio"
                    className="img-wrap"
                  >
                    <img
                      box-img=""
                      loading="lazy"
                      alt="Astrox Img"
                      src="/images/69ef67b4df24048e1cf883a4_team_20card_20img-2.dddf1.webp"
                      className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                    />
                  </div>
                  <div className="team-info w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                    <div className="team-info-split">
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        className="team-info-ctg"
                      >
                        LinkedIn
                      </a>
                    </div>
                    <div className="team-info-split flex-2 w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                      <div className="team-author-name w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        Daniel Hamilton
                      </div>
                      <div className="team-author-bio w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        ui/ux designer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="team-card-wrap">
                <div
                  data-wf--team-card--variant="varsion-02"
                  data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                  data-wf-variant-state="cbf87b14-83b9-6708-4453-5c6e21d8e5af"
                  className="team-card"
                >
                  <div
                    data-wf--img-wrap--variant="responsive-ratio"
                    className="img-wrap"
                  >
                    <img
                      box-img=""
                      loading="lazy"
                      alt="Astrox Img"
                      src="/images/69ef67b423e44f5c1cd4d461_team_20card_20img-3.dddf1.webp"
                      className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                    />
                  </div>
                  <div className="team-info w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                    <div className="team-info-split">
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        className="team-info-ctg"
                      >
                        LinkedIn
                      </a>
                    </div>
                    <div className="team-info-split flex-2 w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                      <div className="team-author-name w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        Stephanie Nicol
                      </div>
                      <div className="team-author-bio w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        developer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="team-card-wrap responsive-off"></div>
              <div className="team-card-wrap">
                <div
                  data-wf--team-card--variant="varsion-02"
                  data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"
                  data-wf-variant-state="cbf87b14-83b9-6708-4453-5c6e21d8e5af"
                  className="team-card"
                >
                  <div
                    data-wf--img-wrap--variant="responsive-ratio"
                    className="img-wrap"
                  >
                    <img
                      box-img=""
                      loading="lazy"
                      alt="Astrox Img"
                      src="/images/69ef67b4d0797c011b9a1ed6_team_20card_20img-5.dddf1.webp"
                      className="main-img w-variant-04cf80b6-0217-abb8-911e-196962ca81f3"
                    />
                  </div>
                  <div className="team-info w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                    <div className="team-info-split">
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        className="team-info-ctg"
                      >
                        LinkedIn
                      </a>
                    </div>
                    <div className="team-info-split flex-2 w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                      <div className="team-author-name w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        Mary Freund
                      </div>
                      <div className="team-author-bio w-variant-cbf87b14-83b9-6708-4453-5c6e21d8e5af">
                        marketing head
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section awards-v2">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="section-title-wrapper">
              <div className="section-title-left">
                <div
                  data-wf--sub-title--variant="black"
                  className="sub-title-wrap"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">
                      Awards &amp; Recognitions
                    </div>
                  </div>
                </div>
                <div
                  section-tilte="animate"
                  data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"
                  data-wf-variant-state="base"
                  className="section-title-wrap"
                >
                  <h2 section-title="" className="title-xxl _01">
                    &copy;Industry
                  </h2>
                  <h2 className="title-xxl _02">Awards</h2>
                </div>
              </div>
              <div className="section-title-right">
                <div className="label">&copy;2020 - 2026 (64)</div>
              </div>
            </div>
            <div className="awards-v2-content">
              <div data-scroll="fade" className="awards-v2-wrapper">
                <div className="awards-v2-head">
                  <div className="awards-v2-head-split is-blank"></div>
                  <div className="awards-v2-head-split">
                    <div className="label is-gray-200">Award</div>
                  </div>
                  <div className="awards-v2-head-split">
                    <div className="label is-gray-200">category</div>
                  </div>
                  <div className="awards-v2-head-split align-right">
                    <div className="label is-gray-200">Year</div>
                  </div>
                </div>
                <div className="awards-v2-item">
                  <div className="awards-v2-item-split">
                    <div className="label">(01)</div>
                  </div>
                  <div className="awards-v2-item-split flex-h">
                    <div className="awards-v2-item-icon-wrap">
                      <img
                        loading="lazy"
                        src="/images/69f0586e0ad9168acf09891e_Award_20Logo.dddf1.svg"
                        alt="Awards V2 Item Icon "
                        className="awards-v2-item-icon"
                      />
                    </div>
                    <div className="awards-v2-item-text-wrap">
                      <div className="awards-v2-item-text">
                        Design Excellence Award
                      </div>
                    </div>
                  </div>
                  <div className="awards-v2-item-split">
                    <div className="awards-v2-item-text">
                      Design Excellence Award
                    </div>
                  </div>
                  <div className="awards-v2-item-split flex-h gap-6">
                    <div
                      data-wf--awards-v2-item-tag--variant="black"
                      className="awards-v2-item-tag w-variant-ccc2a804-6c2a-9207-e2a2-1977a0683920"
                    >
                      <div className="label">6x</div>
                    </div>
                    <div
                      data-wf--awards-v2-item-tag--variant="white"
                      className="awards-v2-item-tag"
                    >
                      <div className="label">2024</div>
                    </div>
                  </div>
                </div>
                <div className="awards-v2-line"></div>
                <div className="awards-v2-item">
                  <div className="awards-v2-item-split">
                    <div className="label">(02)</div>
                  </div>
                  <div className="awards-v2-item-split flex-h">
                    <div className="awards-v2-item-icon-wrap">
                      <img
                        loading="lazy"
                        src="/images/69f0586ff5b7b6d01dcabc55_Award_20Logo-1.dddf1.svg"
                        alt="Awards V2 Item Icon "
                        className="awards-v2-item-icon"
                      />
                    </div>
                    <div className="awards-v2-item-text-wrap">
                      <div className="awards-v2-item-text">
                        Innovation Leader Award
                      </div>
                    </div>
                  </div>
                  <div className="awards-v2-item-split">
                    <div className="awards-v2-item-text">
                      Outstanding Digital Innovation
                    </div>
                  </div>
                  <div className="awards-v2-item-split flex-h gap-6">
                    <div
                      data-wf--awards-v2-item-tag--variant="black"
                      className="awards-v2-item-tag w-variant-ccc2a804-6c2a-9207-e2a2-1977a0683920"
                    >
                      <div className="label">11x</div>
                    </div>
                    <div
                      data-wf--awards-v2-item-tag--variant="white"
                      className="awards-v2-item-tag"
                    >
                      <div className="label">2026</div>
                    </div>
                  </div>
                </div>
                <div className="awards-v2-line"></div>
                <div className="awards-v2-item">
                  <div className="awards-v2-item-split">
                    <div className="label">(03)</div>
                  </div>
                  <div className="awards-v2-item-split flex-h">
                    <div className="awards-v2-item-icon-wrap">
                      <img
                        loading="lazy"
                        src="/images/69f0586e11a570b4f2891a0d_Award_20Logo-2.dddf1.svg"
                        alt="Awards V2 Item Icon "
                        className="awards-v2-item-icon"
                      />
                    </div>
                    <div className="awards-v2-item-text-wrap">
                      <div className="awards-v2-item-text">
                        Creative Impact Award
                      </div>
                    </div>
                  </div>
                  <div className="awards-v2-item-split">
                    <div className="awards-v2-item-text">
                      Most Influential Design Work
                    </div>
                  </div>
                  <div className="awards-v2-item-split flex-h gap-6">
                    <div
                      data-wf--awards-v2-item-tag--variant="black"
                      className="awards-v2-item-tag w-variant-ccc2a804-6c2a-9207-e2a2-1977a0683920"
                    >
                      <div className="label">4x</div>
                    </div>
                    <div
                      data-wf--awards-v2-item-tag--variant="white"
                      className="awards-v2-item-tag"
                    >
                      <div className="label">2025</div>
                    </div>
                  </div>
                </div>
                <div className="awards-v2-line"></div>
                <div className="awards-v2-item">
                  <div className="awards-v2-item-split">
                    <div className="label">(04)</div>
                  </div>
                  <div className="awards-v2-item-split flex-h">
                    <div className="awards-v2-item-icon-wrap">
                      <img
                        loading="lazy"
                        src="/images/69f05b6884f2e7680e9886fb_Award_20Logo.dddf1.svg"
                        alt="Awards V2 Item Icon "
                        className="awards-v2-item-icon"
                      />
                    </div>
                    <div className="awards-v2-item-text-wrap">
                      <div className="awards-v2-item-text">
                        Branding Mastery Award
                      </div>
                    </div>
                  </div>
                  <div className="awards-v2-item-split">
                    <div className="awards-v2-item-text">
                      Best Branding Project
                    </div>
                  </div>
                  <div className="awards-v2-item-split flex-h gap-6">
                    <div
                      data-wf--awards-v2-item-tag--variant="black"
                      className="awards-v2-item-tag w-variant-ccc2a804-6c2a-9207-e2a2-1977a0683920"
                    >
                      <div className="label">3x</div>
                    </div>
                    <div
                      data-wf--awards-v2-item-tag--variant="white"
                      className="awards-v2-item-tag"
                    >
                      <div className="label">2025</div>
                    </div>
                  </div>
                </div>
                <div className="awards-v2-line"></div>
                <div className="awards-v2-item">
                  <div className="awards-v2-item-split">
                    <div className="label">(05)</div>
                  </div>
                  <div className="awards-v2-item-split flex-h">
                    <div className="awards-v2-item-icon-wrap">
                      <img
                        loading="lazy"
                        src="/images/69f05b6856ccef8443db474a_Award_20Logo-1.dddf1.svg"
                        alt="Awards V2 Item Icon "
                        className="awards-v2-item-icon"
                      />
                    </div>
                    <div className="awards-v2-item-text-wrap">
                      <div className="awards-v2-item-text">
                        User Experience Award
                      </div>
                    </div>
                  </div>
                  <div className="awards-v2-item-split">
                    <div className="awards-v2-item-text">
                      Exceptional UX Design
                    </div>
                  </div>
                  <div className="awards-v2-item-split flex-h gap-6">
                    <div
                      data-wf--awards-v2-item-tag--variant="black"
                      className="awards-v2-item-tag w-variant-ccc2a804-6c2a-9207-e2a2-1977a0683920"
                    >
                      <div className="label">15x</div>
                    </div>
                    <div
                      data-wf--awards-v2-item-tag--variant="white"
                      className="awards-v2-item-tag"
                    >
                      <div className="label">2024</div>
                    </div>
                  </div>
                </div>
                <div className="awards-v2-line"></div>
                <div className="awards-v2-item">
                  <div className="awards-v2-item-split">
                    <div className="label">(06)</div>
                  </div>
                  <div className="awards-v2-item-split flex-h">
                    <div className="awards-v2-item-icon-wrap">
                      <img
                        loading="lazy"
                        src="/images/69f05b6836218770c9de90b6_Award_20Logo-2.dddf1.svg"
                        alt="Awards V2 Item Icon "
                        className="awards-v2-item-icon"
                      />
                    </div>
                    <div className="awards-v2-item-text-wrap">
                      <div className="awards-v2-item-text">
                        Visual Craft Award
                      </div>
                    </div>
                  </div>
                  <div className="awards-v2-item-split">
                    <div className="awards-v2-item-text">
                      Best Visual Direction
                    </div>
                  </div>
                  <div className="awards-v2-item-split flex-h gap-6">
                    <div
                      data-wf--awards-v2-item-tag--variant="black"
                      className="awards-v2-item-tag w-variant-ccc2a804-6c2a-9207-e2a2-1977a0683920"
                    >
                      <div className="label">8x</div>
                    </div>
                    <div
                      data-wf--awards-v2-item-tag--variant="white"
                      className="awards-v2-item-tag"
                    >
                      <div className="label">2023</div>
                    </div>
                  </div>
                </div>
                <div className="awards-v2-line"></div>
                <div className="awards-v2-item">
                  <div className="awards-v2-item-split">
                    <div className="label">(07)</div>
                  </div>
                  <div className="awards-v2-item-split flex-h">
                    <div className="awards-v2-item-icon-wrap">
                      <img
                        loading="lazy"
                        src="/images/69f05b6886c3b50c781275da_Award_20Logo-3.dddf1.svg"
                        alt="Awards V2 Item Icon "
                        className="awards-v2-item-icon"
                      />
                    </div>
                    <div className="awards-v2-item-text-wrap">
                      <div className="awards-v2-item-text">
                        International Web Awards
                      </div>
                    </div>
                  </div>
                  <div className="awards-v2-item-split">
                    <div className="awards-v2-item-text">
                      Excellence in UX/UI Design
                    </div>
                  </div>
                  <div className="awards-v2-item-split flex-h gap-6">
                    <div
                      data-wf--awards-v2-item-tag--variant="black"
                      className="awards-v2-item-tag w-variant-ccc2a804-6c2a-9207-e2a2-1977a0683920"
                    >
                      <div className="label">10x</div>
                    </div>
                    <div
                      data-wf--awards-v2-item-tag--variant="white"
                      className="awards-v2-item-tag"
                    >
                      <div className="label">2024</div>
                    </div>
                  </div>
                </div>
                <div className="awards-v2-line"></div>
              </div>
            </div>
          </div>
        </section>
        <section
          data-wf-component-id="c2262ff4-eded-3d59-0a11-e3f3182702af"
          data-wf-variant-state="base"
          className="section choose-v2"
        >
          <div className="choose-content-wrap">
            <div className="choose-content">
              <div className="w-layout-blockcontainer container choose-relative w-container">
                <div className="choose-v2-wrapper">
                  <div className="choose-v2-left">
                    <div
                      data-wf--sub-title--variant="white"
                      className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                    >
                      <div className="sub-title-inner">
                        <div className="sub-title-dot"></div>
                        <div className="sub-title-text">why choose us</div>
                      </div>
                    </div>
                  </div>
                  <div className="choose-v2-right">
                    <div className="choose-v2-right-split left">
                      <div className="choose-v2-title-wrap">
                        <h2 className="title-l is-white">
                          Trusted by brands and believe marketing isn&rsquo;t
                          about selling it&rsquo;s about connecting.
                        </h2>
                      </div>
                      <div className="choose-v2-card-wrap">
                        <div className="choose-v2-single-card _01">
                          <div
                            data-wf--core-card--variant="white"
                            className="core-card"
                          >
                            <div className="core-card-icon-wrap">
                              <img
                                loading="lazy"
                                src="/images/69f07d79fa6524c5c364e928_Choose_20V2_20Icon.dddf1.svg"
                                alt="Core Card Icon "
                                className="core-card-icon"
                              />
                            </div>
                            <div className="core-card-box-wrap">
                              <div className="core-card-title-wrap">
                                <div className="core-card-title margin-bottom-10">
                                  <h3 className="title-m">
                                    Transparent Pricing
                                  </h3>
                                </div>
                                <p className="text-regular">
                                  We believe in total clarity from day one.
                                  You&rsquo;ll receive detailed, upfront quotes
                                  with no hidden fees or surprise invoices.
                                </p>
                              </div>
                              <img
                                src="/images/69e8a95f401a04fdfb5165ad_Core_20Black_20Pttern.dddf1.webp"
                                loading="lazy"
                                alt="Core Card Box Bg"
                                className="core-card-box-bg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="choose-v2-single-card _02">
                          <div
                            data-wf--core-card--variant="black"
                            className="core-card w-variant-5b37cfbc-95e7-84c8-a617-ccfdec29901a"
                          >
                            <div className="core-card-icon-wrap">
                              <img
                                loading="lazy"
                                src="/images/69f081fcba26bc0641bf9c51_b98f4579363e90dc67e392fb81c9fba1_Core_20Icon.dddf1.svg"
                                alt="Core Card Icon "
                                className="core-card-icon"
                              />
                            </div>
                            <div className="core-card-box-wrap w-variant-5b37cfbc-95e7-84c8-a617-ccfdec29901a">
                              <div className="core-card-title-wrap">
                                <div className="core-card-title margin-bottom-10">
                                  <h3 className="title-m">
                                    24/7 Live Collaboration
                                  </h3>
                                </div>
                                <p className="text-regular w-variant-5b37cfbc-95e7-84c8-a617-ccfdec29901a">
                                  Design shouldn't happen in a vacuum. We
                                  provide a seamless feedback loop where you can
                                  track progress in real-time and communicate.
                                </p>
                              </div>
                              <img
                                src="/images/69f081bd9f107621ae589c91_White_20Patter_20Core.dddf1.webp"
                                loading="lazy"
                                alt="Core Card Box Bg"
                                className="core-card-box-bg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="choose-v2-single-card _03">
                          <div
                            data-wf--core-card--variant="white"
                            className="core-card"
                          >
                            <div className="core-card-icon-wrap">
                              <img
                                loading="lazy"
                                src="/images/69f08214a3a8d405f8359add_Core_20Icon.dddf1.svg"
                                alt="Core Card Icon "
                                className="core-card-icon"
                              />
                            </div>
                            <div className="core-card-box-wrap">
                              <div className="core-card-title-wrap">
                                <div className="core-card-title margin-bottom-10">
                                  <h3 className="title-m">
                                    High-Quality Output
                                  </h3>
                                </div>
                                <p className="text-regular">
                                  Excellence is our baseline, pixel and line of
                                  code undergoes rigorous quality assurance to
                                  ensure your project isn't just aesthetically
                                  pleasing.
                                </p>
                              </div>
                              <img
                                src="/images/69e8a95f401a04fdfb5165ad_Core_20Black_20Pttern.dddf1.webp"
                                loading="lazy"
                                alt="Core Card Box Bg"
                                className="core-card-box-bg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="choose-v2-single-card _04">
                          <div
                            data-wf--core-card--variant="red"
                            className="core-card w-variant-a70868f3-4178-1ccd-a535-9c5e8c9e8007"
                          >
                            <div className="core-card-icon-wrap">
                              <img
                                loading="lazy"
                                src="/images/69f0823fc0e20d0134109386_Core_20Icon_20_2_.dddf1.svg"
                                alt="Core Card Icon "
                                className="core-card-icon"
                              />
                            </div>
                            <div className="core-card-box-wrap w-variant-a70868f3-4178-1ccd-a535-9c5e8c9e8007">
                              <div className="core-card-title-wrap">
                                <div className="core-card-title margin-bottom-10">
                                  <h3 className="title-m">
                                    Conversion Focused
                                  </h3>
                                </div>
                                <p className="text-regular w-variant-a70868f3-4178-1ccd-a535-9c5e8c9e8007">
                                  Good design is beautiful; great design sells.
                                  We integrate user psychology and data-driven
                                  layouts to guide your visitors toward action
                                </p>
                              </div>
                              <img
                                src="/images/69f081bd9f107621ae589c91_White_20Patter_20Core.dddf1.webp"
                                loading="lazy"
                                alt="Core Card Box Bg"
                                className="core-card-box-bg"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="choose-v2-single-card _05">
                          <div
                            data-wf--core-card--variant="white"
                            className="core-card"
                          >
                            <div className="core-card-icon-wrap">
                              <img
                                loading="lazy"
                                src="/images/69f0825188aa1ed4211a7c76_Core_20Icon_20_3_.dddf1.svg"
                                alt="Core Card Icon "
                                className="core-card-icon"
                              />
                            </div>
                            <div className="core-card-box-wrap">
                              <div className="core-card-title-wrap">
                                <div className="core-card-title margin-bottom-10">
                                  <h3 className="title-m">
                                    Strategic Planning
                                  </h3>
                                </div>
                                <p className="text-regular">
                                  We don't just jump into the "pretty" stuff. We
                                  craft tailored strategies that align with your
                                  business goals and target audience perfectly
                                </p>
                              </div>
                              <img
                                src="/images/69e8a95f401a04fdfb5165ad_Core_20Black_20Pttern.dddf1.webp"
                                loading="lazy"
                                alt="Core Card Box Bg"
                                className="core-card-box-bg"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="choose-v2-right-split right">
                      <div className="label is-white">since 2020</div>
                    </div>
                  </div>
                </div>
                <div className="choose-v2-border"></div>
              </div>
              <div className="choose-bg-wrapper">
                <div className="choose-bg-overlay"></div>
                <div
                  data-poster-url="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_poster.0000000.jpg"
                  data-video-urls="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_mp4.mp4,https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_webm.webm"
                  data-autoplay="true"
                  data-loop="true"
                  data-wf-ignore="true"
                  className="choose-bg-video w-background-video w-background-video-atom"
                >
                  <video
                    id="c2262ff4-eded-3d59-0a11-e3f3182702d7-video"
                    autoPlay
                    loop
                    style={{
                      backgroundImage:
                        'url("/images/69e614e71c223e791e57b46e_2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_poster.0000000.e782b.jpg")',
                    }}
                    muted
                    playsInline
                    data-wf-ignore="true"
                    data-object-fit="cover"
                  >
                    <source
                      src="/assets/69e614e71c223e791e57b46e_2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_mp4.e782b.mp4"
                      data-wf-ignore="true"
                    />
                    <source
                      src="/assets/69e614e71c223e791e57b46e_2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_webm.e782b.webm"
                      data-wf-ignore="true"
                    />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          data-wf-component-id="1455a45c-726d-e492-3674-0f841e2d89eb"
          data-wf-variant-state="base"
          className="section"
        >
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="faq-head-wrapper">
              <div
                data-wf--sub-title--variant="black"
                className="sub-title-wrap"
              >
                <div className="sub-title-inner">
                  <div className="sub-title-dot"></div>
                  <div className="sub-title-text">quick Questions</div>
                </div>
              </div>
              <div className="label">NEED HELP?</div>
            </div>
            <div data-scroll="fade" className="faq-content-wrap">
              <div className="faq-left">
                <h2 className="title-xxl">FAQ&rsquo;s</h2>
                <div className="faq-left-box">
                  <div className="faq-img-wrap">
                    <img
                      loading="lazy"
                      src="/images/69ece2e8c3a81009db8f7032_Faq_20Img.dddf1.webp"
                      alt="Faq Img "
                      className="faq-img"
                    />
                  </div>
                  <div className="faq-left-inner">
                    <div className="faq-left-author-head">
                      <div className="faq-left-author-head-text">
                        head of idea
                      </div>
                      <div className="faq-left-author-dot-wrap">
                        <div className="faq-left-author-dot bg-red"></div>
                        <div className="faq-left-author-dot"></div>
                        <div className="faq-left-author-dot"></div>
                      </div>
                    </div>
                    <div className="faq-left-author-name">Martin Astrox</div>
                    <div className="faq-left-button-wrap">
                      <Link
                        to={"/contact"}
                        className="faq-button w-inline-block"
                      >
                        <div className="faq-button-left">
                          <img
                            loading="lazy"
                            src="/images/69ece59350bb3de20df1a353_Faq_20Button_20Icon.dddf1.svg"
                            alt="Faq Button IconD"
                            className="faq-button-icon"
                          />
                        </div>
                        <div className="faq-button-right">
                          <div className="faq-button-text">
                            let&rsquo;s talk
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="faq-right">
                <div faq-item="" className="faq-item">
                  <div className="faq-accrodion">
                    <div className="faq-title">
                      <div className="sub-title">How do I get started?</div>
                    </div>
                    <div faq-arrow="" className="faq-arrow">
                      <img
                        faq-arrow-01=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd1f56c79aa2c6e40722_Faq_20Arrow_20Img.dddf1.svg"
                        className="faq-arrow-img _01"
                      />
                      <img
                        faq-arrow-02=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd18d8e6de548d669af4_Faq_20Arrow_20Img_20_1_.dddf1.svg"
                        className="faq-arrow-img _02"
                      />
                    </div>
                  </div>
                  <div faq-panel="" className="faq-panel-wrap">
                    <div className="faq-panel">
                      <p className="text-regular">
                        Simply contact us with your project details, business
                        goals, timeline, and requirements, and we will schedule
                        a consultation meeting to discuss ideas, strategy,
                        workflow, pricing, and the next development steps
                        together.
                      </p>
                    </div>
                  </div>
                </div>
                <div faq-item="" className="faq-item">
                  <div className="faq-accrodion">
                    <div className="faq-title">
                      <div className="sub-title">
                        How long does a typical project take?
                      </div>
                    </div>
                    <div faq-arrow="" className="faq-arrow">
                      <img
                        faq-arrow-01=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd1f56c79aa2c6e40722_Faq_20Arrow_20Img.dddf1.svg"
                        className="faq-arrow-img _01"
                      />
                      <img
                        faq-arrow-02=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd18d8e6de548d669af4_Faq_20Arrow_20Img_20_1_.dddf1.svg"
                        className="faq-arrow-img _02"
                      />
                    </div>
                  </div>
                  <div faq-panel="" className="faq-panel-wrap">
                    <div className="faq-panel">
                      <p className="text-regular">
                        Simply contact us with your project details, business
                        goals, timeline, and requirements, and we will schedule
                        a consultation meeting to discuss ideas, strategy,
                        workflow, pricing, and the next development steps
                        together.
                      </p>
                    </div>
                  </div>
                </div>
                <div faq-item="" className="faq-item">
                  <div className="faq-accrodion">
                    <div className="faq-title">
                      <div className="sub-title">
                        Do you work with small businesses and startups?
                      </div>
                    </div>
                    <div faq-arrow="" className="faq-arrow">
                      <img
                        faq-arrow-01=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd1f56c79aa2c6e40722_Faq_20Arrow_20Img.dddf1.svg"
                        className="faq-arrow-img _01"
                      />
                      <img
                        faq-arrow-02=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd18d8e6de548d669af4_Faq_20Arrow_20Img_20_1_.dddf1.svg"
                        className="faq-arrow-img _02"
                      />
                    </div>
                  </div>
                  <div faq-panel="" className="faq-panel-wrap">
                    <div className="faq-panel">
                      <p className="text-regular">
                        Simply contact us with your project details, business
                        goals, timeline, and requirements, and we will schedule
                        a consultation meeting to discuss ideas, strategy,
                        workflow, pricing, and the next development steps
                        together.
                      </p>
                    </div>
                  </div>
                </div>
                <div faq-item="" className="faq-item">
                  <div className="faq-accrodion">
                    <div className="faq-title">
                      <div className="sub-title">
                        Will I be involved in the design process?
                      </div>
                    </div>
                    <div faq-arrow="" className="faq-arrow">
                      <img
                        faq-arrow-01=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd1f56c79aa2c6e40722_Faq_20Arrow_20Img.dddf1.svg"
                        className="faq-arrow-img _01"
                      />
                      <img
                        faq-arrow-02=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd18d8e6de548d669af4_Faq_20Arrow_20Img_20_1_.dddf1.svg"
                        className="faq-arrow-img _02"
                      />
                    </div>
                  </div>
                  <div faq-panel="" className="faq-panel-wrap">
                    <div className="faq-panel">
                      <p className="text-regular">
                        Simply contact us with your project details, business
                        goals, timeline, and requirements, and we will schedule
                        a consultation meeting to discuss ideas, strategy,
                        workflow, pricing, and the next development steps
                        together.
                      </p>
                    </div>
                  </div>
                </div>
                <div faq-item="" className="faq-item">
                  <div className="faq-accrodion">
                    <div className="faq-title">
                      <div className="sub-title">
                        Do you provide ongoing support after launch?
                      </div>
                    </div>
                    <div faq-arrow="" className="faq-arrow">
                      <img
                        faq-arrow-01=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd1f56c79aa2c6e40722_Faq_20Arrow_20Img.dddf1.svg"
                        className="faq-arrow-img _01"
                      />
                      <img
                        faq-arrow-02=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd18d8e6de548d669af4_Faq_20Arrow_20Img_20_1_.dddf1.svg"
                        className="faq-arrow-img _02"
                      />
                    </div>
                  </div>
                  <div faq-panel="" className="faq-panel-wrap">
                    <div className="faq-panel">
                      <p className="text-regular">
                        Simply contact us with your project details, business
                        goals, timeline, and requirements, and we will schedule
                        a consultation meeting to discuss ideas, strategy,
                        workflow, pricing, and the next development steps
                        together.
                      </p>
                    </div>
                  </div>
                </div>
                <div faq-item="" className="faq-item">
                  <div className="faq-accrodion">
                    <div className="faq-title">
                      <div className="sub-title">
                        Can you redesign my existing website?
                      </div>
                    </div>
                    <div faq-arrow="" className="faq-arrow">
                      <img
                        faq-arrow-01=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd1f56c79aa2c6e40722_Faq_20Arrow_20Img.dddf1.svg"
                        className="faq-arrow-img _01"
                      />
                      <img
                        faq-arrow-02=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd18d8e6de548d669af4_Faq_20Arrow_20Img_20_1_.dddf1.svg"
                        className="faq-arrow-img _02"
                      />
                    </div>
                  </div>
                  <div faq-panel="" className="faq-panel-wrap">
                    <div className="faq-panel">
                      <p className="text-regular">
                        Simply contact us with your project details, business
                        goals, timeline, and requirements, and we will schedule
                        a consultation meeting to discuss ideas, strategy,
                        workflow, pricing, and the next development steps
                        together.
                      </p>
                    </div>
                  </div>
                </div>
                <div faq-item="" className="faq-item">
                  <div className="faq-accrodion">
                    <div className="faq-title">
                      <div className="sub-title">How do I get started?</div>
                    </div>
                    <div faq-arrow="" className="faq-arrow">
                      <img
                        faq-arrow-01=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd1f56c79aa2c6e40722_Faq_20Arrow_20Img.dddf1.svg"
                        className="faq-arrow-img _01"
                      />
                      <img
                        faq-arrow-02=""
                        loading="lazy"
                        alt="Faq Arrow Img"
                        src="/images/69ecfd18d8e6de548d669af4_Faq_20Arrow_20Img_20_1_.dddf1.svg"
                        className="faq-arrow-img _02"
                      />
                    </div>
                  </div>
                  <div faq-panel="" className="faq-panel-wrap">
                    <div className="faq-panel">
                      <p className="text-regular">
                        Simply contact us with your project details, business
                        goals, timeline, and requirements, and we will schedule
                        a consultation meeting to discuss ideas, strategy,
                        workflow, pricing, and the next development steps
                        together.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section moments">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="" className="moments-head-wrap">
              <div className="moments-head-left">
                <div
                  data-wf--sub-title--variant="black"
                  className="sub-title-wrap"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">our moments</div>
                  </div>
                </div>
              </div>
              <div className="moments-head-right">
                <div className="moments-head-inner left">
                  <h2 className="title-xl">Elevating brands with precision.</h2>
                </div>
                <div className="moments-head-inner right">
                  <div className="label">since 2020</div>
                </div>
              </div>
            </div>
          </div>
          <div className="ticker-wrap">
            <div
              data-wf--ticker-v2--variant="padding-top-70"
              className="ticker w-variant-6a8c9222-1350-688a-e492-b1439a0a2196"
            >
              <div
                data-wf-component-id="10a10049-496c-a06f-b07c-06d7e20d3cd3"
                data-wf-variant-state="base"
                className="ticker-item-v2"
              >
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aebc5ed0df633b0d8_moment_20ticker_20img.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aae1fd49e2b7d11e7_moment_20ticker_20img-1.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner flex-v">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aae1fd49e2b7d11bb_moment_20ticker_20img-4.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                  <img
                    loading="lazy"
                    src="/images/69f0cd4a8b1b5a3e3fc26bec_moment_20ticker_20img-5.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aebc5ed0df633b0d8_moment_20ticker_20img.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4a97805d3de669ab30_moment_20ticker_20img-3.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4a1e1e6c81a329667b_moment_20ticker_20img-2.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aae1fd49e2b7d11e7_moment_20ticker_20img-1.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
              </div>
              <div
                data-wf-component-id="10a10049-496c-a06f-b07c-06d7e20d3cd3"
                data-wf-variant-state="base"
                className="ticker-item-v2"
              >
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aebc5ed0df633b0d8_moment_20ticker_20img.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aae1fd49e2b7d11e7_moment_20ticker_20img-1.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner flex-v">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aae1fd49e2b7d11bb_moment_20ticker_20img-4.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                  <img
                    loading="lazy"
                    src="/images/69f0cd4a8b1b5a3e3fc26bec_moment_20ticker_20img-5.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aebc5ed0df633b0d8_moment_20ticker_20img.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4a97805d3de669ab30_moment_20ticker_20img-3.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4a1e1e6c81a329667b_moment_20ticker_20img-2.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    loading="lazy"
                    src="/images/69f0cd4aae1fd49e2b7d11e7_moment_20ticker_20img-1.dddf1.webp"
                    alt="Ticker Item Img"
                    className="ticker-item-img-v2 is-small"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="cta-footer">
          <section className="section cta">
            <div className="cta-head">
              <div
                data-large-title="animate"
                data-wf--large-title-box--variant="is-white-80-cta"
                data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"
                data-wf-variant-state="3ae409d2-58fb-2eb4-c14b-a2437df64c20"
                className="large-title-wrap w-variant-3ae409d2-58fb-2eb4-c14b-a2437df64c20"
              >
                <h2
                  large-title-01=""
                  className="large-title w-variant-3ae409d2-58fb-2eb4-c14b-a2437df64c20 _01"
                >
                  work with us
                </h2>
                <h2
                  large-title-02=""
                  className="large-title w-variant-3ae409d2-58fb-2eb4-c14b-a2437df64c20 _02"
                >
                  work with us
                </h2>
              </div>
            </div>
            <div className="w-layout-blockcontainer container is-large w-container">
              <div data-scroll="fade" className="cta-wrapper flex">
                <div className="cta-label-wrap">
                  <div className="cta-label">modern</div>
                  <div className="cta-label">creative</div>
                  <div className="cta-label">aesthetic</div>
                  <div className="cta-label">premium</div>
                  <div className="cta-label">flexible</div>
                </div>
                <div className="cta-inner-wrap flex-h">
                  <div className="cta-left">
                    <div className="title-l">
                      Let&rsquo;s get started&mdash;complete the brief and
                      we&rsquo;ll bring your vision to life.
                    </div>
                  </div>
                  <div className="cta-right">
                    <p className="text-regular is-white-70">
                      Navigating the digital transformation through bespoke
                      creative solutions, providing a personal touch.
                    </p>
                    <Link
                      to={"/contact"}
                      data-wf--button--variant="primary-white-v2"
                      data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                      data-wf-variant-state="1260cd70-ddde-4709-e279-7e0d4cc07720"
                      className="button w-variant-1260cd70-ddde-4709-e279-7e0d4cc07720 w-inline-block"
                    >
                      <div className="button-inner">
                        <div className="button-text _01">Start A Project</div>
                        <div className="button-text _02 w-variant-1260cd70-ddde-4709-e279-7e0d4cc07720">
                          Start A Project
                        </div>
                      </div>
                      <div className="button-inner arrow">
                        <img
                          loading="lazy"
                          src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                          alt="Button Arrow"
                          className="button-arrow _01"
                        />
                        <img
                          loading="lazy"
                          src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                          alt="Button Arrow"
                          className="button-arrow _02 w-variant-1260cd70-ddde-4709-e279-7e0d4cc07720"
                        />
                      </div>
                      <div className="button-overlay">
                        <div className="button-bg w-variant-1260cd70-ddde-4709-e279-7e0d4cc07720 _01"></div>
                        <div className="button-bg w-variant-1260cd70-ddde-4709-e279-7e0d4cc07720 _02"></div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="cta-line">
              <div
                data-wf--bg-line--variant="padding-off"
                className="bg-line-wrap w-variant-1476b59b-b5a9-0632-cf2b-c01df5f3f823"
              >
                <div className="bg-line _01"></div>
                <div className="bg-line"></div>
                <div className="bg-line"></div>
                <div className="bg-line"></div>
              </div>
            </div>
            <div className="cta-bg"></div>
          </section>
          <section
            data-wf--footer--variant="varsion-02"
            className="section footer w-variant-c59e26a0-79ee-2f16-f25a-201bfe5d720c"
          >
            <div className="w-layout-blockcontainer container w-container">
              <div className="footer-wrapper">
                <div data-scroll="fade" className="footer-left">
                  <div className="footer-left-split">
                    <Link to={"/"} className="footer-logo-link w-inline-block">
                      <img
                        loading="lazy"
                        src="/images/69e9b93cf8a91520d468767d_Astrox_C2_AE.dddf1.svg"
                        alt="Footer Logo "
                        className="footer-logo"
                      />
                    </Link>
                    <p className="text-regular is-white-70">
                      By providing your email, you agree to receive news,
                      offers, and updates from Astrox related to our services.
                      You can unsubscribe at any time.
                    </p>
                    <div className="footer-social-wrap">
                      <a
                        data-wf--footer-social-item--variant="base"
                        href="https://x.com/"
                        target="_blank"
                        className="footer-social-link w-inline-block"
                      >
                        <img
                          loading="lazy"
                          src="/images/69e9ba219c0a7f14b4578b96_twitter-x.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v2"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e9ba219c0a7f14b4578b96_twitter-x.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v1"
                        />
                        <div className="footer-social-bg">
                          <div className="footer-social-bg-circle top"></div>
                          <div className="footer-social-bg-circle botom"></div>
                        </div>
                      </a>
                      <a
                        data-wf--footer-social-item--variant="base"
                        href="https://www.instagram.com/"
                        target="_blank"
                        className="footer-social-link w-inline-block"
                      >
                        <img
                          loading="lazy"
                          src="/images/69e9bcc8182c2ccbc70dfaa1_instagram.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v2"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e9bcc8182c2ccbc70dfaa1_instagram.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v1"
                        />
                        <div className="footer-social-bg">
                          <div className="footer-social-bg-circle top"></div>
                          <div className="footer-social-bg-circle botom"></div>
                        </div>
                      </a>
                      <a
                        data-wf--footer-social-item--variant="base"
                        href="https://dribbble.com/"
                        target="_blank"
                        className="footer-social-link w-inline-block"
                      >
                        <img
                          loading="lazy"
                          src="/images/69e9bcc8619ef9debe5a4bdb_dribbble.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v2"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e9bcc8619ef9debe5a4bdb_dribbble.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v1"
                        />
                        <div className="footer-social-bg">
                          <div className="footer-social-bg-circle top"></div>
                          <div className="footer-social-bg-circle botom"></div>
                        </div>
                      </a>
                      <a
                        data-wf--footer-social-item--variant="base"
                        href="https://github.com/"
                        target="_blank"
                        className="footer-social-link w-inline-block"
                      >
                        <img
                          loading="lazy"
                          src="/images/69e9bce6d29d54b089a4b9a3_github.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v2"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e9bce6d29d54b089a4b9a3_github.dddf1.svg"
                          alt="Footer Social Icon "
                          className="footer-social-icon v1"
                        />
                        <div className="footer-social-bg">
                          <div className="footer-social-bg-circle top"></div>
                          <div className="footer-social-bg-circle botom"></div>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="footer-left-split">
                    <div className="label">Newsletter</div>
                    <div className="footer-form-wrap">
                      <div className="footer-form-block w-form">
                        <form
                          id="wf-form-footer-Email-field"
                          name="wf-form-footer-Email-field"
                          data-name="footer-Email-field"
                          method="get"
                          className="footer-form"
                          data-wf-page-id="69e614e71c223e791e57b458"
                          data-wf-element-id="880e3467-4a4c-6284-89b2-394a9d9e945c"
                        >
                          <div className="footer-form-inner">
                            <input
                              className="footer-form-field w-input"
                              maxLength={256}
                              name="Your-email-address"
                              data-name="Your email address"
                              aria-label="your-email-address"
                              placeholder="Your email address"
                              type="email"
                              id="Your-email-address"
                              required
                            />
                            <input
                              type="submit"
                              data-wait=""
                              className="footer-form-button w-button"
                              defaultValue=""
                            />
                          </div>
                        </form>
                        <div className="success-message w-form-done">
                          <div>
                            Thank you! Your submission has been received!
                          </div>
                        </div>
                        <div className="error-message w-form-fail">
                          <div>
                            Oops! Something went wrong while submitting the
                            form.
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="footer-form-text">
                      By subscribing, you&rsquo;re accept our{" "}
                      <Link
                        to={"/privacy-policy"}
                        className="footer-form-text-link"
                      >
                        policy
                      </Link>
                    </div>
                  </div>
                </div>
                <div data-scroll="fade" className="footer-right">
                  <div className="footer-right-split">
                    <div className="footer-menu-wrapper">
                      <div className="label">home</div>
                      <div className="footer-menu-wrap">
                        <Link
                          to={"/"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Home V1</div>
                          <div className="footer-menu-text _02">Home V1</div>
                        </Link>
                        <Link
                          to={"/home-v2"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Home V2</div>
                          <div className="footer-menu-text _02">Home V2</div>
                        </Link>
                        <Link
                          to={"/about"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          aria-current="page"
                          className="footer-menu-item w-inline-block w--current"
                        >
                          <div className="footer-menu-text _01">About</div>
                          <div className="footer-menu-text _02">About</div>
                        </Link>
                        <Link
                          to={"/services"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Services</div>
                          <div className="footer-menu-text _02">Services</div>
                        </Link>
                        <Link
                          to={"/projects"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Project</div>
                          <div className="footer-menu-text _02">Project</div>
                        </Link>
                        <Link
                          to={"/blog"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Blogs</div>
                          <div className="footer-menu-text _02">Blogs</div>
                        </Link>
                        <Link
                          to={"/contact"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Contact</div>
                          <div className="footer-menu-text _02">Contact</div>
                        </Link>
                        <Link
                          to={"/pricing"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Pricing</div>
                          <div className="footer-menu-text _02">Pricing</div>
                        </Link>
                        <Link
                          to={"/career"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Career</div>
                          <div className="footer-menu-text _02">Career</div>
                        </Link>
                      </div>
                    </div>
                    <div className="footer-menu-wrapper">
                      <div className="label">INQUIRY</div>
                      <div className="footer-menu-wrap">
                        <Link
                          to={"/product/starter-plan"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            Pricing Details
                          </div>
                          <div className="footer-menu-text _02">
                            Pricing Details
                          </div>
                        </Link>
                        <Link
                          to={"/career/lead-visual-designer"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            Career Details
                          </div>
                          <div className="footer-menu-text _02">
                            Career Details
                          </div>
                        </Link>
                        <Link
                          to={"/projects/live-qora"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            Project Details
                          </div>
                          <div className="footer-menu-text _02">
                            Project Details
                          </div>
                        </Link>
                        <Link
                          to={
                            "/blogs/creative-chaos-shaping-imagination-into-tangible-results"
                          }
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            Blog Details
                          </div>
                          <div className="footer-menu-text _02">
                            Blog Details
                          </div>
                        </Link>
                        <Link
                          to={"/services/seo-marketing"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            Service Details
                          </div>
                          <div className="footer-menu-text _02">
                            Service Details
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="footer-right-split right">
                    <div className="footer-menu-wrapper">
                      <div className="label">LOCATION</div>
                      <div className="footer-menu-wrap">
                        <a
                          href="https://maps.app.goo.gl/VchH5MvZtLsFbHgU7"
                          target="_blank"
                          className="footer-menu-item-link"
                        >
                          447 Broadway 2nd Fl, Suite911 New York, NY 10013
                        </a>
                      </div>
                    </div>
                    <div
                      id="w-node-_880e3467-4a4c-6284-89b2-394a9d9e9493-9d9e9449"
                      className="footer-menu-wrapper w-variant-c59e26a0-79ee-2f16-f25a-201bfe5d720c"
                    >
                      <div className="label">contact</div>
                      <div className="footer-menu-wrap">
                        <a
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          href="mailto:hello@astroxstudio.com?subject=contact-us"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            hello@astroxstudio.com
                          </div>
                          <div className="footer-menu-text _02">
                            hello@astroxstudio.com
                          </div>
                        </a>
                        <a
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          href="tel:+1202-555-0143"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            +1 202-555-0143
                          </div>
                          <div className="footer-menu-text _02">
                            +1 202-555-0143
                          </div>
                        </a>
                      </div>
                    </div>
                    <div
                      id="w-node-_880e3467-4a4c-6284-89b2-394a9d9e949b-9d9e9449"
                      className="footer-menu-wrapper responsive-first"
                    >
                      <div className="label">utility page</div>
                      <div className="footer-menu-wrap">
                        <Link
                          to={"/utility-pages/license"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">License</div>
                          <div className="footer-menu-text _02">License</div>
                        </Link>
                        <Link
                          to={"/utility-pages/style-guide"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">
                            Style Guide
                          </div>
                          <div className="footer-menu-text _02">
                            Style Guide
                          </div>
                        </Link>
                        <Link
                          to={"/401"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Password</div>
                          <div className="footer-menu-text _02">Password</div>
                        </Link>
                        <Link
                          to={"/404"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Error</div>
                          <div className="footer-menu-text _02">Error</div>
                        </Link>
                        <Link
                          to={"/utility-pages/changelog"}
                          data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"
                          data-wf-variant-state="base"
                          className="footer-menu-item w-inline-block"
                        >
                          <div className="footer-menu-text _01">Changelog</div>
                          <div className="footer-menu-text _02">Changelog</div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="footer-copyright">
                <div className="footer-copyright-text">
                  &copy; Copyright 2026{" "}
                  <Link to={"/"} className="footer-copyright-link">
                    Astrox
                  </Link>{" "}
                  | Design &amp; Developed By &nbsp;
                  <a
                    href="https://www.ninetyflow.com/"
                    target="_blank"
                    className="footer-copyright-link"
                  >
                    Ninetyflow
                  </a>{" "}
                  -{" "}
                  <Link
                    to={"/utility-pages/license"}
                    className="footer-copyright-link"
                  >
                    License
                  </Link>
                </div>
              </div>
            </div>
            <div className="footer-line w-variant-c59e26a0-79ee-2f16-f25a-201bfe5d720c"></div>
          </section>
        </div>
      </div>{" "}
      <link rel="stylesheet" href="/css/lenis.b3a60.css" />{" "}
    </>
  );
}
