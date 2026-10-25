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
  { src: "/js/site.a2115f16.f49a12d13212ad69.040cc.js" },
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

export default function CareerPage() {
  return (
    <>
      <PageHead
        title={"Career - Astrox Ecommerce website template"}
        bodyClass={""}
        meta={[
          { charSet: "utf-8" },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "description",
          },
          {
            content: "Career - Astrox Ecommerce website template",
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
            content: "Career - Astrox Ecommerce website template",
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
          "/css/astrox-studio.site.69e614e71c223e791e57b45d.a819d3ecc.opt.min.f939b.css",
        ]}
        headStyles={[
          'html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-divider), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-divider), [data-scroll="fade"], [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"]:is(.nav-menu-text._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"] :is(.nav-menu-text._02), :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.top, :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.botom, [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"]:is(.footer-menu-text._02), [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"] :is(.footer-menu-text._02), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"]:is(.title-xxl), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"] :is(.title-xxl), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"]:is([ large-title-02 ]), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"] :is([ large-title-02 ]), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-box), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-box), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-line), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-line), [ faq-item ] [ faq-panel ], [ faq-item ] [ faq-arrow-02 ], [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"]:is(.team-info), [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"] :is(.team-info), [ plan-02 ], [ plan-04 ], [ plan-06 ]) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"]:is(.expertise-item-img), [data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"] :is(.expertise-item-img)) {visibility: hidden !important;}}}',
          ".w-site-badge{display:none!important}",
        ]}
        jsonLd={[
          '{\n  "@context": "https://schema.org",\n  "@type": "WebPage",\n  "name": "Career at Astrox",\n  "description": "Join Astrox\'s creative team in Berlin. Explore career opportunities with benefits including remote work, health allowance, performance bonuses, and mentorship programs.",\n  "url": "/career",\n  "inLanguage": "en",\n  "about": {\n    "@type": "Organization",\n    "name": "Astrox",\n    "description": "Modern creative studio based in Berlin, Germany",\n    "address": {\n      "@type": "PostalAddress",\n      "addressLocality": "Berlin",\n      "addressCountry": "DE"\n    }\n  },\n  "mainEntity": {\n    "@type": "ItemList",\n    "name": "Open Positions at Astrox",\n    "itemListElement": [\n      {\n        "@type": "JobPosting",\n        "position": 1,\n        "title": "Lead Visual Designer",\n        "description": "Full-time in-house position for Lead Visual Designer at Astrox studio in Berlin, Germany.",\n        "employmentType": "FULL_TIME",\n        "jobLocationType": "ONSITE",\n        "hiringOrganization": {\n          "@type": "Organization",\n          "name": "Astrox",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "jobLocation": {\n          "@type": "Place",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "url": "/career/lead-visual-designer"\n      },\n      {\n        "@type": "JobPosting",\n        "position": 2,\n        "title": "Creative Director",\n        "description": "Full-time in-house position for Creative Director at Astrox studio in Berlin, Germany.",\n        "employmentType": "FULL_TIME",\n        "jobLocationType": "ONSITE",\n        "hiringOrganization": {\n          "@type": "Organization",\n          "name": "Astrox",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "jobLocation": {\n          "@type": "Place",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "url": "/career/creative-director"\n      },\n      {\n        "@type": "JobPosting",\n        "position": 3,\n        "title": "UI/UX Designer",\n        "description": "Full-time in-house position for UI/UX Designer at Astrox studio in Berlin, Germany.",\n        "employmentType": "FULL_TIME",\n        "jobLocationType": "ONSITE",\n        "hiringOrganization": {\n          "@type": "Organization",\n          "name": "Astrox",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "jobLocation": {\n          "@type": "Place",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "url": "/career/ui-ux-designer"\n      },\n      {\n        "@type": "JobPosting",\n        "position": 4,\n        "title": "Developer",\n        "description": "Full-time in-house position for Developer at Astrox studio in Berlin, Germany.",\n        "employmentType": "FULL_TIME",\n        "jobLocationType": "ONSITE",\n        "hiringOrganization": {\n          "@type": "Organization",\n          "name": "Astrox",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "jobLocation": {\n          "@type": "Place",\n          "address": {\n            "@type": "PostalAddress",\n            "addressLocality": "Berlin",\n            "addressCountry": "DE"\n          }\n        },\n        "url": "/career/site-developer"\n      }\n    ]\n  }\n}',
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
                className="nav-menu-item w-inline-block"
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
                    className="menu-item w-inline-block"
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
        <section className="section career-top-banner">
          <div className="w-layout-blockcontainer container w-container">
            <div
              data-scroll="fade"
              data-wf--banner-head--variant="base"
              className="banner"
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
                career&#8232;at astrox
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
            <div data-scroll="fade" className="career-banner">
              <div
                id="w-node-_71b81683-61d6-9c4a-5c76-b5083c7a44d4-1e57b45d"
                className="career-banner-split"
              >
                <div className="img-wrap full-width-height-13">
                  <img
                    box-img=""
                    className="main-img full-width-height-14"
                    src="/images/69f0d565aa4264e21c53b7f6_Career_20Banner_20Img_2001.dddf1.webp"
                    alt="Astrox Img"
                    sizes="100vw"
                    loading="lazy"
                    srcSet="/images/69f0d565aa4264e21c53b7f6_Career_20Banner_20Img_2001-p-500.dddf1.webp 500w, /images/69f0d565aa4264e21c53b7f6_Career_20Banner_20Img_2001-p-800.dddf1.webp 800w, /images/69f0d565aa4264e21c53b7f6_Career_20Banner_20Img_2001-p-1080.dddf1.webp 1080w, /images/69f0d565aa4264e21c53b7f6_Career_20Banner_20Img_2001.dddf1.webp 2040w"
                  />
                </div>
              </div>
              <div
                id="w-node-_22a0af19-21c3-8d82-03c4-3a0e565d2293-1e57b45d"
                className="career-banner-split flex-v"
              >
                <div className="img-wrap varsion-02 responsive-off">
                  <img
                    box-img=""
                    className="main-img varsion-3"
                    src="/images/69f0d5aa76266ce1069e52dc_Career_20Banner_20Img_2002.dddf1.webp"
                    alt="Astrox Img"
                    sizes="100vw"
                    loading="lazy"
                    srcSet="/images/69f0d5aa76266ce1069e52dc_Career_20Banner_20Img_2002-p-500.dddf1.webp 500w, /images/69f0d5aa76266ce1069e52dc_Career_20Banner_20Img_2002-p-800.dddf1.webp 800w, /images/69f0d5aa76266ce1069e52dc_Career_20Banner_20Img_2002.dddf1.webp 990w"
                  />
                </div>
                <div
                  data-wf--intro-team--variant="variants-03"
                  className="intro-team-wrapper w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41"
                >
                  <div className="intro-team-wrap">
                    <div className="intro-team-img-wrap">
                      <img
                        loading="lazy"
                        src="/images/69e67b186d7148edc94d64f1_Hero_20V1_20Team_20Img.dddf1.webp"
                        alt="Hero V1 Team Img"
                        className="intro-team-img w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41 _01"
                      />
                      <img
                        loading="lazy"
                        src="/images/69e67b18931f34a034bc5d6e_Hero_20V1_20Team_20Img-1.dddf1.webp"
                        alt="Hero V1 Team Img"
                        className="intro-team-img w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41"
                      />
                      <img
                        loading="lazy"
                        src="/images/69e67b18aefdf1989dde8561_Hero_20V1_20Team_20Img-2.dddf1.webp"
                        alt="Hero V1 Team Img"
                        className="intro-team-img w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41"
                      />
                      <img
                        loading="lazy"
                        src="/images/69e67b18400f62a7e3e456f6_Hero_20V1_20Team_20Img-3.dddf1.webp"
                        alt="Hero V1 Team Img"
                        className="intro-team-img w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41"
                      />
                    </div>
                    <div className="intro-team-text-wrap">
                      <div className="intro-team-text _01 w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41">
                        Team
                      </div>
                      <div className="intro-team-text _02 w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41">
                        #creative squad
                      </div>
                    </div>
                  </div>
                  <div className="intro-team-content">
                    <p className="intro-team-details w-variant-95351bcd-9200-ea0d-61b5-ad1e453bdf41">
                      Joining Astrox means becoming part of a collaborative
                      environment where creativity, learning, and growth are
                      encouraged.
                    </p>
                    <Link
                      to={"/contact"}
                      data-wf--button--variant="primary-full"
                      data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                      data-wf-variant-state="d47b8bd1-8355-66ea-e903-4c28b882c5cf"
                      className="button w-variant-d47b8bd1-8355-66ea-e903-4c28b882c5cf w-inline-block"
                    >
                      <div className="button-inner">
                        <div className="button-text _01">Became A Member</div>
                        <div className="button-text _02">Became A Member</div>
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
              <div className="career-banner-split responsive-off">
                <div className="img-wrap full-width-height">
                  <img
                    box-img=""
                    className="career-banner-img"
                    src="/images/69f0d75a4ffedce513f39e51_Career_20Banner_20Img.dddf1.webp"
                    alt="Astrox Img"
                    sizes="100vw"
                    loading="lazy"
                    srcSet="/images/69f0d75a4ffedce513f39e51_Career_20Banner_20Img-p-500.dddf1.webp 500w, /images/69f0d75a4ffedce513f39e51_Career_20Banner_20Img.dddf1.webp 660w"
                  />
                  <div className="img-overlay full-width-height-3">
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                    <div
                      img-overlay=""
                      className="img-overlay-box full-width-height-12"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section expertise">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="expertise-head">
              <div
                data-wf--sub-title--variant="black"
                className="sub-title-wrap"
              >
                <div className="sub-title-inner">
                  <div className="sub-title-dot"></div>
                  <div className="sub-title-text">Our Expertise</div>
                </div>
              </div>
            </div>
            <div data-scroll="fade" className="expertise-wrapper flex-v">
              <div className="expertise-cl-wrap w-dyn-list">
                <div role="list" className="expertise-cl flex w-dyn-items">
                  <div role="listitem" className="expertise-cl-item w-dyn-item">
                    <Link
                      to={"/services/seo-marketing"}
                      data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"
                      data-wf-variant-state="base"
                      className="expertise-item w-inline-block"
                    >
                      <div className="expertise-item-left">
                        <h2 className="expertise-item-title">SEO Marketing</h2>
                      </div>
                      <div className="expertise-item-right">
                        <div className="expertise-item-text">Meta AI</div>
                        <div className="expertise-item-text">2019</div>
                      </div>
                      <div
                        id="w-node-b089f996-7e16-59db-f051-645d5b36a99b-5b36a997"
                        className="expertise-item-img"
                      >
                        <img
                          loading="lazy"
                          src="/images/69f20e5194f424ea14c9ac9d_services_20thumbnail.52651.webp"
                          alt="Expertise Img"
                          sizes="100vw"
                          srcSet="/images/69f20e5194f424ea14c9ac9d_services_20thumbnail-p-500.52651.webp 500w, /images/69f20e5194f424ea14c9ac9d_services_20thumbnail-p-800.52651.webp 800w, /images/69f20e5194f424ea14c9ac9d_services_20thumbnail.52651.webp 990w"
                          className="expertise-img"
                        />
                      </div>
                    </Link>
                  </div>
                  <div role="listitem" className="expertise-cl-item w-dyn-item">
                    <Link
                      to={"/services/ui-ux-design"}
                      data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"
                      data-wf-variant-state="base"
                      className="expertise-item w-inline-block"
                    >
                      <div className="expertise-item-left">
                        <h2 className="expertise-item-title">UI/UX Design</h2>
                      </div>
                      <div className="expertise-item-right">
                        <div className="expertise-item-text">IBM</div>
                        <div className="expertise-item-text">2021</div>
                      </div>
                      <div
                        id="w-node-b089f996-7e16-59db-f051-645d5b36a99b-5b36a997"
                        className="expertise-item-img"
                      >
                        <img
                          loading="lazy"
                          src="/images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1.52651.png"
                          alt="Expertise Img"
                          sizes="100vw"
                          srcSet="/images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1-p-500.52651.png 500w, /images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1-p-800.52651.png 800w, /images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1.52651.png 990w"
                          className="expertise-img"
                        />
                      </div>
                    </Link>
                  </div>
                  <div role="listitem" className="expertise-cl-item w-dyn-item">
                    <Link
                      to={"/services/branding-and-strategy"}
                      data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"
                      data-wf-variant-state="base"
                      className="expertise-item w-inline-block"
                    >
                      <div className="expertise-item-left">
                        <h2 className="expertise-item-title">
                          Branding and Strategy
                        </h2>
                      </div>
                      <div className="expertise-item-right">
                        <div className="expertise-item-text">Google Inc</div>
                        <div className="expertise-item-text">2022</div>
                      </div>
                      <div
                        id="w-node-b089f996-7e16-59db-f051-645d5b36a99b-5b36a997"
                        className="expertise-item-img"
                      >
                        <img
                          loading="lazy"
                          src="/images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp"
                          alt="Expertise Img"
                          sizes="100vw"
                          srcSet="/images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail-p-500.52651.webp 500w, /images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp 660w"
                          className="expertise-img"
                        />
                      </div>
                    </Link>
                  </div>
                  <div role="listitem" className="expertise-cl-item w-dyn-item">
                    <Link
                      to={"/services/content-marketing"}
                      data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"
                      data-wf-variant-state="base"
                      className="expertise-item w-inline-block"
                    >
                      <div className="expertise-item-left">
                        <h2 className="expertise-item-title">
                          Content Marketing
                        </h2>
                      </div>
                      <div className="expertise-item-right">
                        <div className="expertise-item-text">Spotify</div>
                        <div className="expertise-item-text">Spotify</div>
                      </div>
                      <div
                        id="w-node-b089f996-7e16-59db-f051-645d5b36a99b-5b36a997"
                        className="expertise-item-img"
                      >
                        <img
                          loading="lazy"
                          src="/images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_.52651.webp"
                          alt="Expertise Img"
                          sizes="100vw"
                          srcSet="/images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_-p-500.52651.webp 500w, /images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_.52651.webp 660w"
                          className="expertise-img"
                        />
                      </div>
                    </Link>
                  </div>
                  <div role="listitem" className="expertise-cl-item w-dyn-item">
                    <Link
                      to={"/services/art-direct"}
                      data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"
                      data-wf-variant-state="base"
                      className="expertise-item w-inline-block"
                    >
                      <div className="expertise-item-left">
                        <h2 className="expertise-item-title">Art Direct</h2>
                      </div>
                      <div className="expertise-item-right">
                        <div className="expertise-item-text">Adobe</div>
                        <div className="expertise-item-text">Adobe</div>
                      </div>
                      <div
                        id="w-node-b089f996-7e16-59db-f051-645d5b36a99b-5b36a997"
                        className="expertise-item-img"
                      >
                        <img
                          loading="lazy"
                          src="/images/69f20d05851cd85c43c63032_services_20thumbnail-4.52651.webp"
                          alt="Expertise Img"
                          sizes="100vw"
                          srcSet="/images/69f20d05851cd85c43c63032_services_20thumbnail-4-p-500.52651.webp 500w, /images/69f20d05851cd85c43c63032_services_20thumbnail-4-p-800.52651.webp 800w, /images/69f20d05851cd85c43c63032_services_20thumbnail-4.52651.webp 990w"
                          className="expertise-img"
                        />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section benefits">
          <div className="w-layout-blockcontainer container w-container">
            <div className="benefits-wrapper">
              <div data-scroll="fade" className="section-title-wrapper">
                <div className="section-title-left">
                  <div
                    data-wf--sub-title--variant="white"
                    className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                  >
                    <div className="sub-title-inner">
                      <div className="sub-title-dot"></div>
                      <div className="sub-title-text">projects</div>
                    </div>
                  </div>
                  <h2 className="title-xxl is-white">Career Benefits</h2>
                </div>
                <div className="section-title-right">
                  <div className="label is-white">&copy;2020 - 2026 (64)</div>
                </div>
              </div>
              <div data-scroll="fade" className="benefits-item-wrap">
                <div
                  data-wf--benefits-item--variant="varsion-01"
                  className="benefits-item"
                >
                  <div className="benefits-item-head">
                    <div className="benefits-item-title">
                      Health &amp; Wellness Allowance
                    </div>
                    <div className="benefits-item-label">/001</div>
                  </div>
                  <div className="benefits-item-bottom">
                    <div className="text-regular is-white-70">
                      We prioritize your health and your family's. Our medical
                      allowance never leaves you alone at your worst time.
                    </div>
                  </div>
                </div>
                <div className="benefits-blank"></div>
                <div
                  data-wf--benefits-item--variant="varsion-01"
                  className="benefits-item"
                >
                  <div className="benefits-item-head">
                    <div className="benefits-item-title">
                      Remote Work = Freedom
                    </div>
                    <div className="benefits-item-label">/002</div>
                  </div>
                  <div className="benefits-item-bottom">
                    <div className="text-regular is-white-70">
                      Stop being worried about missing your bus to the office,
                      we&rsquo;ve been remote since day one.
                    </div>
                  </div>
                </div>
                <div
                  data-wf--benefits-item--variant="varsion-01"
                  className="benefits-item"
                >
                  <div className="benefits-item-head">
                    <div className="benefits-item-title">
                      Performance Bonuses
                    </div>
                    <div className="benefits-item-label">/003</div>
                  </div>
                  <div className="benefits-item-bottom">
                    <div className="text-regular is-white-70">
                      Your hard work never goes unnoticed at Astrox. You'll earn
                      bonuses for outstanding contributions.
                    </div>
                  </div>
                </div>
                <div
                  data-wf--benefits-item--variant="varsion-02"
                  className="benefits-item w-variant-72ea4ff4-9a12-7c82-695c-01102f982002"
                >
                  <div className="benefits-item-head">
                    <div className="benefits-item-title">
                      Device &amp; Internet Allowance
                    </div>
                    <div className="benefits-item-label">/004 </div>
                  </div>
                  <div className="benefits-item-bottom">
                    <div className="text-regular is-white-70">
                      We helps employees stay productive with financial support
                      for their devices and internet needs.
                    </div>
                  </div>
                </div>
                <div
                  data-wf--benefits-item--variant="varsion-02"
                  className="benefits-item w-variant-72ea4ff4-9a12-7c82-695c-01102f982002"
                >
                  <div className="benefits-item-head">
                    <div className="benefits-item-title">
                      Generous Leave Benefits
                    </div>
                    <div className="benefits-item-label">/005 </div>
                  </div>
                  <div className="benefits-item-bottom">
                    <div className="text-regular is-white-70">
                      Annual breaks, sick days, and marriage leaves, our leave
                      policies always let you balance your life.
                    </div>
                  </div>
                </div>
                <div className="benefits-blank"></div>
                <div
                  data-wf--benefits-item--variant="varsion-02"
                  className="benefits-item w-variant-72ea4ff4-9a12-7c82-695c-01102f982002"
                >
                  <div className="benefits-item-head">
                    <div className="benefits-item-title">
                      Mentorship &amp; Personal Growth
                    </div>
                    <div className="benefits-item-label">/006 </div>
                  </div>
                  <div className="benefits-item-bottom">
                    <div className="text-regular is-white-70">
                      Instead of being the Boss, we prefer to be your mentors.
                      We help you bring out your potential through expert
                      guidance.
                    </div>
                  </div>
                </div>
              </div>
              <div className="benefits-line-wrap">
                <div className="benefits-line _01"></div>
                <div className="benefits-line _02"></div>
                <div className="benefits-line _03"></div>
                <div className="benefits-line _04"></div>
              </div>
            </div>
          </div>
        </section>
        <section className="section career">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="career-head">
              <div className="career-head-left">
                <div
                  data-wf--sub-title--variant="black"
                  className="sub-title-wrap"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">Open positions</div>
                  </div>
                </div>
              </div>
              <div className="career-head-right">
                <div className="career-head-title-wrap">
                  <h2 className="title-xl">Appearance for something bigger.</h2>
                </div>
                <div className="career-head-text-wrap">
                  <div className="label">since 2020</div>
                </div>
              </div>
            </div>
            <div className="career-wrap">
              <div className="carrer-cl-wrap w-dyn-list">
                <div role="list" className="carrer-cl flex w-dyn-items">
                  <div
                    data-scroll="fade"
                    role="listitem"
                    className="carrer-cl-item w-dyn-item"
                  >
                    <div className="career-item">
                      <div className="career-item-left">
                        <a href="#" className="career-item-title">
                          Lead Visual Designer
                        </a>
                        <div className="career-item-info">
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0eea75ec312e120ef56a7_Career_20Item_20Info_20Icon.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">Berlin, Germany</div>
                          </div>
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0ef10bf3342d3827fd6f6_Career_20Info_20Icon_20_1_.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">
                              In House &middot; Full Time
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="career-item-right">
                        <Link
                          to={"/career/lead-visual-designer"}
                          career-btn=""
                          className="career-button w-inline-block"
                        >
                          <div>View Details</div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div
                    data-scroll="fade"
                    role="listitem"
                    className="carrer-cl-item w-dyn-item"
                  >
                    <div className="career-item">
                      <div className="career-item-left">
                        <a href="#" className="career-item-title">
                          Creative Director
                        </a>
                        <div className="career-item-info">
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0eea75ec312e120ef56a7_Career_20Item_20Info_20Icon.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">Berlin, Germany</div>
                          </div>
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0ef10bf3342d3827fd6f6_Career_20Info_20Icon_20_1_.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">
                              In House &middot; Full Time
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="career-item-right">
                        <Link
                          to={"/career"}
                          career-btn=""
                          className="career-button w-inline-block"
                        >
                          <div>View Details</div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div
                    data-scroll="fade"
                    role="listitem"
                    className="carrer-cl-item w-dyn-item"
                  >
                    <div className="career-item">
                      <div className="career-item-left">
                        <a href="#" className="career-item-title">
                          UI/UX Designer
                        </a>
                        <div className="career-item-info">
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0eea75ec312e120ef56a7_Career_20Item_20Info_20Icon.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">Berlin, Germany</div>
                          </div>
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0ef10bf3342d3827fd6f6_Career_20Info_20Icon_20_1_.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">
                              In House &middot; Full Time
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="career-item-right">
                        <Link
                          to={"/career"}
                          career-btn=""
                          className="career-button w-inline-block"
                        >
                          <div>View Details</div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div
                    data-scroll="fade"
                    role="listitem"
                    className="carrer-cl-item w-dyn-item"
                  >
                    <div className="career-item">
                      <div className="career-item-left">
                        <a href="#" className="career-item-title">
                          Developer
                        </a>
                        <div className="career-item-info">
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0eea75ec312e120ef56a7_Career_20Item_20Info_20Icon.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">Berlin, Germany</div>
                          </div>
                          <div className="career-info-item">
                            <img
                              loading="lazy"
                              src="/images/69f0ef10bf3342d3827fd6f6_Career_20Info_20Icon_20_1_.dddf1.svg"
                              alt="Career Item Info Icon"
                              className="career-item-info-icon"
                            />
                            <div className="label">
                              In House &middot; Full Time
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="career-item-right">
                        <Link
                          to={"/career"}
                          career-btn=""
                          className="career-button w-inline-block"
                        >
                          <div>View Details</div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-wf--ticker-v2--variant="base" className="ticker">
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
                          data-wf-page-id="69e614e71c223e791e57b45d"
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
                          className="footer-menu-item w-inline-block"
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
                          aria-current="page"
                          className="footer-menu-item w-inline-block w--current"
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
