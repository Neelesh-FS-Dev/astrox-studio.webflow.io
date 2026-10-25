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
  { src: "/js/site.8b626bac.3d705bbf56983928.040cc.js" },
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

export default function HomeV2Page() {
  return (
    <>
      <PageHead
        title={"Home-v2 - Astrox Ecommerce website template"}
        bodyClass={""}
        meta={[
          { charSet: "utf-8" },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "description",
          },
          {
            content: "Home-v2 - Astrox Ecommerce website template",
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
            content: "Home-v2 - Astrox Ecommerce website template",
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
          "/css/astrox-studio.site.69e614e71c223e791e57b457.9f5b17bb6.opt.min.f939b.css",
        ]}
        headStyles={[
          'html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-divider), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-divider), [data-scroll="fade"], [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"]:is(.nav-menu-text._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"] :is(.nav-menu-text._02), :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.top, :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.botom, [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"]:is(.footer-menu-text._02), [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"] :is(.footer-menu-text._02), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"]:is(.title-xxl), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"] :is(.title-xxl), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"]:is([ large-title-02 ]), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"] :is([ large-title-02 ]), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-box), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-box), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-line), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-line), [ faq-item ] [ faq-panel ], [ faq-item ] [ faq-arrow-02 ], [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"]:is(.team-info), [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"] :is(.team-info), [ plan-02 ], [ plan-04 ], [ plan-06 ], .title-xxl.capitalize-none, .hero-v2-head-right, .hero-bottom-split, :is(.choose-slider-arrow, .choose-slider-arrow) .choose-slider-arrow-icon._02) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"]:is(.expertise-item-img), [data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"] :is(.expertise-item-img), :is(.services-v2-item, .services-v2-item) .label.is-white, :is(.services-v2-item, .services-v2-item) .services-v2-item-title, :is(.services-v2-item, .services-v2-item) .services-v2-item-button, :is(.services-v2-item, .services-v2-item) .services-v2-item-content, :is(.services-v2-item, .services-v2-item) .services-v2-thumbnail, .section.hero-v2 .hero-overlay._02, .section.hero-v2 .hero-overlay._03, .section.hero-v2 .hero-overlay._04) {visibility: hidden !important;}}}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.process-content [process-card-number="02"], .process-content [process-card-number="03"]) {visibility: hidden !important;}}}}',
          ".w-site-badge{display:none!important}",
        ]}
        jsonLd={[
          '{\n  "@context": "https://schema.org",\n  "@type": "WebPage",\n  "name": "Home-v2 - Astrox Ecommerce website template",\n  "description": "Astrox is a modern, sleek Astrox template for agencies, portfolios, startups, and professionals with responsive design and smooth user experience.",\n  "url": "/home-v2",\n  "inLanguage": "en",\n  "about": {\n    "@type": "Organization",\n    "name": "Astrox Studio",\n    "description": "Full-service marketing studio that loves making beautiful websites and premium products. We\'re really good at creating brands, designing cool stuff, and making things work right.",\n    "url": "/home-v2",\n    "logo": {\n      "@type": "ImageObject",\n      "url": "https://cdn.prod.website-files.com/69e614e71c223e791e57b46e/69f47d327507e6f3c0b7448e_Astrox%C2%AE%20(1).svg"\n    },\n    "slogan": "Shaping the Next Generation of Brand",\n    "address": {\n      "@type": "PostalAddress",\n      "streetAddress": "447 Broadway 2nd Fl, Suite911",\n      "addressLocality": "New York",\n      "addressRegion": "NY",\n      "postalCode": "10013",\n      "addressCountry": "US"\n    },\n    "email": "hello@astroxstudio.com",\n    "telephone": "+1 202-555-0143",\n    "sameAs": [\n      "https://twitter.com/astroxstudio",\n      "https://instagram.com/astroxstudio",\n      "https://dribbble.com/astroxstudio",\n      "https://github.com/astroxstudio"\n    ],\n    "member": [\n      {\n        "@type": "Person",\n        "name": "Martin Astrox",\n        "jobTitle": "CEO"\n      }\n    ],\n    "aggregateRating": {\n      "@type": "AggregateRating",\n      "ratingValue": "5",\n      "reviewCount": "4"\n    },\n    "review": [\n      {\n        "@type": "Review",\n        "author": {\n          "@type": "Person",\n          "name": "Marvin McKinney",\n          "jobTitle": "Brand Manager at novax"\n        },\n        "reviewBody": "Working with Astrox felt like partnering with a team that truly understands modern digital presence. Every detail was refined with precision, and the final result elevated our brand beyond expectations.",\n        "reviewRating": {\n          "@type": "Rating",\n          "ratingValue": "5"\n        }\n      }\n    ],\n    "makesOffer": [\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "SEO Marketing",\n          "url": "/services/seo-marketing"\n        }\n      },\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "UI/UX Design",\n          "url": "/services/ui-ux-design"\n        }\n      },\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Branding and Strategy",\n          "url": "/services/branding-and-strategy"\n        }\n      },\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Content Marketing",\n          "url": "/services/content-marketing"\n        }\n      }\n    ]\n  },\n  "mainEntity": {\n    "@type": "FAQPage",\n    "mainEntity": [\n      {\n        "@type": "Question",\n        "name": "What services do you offer?",\n        "acceptedAnswer": {\n          "@type": "Answer",\n          "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere."\n        }\n      },\n      {\n        "@type": "Question",\n        "name": "How long does a typical project take?",\n        "acceptedAnswer": {\n          "@type": "Answer",\n          "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere."\n        }\n      },\n      {\n        "@type": "Question",\n        "name": "Do you work with small businesses and startups?",\n        "acceptedAnswer": {\n          "@type": "Answer",\n          "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere."\n        }\n      },\n      {\n        "@type": "Question",\n        "name": "Will I be involved in the design process?",\n        "acceptedAnswer": {\n          "@type": "Answer",\n          "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere."\n        }\n      },\n      {\n        "@type": "Question",\n        "name": "Do you provide ongoing support after launch?",\n        "acceptedAnswer": {\n          "@type": "Answer",\n          "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere."\n        }\n      },\n      {\n        "@type": "Question",\n        "name": "Can you redesign my existing website?",\n        "acceptedAnswer": {\n          "@type": "Answer",\n          "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere."\n        }\n      },\n      {\n        "@type": "Question",\n        "name": "How do I get started?",\n        "acceptedAnswer": {\n          "@type": "Answer",\n          "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere."\n        }\n      }\n    ]\n  }\n}',
        ]}
        scripts={runtimeScripts}
      />
      <div className="page-wrapper">
        <div
          data-animation="default"
          className="navbar w-nav"
          data-wf--navbar--variant="white"
          data-easing2="ease"
          data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"
          data-easing="ease"
          data-wf-variant-state="e2688c57-b004-cf67-e563-4fc7f6ea7eb8"
          data-collapse="medium"
          role="banner"
          data-duration="400"
        >
          <div className="nav-container w-variant-e2688c57-b004-cf67-e563-4fc7f6ea7eb8">
            <div className="nav-split">
              <Link to={"/"} className="nav-logo-link w-nav-brand">
                <img
                  loading="lazy"
                  src="/images/69e626d67da1eb9710edfd71_Nav_20Logo.dddf1.svg"
                  alt="Nav Logo "
                  className="nav-logo w-variant-e2688c57-b004-cf67-e563-4fc7f6ea7eb8"
                />
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/about"}
                data-wf--nav-menu-item--variant="white"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="d23c793b-3533-fadc-f761-b372394aaaf1"
                className="nav-menu-item w-variant-d23c793b-3533-fadc-f761-b372394aaaf1 w-inline-block"
              >
                <div className="nav-menu-text _01">about</div>
                <div className="nav-menu-text _02">about</div>
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/services"}
                data-wf--nav-menu-item--variant="white"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="d23c793b-3533-fadc-f761-b372394aaaf1"
                className="nav-menu-item w-variant-d23c793b-3533-fadc-f761-b372394aaaf1 w-inline-block"
              >
                <div className="nav-menu-text _01">Services</div>
                <div className="nav-menu-text _02">Services</div>
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/projects"}
                data-wf--nav-menu-item--variant="white"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="d23c793b-3533-fadc-f761-b372394aaaf1"
                className="nav-menu-item w-variant-d23c793b-3533-fadc-f761-b372394aaaf1 w-inline-block"
              >
                <div className="nav-menu-text _01">Projects (6)</div>
                <div className="nav-menu-text _02">Projects (6)</div>
              </Link>
            </div>
            <div className="nav-split responsive-off">
              <Link
                to={"/contact"}
                data-wf--nav-menu-item--variant="white"
                data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"
                data-wf-variant-state="d23c793b-3533-fadc-f761-b372394aaaf1"
                className="nav-menu-item w-variant-d23c793b-3533-fadc-f761-b372394aaaf1 w-inline-block"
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
                    className="humbarger w-variant-e2688c57-b004-cf67-e563-4fc7f6ea7eb8"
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
                <div className="nav-humbarger-line w-variant-e2688c57-b004-cf67-e563-4fc7f6ea7eb8 _01"></div>
                <div className="nav-humbarger-line w-variant-e2688c57-b004-cf67-e563-4fc7f6ea7eb8 _02"></div>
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
                    aria-current="page"
                    className="menu-item w-inline-block w--current"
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
        <section className="section hero-v2">
          <div className="w-layout-blockcontainer container is-large position-relative w-container">
            <div className="hero-v2-wrapper">
              <div className="hero-v2-wrap">
                <div className="hero-v2-head-wrap">
                  <div className="hero-v2-head-left">
                    <h1 className="title-xxl capitalize-none">
                      Shaping the Next Generation of Brand
                    </h1>
                  </div>
                  <div className="hero-v2-head-right">
                    <div className="hero-v2-head-right-icon-wrap">
                      <img
                        src="/images/69e9d03b25a4d7cb27f8a6b4_Hero_20V2_20Head_20Right_20Icon_20Wrap.dddf1.svg"
                        loading="lazy"
                        alt="Hero V2 Head Right Icon "
                        className="hero-v2-head-right-icon"
                      />
                    </div>
                    <div className="hero-v2-head-right-details-wrap">
                      <div className="text-medium weight-m">
                        Powering bold ideas with strategy, creativity, and
                        growth.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-v2-wrap flex-h">
                <div className="hero-bottom-split">
                  <div className="hero-show-card">
                    <img
                      src="/images/69e9d2ea146479f7ea98fb43_Hero_20Show_20Card_20Img.dddf1.webp"
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                      srcSet="/images/69e9d2ea146479f7ea98fb43_Hero_20Show_20Card_20Img-p-500.dddf1.webp 500w, /images/69e9d2ea146479f7ea98fb43_Hero_20Show_20Card_20Img-p-800.dddf1.webp 800w, /images/69e9d2ea146479f7ea98fb43_Hero_20Show_20Card_20Img.dddf1.webp 1360w"
                      alt="Hero Show Card Img"
                      className="hero-show-img"
                    />
                    <div className="hero-show-info">
                      <div className="label">Showreel</div>
                      <div className="label">01:20:00</div>
                    </div>
                  </div>
                </div>
                <div className="hero-bottom-split">
                  <div
                    data-wf--intro-team--variant="variants-01"
                    className="intro-team-wrapper"
                  >
                    <div className="intro-team-wrap">
                      <div className="intro-team-img-wrap">
                        <img
                          loading="lazy"
                          src="/images/69e67b186d7148edc94d64f1_Hero_20V1_20Team_20Img.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img _01"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e67b18931f34a034bc5d6e_Hero_20V1_20Team_20Img-1.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e67b18aefdf1989dde8561_Hero_20V1_20Team_20Img-2.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img"
                        />
                        <img
                          loading="lazy"
                          src="/images/69e67b18400f62a7e3e456f6_Hero_20V1_20Team_20Img-3.dddf1.webp"
                          alt="Hero V1 Team Img"
                          className="intro-team-img"
                        />
                      </div>
                      <div className="intro-team-text-wrap">
                        <div className="intro-team-text _01">Team</div>
                        <div className="intro-team-text _02">
                          #creative squad
                        </div>
                      </div>
                    </div>
                    <div className="intro-team-content">
                      <p className="intro-team-details">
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
              <div className="hero-v1-line">
                <div className="hero-v1-border"></div>
                <div className="hero-v1-border center"></div>
                <div className="hero-v1-border"></div>
              </div>
              <div className="hero-v2-line"></div>
            </div>
          </div>
          <div className="hero-overlay-wrap">
            <div className="hero-overlay _01"></div>
            <div className="hero-overlay _02"></div>
            <div className="hero-overlay _03"></div>
            <div className="hero-overlay _04"></div>
          </div>
          <div className="hero-v2-bg-wrap">
            <div
              data-poster-url="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5dd006f15131dd9f49ed_astroxherov2_poster.0000000.jpg"
              data-video-urls="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5dd006f15131dd9f49ed_astroxherov2_mp4.mp4,https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5dd006f15131dd9f49ed_astroxherov2_webm.webm"
              data-autoplay="true"
              data-loop="true"
              data-wf-ignore="true"
              className="hero-v2-bg-video w-background-video w-background-video-atom"
            >
              <video
                id="41e413d8-5202-5647-19dd-918e9529e536-video"
                autoPlay
                loop
                style={{
                  backgroundImage:
                    'url("/images/69e614e71c223e791e57b46e_2F69fc5dd006f15131dd9f49ed_astroxherov2_poster.0000000.e782b.jpg")',
                }}
                muted
                playsInline
                data-wf-ignore="true"
                data-object-fit="cover"
              >
                <source
                  src="/assets/69e614e71c223e791e57b46e_2F69fc5dd006f15131dd9f49ed_astroxherov2_mp4.e782b.mp4"
                  data-wf-ignore="true"
                />
                <source
                  src="/assets/69e614e71c223e791e57b46e_2F69fc5dd006f15131dd9f49ed_astroxherov2_webm.e782b.webm"
                  data-wf-ignore="true"
                />
              </video>
            </div>
          </div>
        </section>
        <section className="section about-v2">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="about-v2-wrap">
              <div className="about-v2-title-wrap">
                <div
                  data-wf--sub-title--variant="black"
                  className="sub-title-wrap"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">about us</div>
                  </div>
                  <div className="sub-title-margin"></div>
                </div>
                <div data-fill="color" className="title-l is-gray-100">
                  Full-service marketing studio that loves making beautiful
                  websites and premium products. We're really good at creating
                  brands, designing cool stuff, and making things work right.
                </div>
              </div>
              <div className="about-v2-label-wrap">
                <div className="about-v2-label">
                  <img
                    loading="lazy"
                    src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                    alt="About V2 Label Icon"
                    className="about-v2-label-icon"
                  />
                  <div className="label">Strategic Planning</div>
                </div>
                <div className="about-v2-label">
                  <img
                    loading="lazy"
                    src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                    alt="About V2 Label Icon"
                    className="about-v2-label-icon"
                  />
                  <div className="label">Fast Delivery</div>
                </div>
                <div className="about-v2-label">
                  <img
                    loading="lazy"
                    src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                    alt="About V2 Label Icon"
                    className="about-v2-label-icon"
                  />
                  <div className="label">Revenue generated</div>
                </div>
                <div className="about-v2-label">
                  <img
                    loading="lazy"
                    src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                    alt="About V2 Label Icon"
                    className="about-v2-label-icon"
                  />
                  <div className="label">Transparent communication</div>
                </div>
              </div>
              <div className="about-v2-button-wrap">
                <Link
                  to={"/about"}
                  data-wf--button--variant="primary-black"
                  data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                  data-wf-variant-state="f4b6f4d5-342c-75b5-92e8-86ad24da9ec6"
                  className="button w-variant-f4b6f4d5-342c-75b5-92e8-86ad24da9ec6 w-inline-block"
                >
                  <div className="button-inner">
                    <div className="button-text _01">Learn About Us</div>
                    <div className="button-text _02">Learn About Us</div>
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
                    <div className="button-bg w-variant-f4b6f4d5-342c-75b5-92e8-86ad24da9ec6 _01"></div>
                    <div className="button-bg w-variant-f4b6f4d5-342c-75b5-92e8-86ad24da9ec6 _02"></div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="about-ticker">
            <div
              data-wf-component-id="f6deddce-b76c-15dc-bada-401ec51c200f"
              data-wf-variant-state="base"
              className="about-ticker-item"
            >
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c452eda86f9e1ed144_About_20Ticker_20Logo.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4bdb5b89358970baf_About_20Ticker_20Logo-7.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c406dd83bef4cff315_About_20Ticker_20Logo-2.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4aa35f482d7903a79_About_20Ticker_20Logo-3.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4f8ab4edd629017c8_About_20Ticker_20Logo-4.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c48f6e4f19117bd11e_About_20Ticker_20Logo-6.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
            </div>
            <div
              data-wf-component-id="f6deddce-b76c-15dc-bada-401ec51c200f"
              data-wf-variant-state="base"
              className="about-ticker-item"
            >
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c452eda86f9e1ed144_About_20Ticker_20Logo.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4bdb5b89358970baf_About_20Ticker_20Logo-7.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c406dd83bef4cff315_About_20Ticker_20Logo-2.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4aa35f482d7903a79_About_20Ticker_20Logo-3.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4f8ab4edd629017c8_About_20Ticker_20Logo-4.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c48f6e4f19117bd11e_About_20Ticker_20Logo-6.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
            </div>
            <div
              data-wf-component-id="f6deddce-b76c-15dc-bada-401ec51c200f"
              data-wf-variant-state="base"
              className="about-ticker-item"
            >
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c452eda86f9e1ed144_About_20Ticker_20Logo.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4bdb5b89358970baf_About_20Ticker_20Logo-7.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c406dd83bef4cff315_About_20Ticker_20Logo-2.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4aa35f482d7903a79_About_20Ticker_20Logo-3.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c4f8ab4edd629017c8_About_20Ticker_20Logo-4.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
              <div className="about-ticker-logo-wrap">
                <img
                  loading="lazy"
                  src="/images/69e9f5c48f6e4f19117bd11e_About_20Ticker_20Logo-6.dddf1.svg"
                  alt="About Ticker Logo"
                  className="about-ticker-logo"
                />
              </div>
            </div>
            <div data-scroll="fade" className="about-ticker-img-wrap">
              <img
                className="about-ticker-img"
                src="/images/69e9f7521c7a799af2136762_About_20Ticker_20Img.dddf1.webp"
                alt="About Ticker Img "
                about-v2-ticker-img=""
                sizes="(max-width: 2800px) 100vw, 2800px"
                loading="lazy"
                srcSet="/images/69e9f7521c7a799af2136762_About_20Ticker_20Img-p-500.dddf1.webp 500w, /images/69e9f7521c7a799af2136762_About_20Ticker_20Img-p-800.dddf1.webp 800w, /images/69e9f7521c7a799af2136762_About_20Ticker_20Img-p-1080.dddf1.webp 1080w, /images/69e9f7521c7a799af2136762_About_20Ticker_20Img-p-1600.dddf1.webp 1600w, /images/69e9f7521c7a799af2136762_About_20Ticker_20Img-p-2000.dddf1.webp 2000w, /images/69e9f7521c7a799af2136762_About_20Ticker_20Img.dddf1.webp 2800w"
              />
            </div>
          </div>
          <div
            data-wf--bg-line--variant="padding-off-white"
            className="bg-line-wrap w-variant-05f1be35-3f9d-8ab3-317d-469e4deb6334"
          >
            <div className="bg-line w-variant-05f1be35-3f9d-8ab3-317d-469e4deb6334 _01"></div>
            <div className="bg-line w-variant-05f1be35-3f9d-8ab3-317d-469e4deb6334"></div>
            <div className="bg-line w-variant-05f1be35-3f9d-8ab3-317d-469e4deb6334"></div>
            <div className="bg-line w-variant-05f1be35-3f9d-8ab3-317d-469e4deb6334"></div>
          </div>
        </section>
        <section services-v2="" className="section services-v2">
          <div
            data-large-title="animate"
            data-wf--large-title-box--variant="is-gray-600"
            data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"
            data-wf-variant-state="75658d7a-7754-b57b-b1b8-cb35d9fdfb2e"
            className="large-title-wrap"
          >
            <h2
              large-title-01=""
              className="large-title w-variant-75658d7a-7754-b57b-b1b8-cb35d9fdfb2e _01"
            >
              Our Service
            </h2>
            <h2
              large-title-02=""
              className="large-title w-variant-75658d7a-7754-b57b-b1b8-cb35d9fdfb2e _02"
            >
              Our Service
            </h2>
          </div>
          <div
            data-scroll="fade"
            className="w-layout-blockcontainer container w-container"
          >
            <div className="services-v2-head">
              <div
                data-wf--sub-title--variant="black"
                className="sub-title-wrap"
              >
                <div className="sub-title-inner">
                  <div className="sub-title-dot"></div>
                  <div className="sub-title-text">Service we provide</div>
                </div>
              </div>
              <div className="label">book a service</div>
            </div>
            <div data-scroll="fade" className="services-v2-wrap grid-col-4">
              <div className="services-v2-item-wrap _01">
                <div className="services-cl-wrap w-dyn-list">
                  <div role="list" className="services-cl w-dyn-items">
                    <div
                      role="listitem"
                      className="services-cl-item w-dyn-item"
                    >
                      <Link
                        to={"/services/seo-marketing"}
                        className="services-v2-item w-inline-block"
                      >
                        <img
                          src="/images/69f20e5194f424ea14c9ac9d_services_20thumbnail.52651.webp"
                          loading="lazy"
                          alt="Services V2 Thumbnail"
                          sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                          srcSet="/images/69f20e5194f424ea14c9ac9d_services_20thumbnail-p-500.52651.webp 500w, /images/69f20e5194f424ea14c9ac9d_services_20thumbnail-p-800.52651.webp 800w, /images/69f20e5194f424ea14c9ac9d_services_20thumbnail.52651.webp 990w"
                          className="services-v2-thumbnail"
                        />
                        <div className="services-v2-item-content">
                          <div className="services-v2-item-head-wrap">
                            <div className="label is-white">(01)</div>
                            <div className="services-item-dot-wrap">
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot _01"
                              ></div>
                              <div
                                style={{ backgroundColor: "#e9e9e9" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#e9e9e9" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#e9e9e9" }}
                                className="services-item-dot"
                              ></div>
                            </div>
                          </div>
                          <div className="services-v2-item-title-wrap">
                            <div className="services-v2-item-title">
                              SEO Marketing
                            </div>
                          </div>
                        </div>
                        <div className="services-v2-item-button">
                          <div>View</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="services-v2-item-wrap _02">
                <div className="services-cl-wrap w-dyn-list">
                  <div role="list" className="services-cl w-dyn-items">
                    <div
                      role="listitem"
                      className="services-cl-item w-dyn-item"
                    >
                      <Link
                        to={"/services/ui-ux-design"}
                        className="services-v2-item w-inline-block"
                      >
                        <img
                          src="/images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1.52651.png"
                          loading="lazy"
                          alt="Services V2 Thumbnail"
                          sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                          srcSet="/images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1-p-500.52651.png 500w, /images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1-p-800.52651.png 800w, /images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1.52651.png 990w"
                          className="services-v2-thumbnail"
                        />
                        <div className="services-v2-item-content">
                          <div className="services-v2-item-head-wrap">
                            <div className="label is-white">(02)</div>
                            <div className="services-item-dot-wrap">
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot _01"
                              ></div>
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#e9e9e9" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#e9e9e9" }}
                                className="services-item-dot"
                              ></div>
                            </div>
                          </div>
                          <div className="services-v2-item-title-wrap">
                            <div className="services-v2-item-title">
                              UI/UX Design
                            </div>
                          </div>
                        </div>
                        <div className="services-v2-item-button">
                          <div>View</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="services-v2-item-wrap _01">
                <div className="services-cl-wrap w-dyn-list">
                  <div role="list" className="services-cl w-dyn-items">
                    <div
                      role="listitem"
                      className="services-cl-item w-dyn-item"
                    >
                      <Link
                        to={"/services/branding-and-strategy"}
                        className="services-v2-item w-inline-block"
                      >
                        <img
                          src="/images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp"
                          loading="lazy"
                          alt="Services V2 Thumbnail"
                          sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                          srcSet="/images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail-p-500.52651.webp 500w, /images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp 660w"
                          className="services-v2-thumbnail"
                        />
                        <div className="services-v2-item-content">
                          <div className="services-v2-item-head-wrap">
                            <div className="label is-white">(03)</div>
                            <div className="services-item-dot-wrap">
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot _01"
                              ></div>
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#e9e9e9" }}
                                className="services-item-dot"
                              ></div>
                            </div>
                          </div>
                          <div className="services-v2-item-title-wrap">
                            <div className="services-v2-item-title">
                              Branding and Strategy
                            </div>
                          </div>
                        </div>
                        <div className="services-v2-item-button">
                          <div>View</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="services-v2-item-wrap _02">
                <div className="services-cl-wrap w-dyn-list">
                  <div role="list" className="services-cl w-dyn-items">
                    <div
                      role="listitem"
                      className="services-cl-item w-dyn-item"
                    >
                      <Link
                        to={"/services/content-marketing"}
                        className="services-v2-item w-inline-block"
                      >
                        <img
                          src="/images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_.52651.webp"
                          loading="lazy"
                          alt="Services V2 Thumbnail"
                          sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                          srcSet="/images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_-p-500.52651.webp 500w, /images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_.52651.webp 660w"
                          className="services-v2-thumbnail"
                        />
                        <div className="services-v2-item-content">
                          <div className="services-v2-item-head-wrap">
                            <div className="label is-white">(04)</div>
                            <div className="services-item-dot-wrap">
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot _01"
                              ></div>
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot"
                              ></div>
                              <div
                                style={{ backgroundColor: "#d03d19" }}
                                className="services-item-dot"
                              ></div>
                            </div>
                          </div>
                          <div className="services-v2-item-title-wrap">
                            <div className="services-v2-item-title">
                              Content Marketing
                            </div>
                          </div>
                        </div>
                        <div className="services-v2-item-button">
                          <div>View</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-scroll="fade" className="button-wrap">
              <Link
                to={"/services"}
                data-wf--button--variant="primary-full"
                data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                data-wf-variant-state="d47b8bd1-8355-66ea-e903-4c28b882c5cf"
                className="button w-variant-d47b8bd1-8355-66ea-e903-4c28b882c5cf w-inline-block"
              >
                <div className="button-inner">
                  <div className="button-text _01">Explore All Service</div>
                  <div className="button-text _02">Explore All Service</div>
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
          <div data-wf--bg-line--variant="white" className="bg-line-wrap">
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125 _01"></div>
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125"></div>
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125"></div>
            <div className="bg-line w-variant-3e84e71c-5a1a-bcff-0301-4e4ede7b1125"></div>
          </div>
        </section>
        <section className="section project-v2">
          <div className="w-layout-blockcontainer container w-container">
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
                <h2 className="title-xl is-white">&copy;Featured Works</h2>
              </div>
              <div className="section-title-right">
                <div className="label is-white">&copy;2020 - 2026 (64)</div>
              </div>
            </div>
            <div data-scroll="fade" className="project-v2-wrapper grid">
              <div className="project-cl-wrap w-dyn-list">
                <div role="list" className="project-cl w-dyn-items">
                  <div role="listitem" className="project-cl-item w-dyn-item">
                    <Link
                      to={"/projects/live-qora"}
                      data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"
                      data-wf-variant-state="base"
                      className="project-card-link w-inline-block"
                    >
                      <div
                        data-wf--img-wrap--variant="varsion-01"
                        className="img-wrap"
                      >
                        <img
                          box-img=""
                          loading="lazy"
                          alt="Astrox Img"
                          src="/images/69ee309b9651caedf8198933_Project_20Thumbnail-5.52651.webp"
                          className="main-img"
                        />
                      </div>
                      <div className="project-content-wrap">
                        <div className="project-card-split">
                          <div className="project-ctg">
                            <div>hardware</div>
                          </div>
                        </div>
                        <div className="project-card-split">
                          <div className="project-card-inner">
                            <div className="project-card-title">Live Qora</div>
                            <div className="label margin-top-5 is-white">
                              Canada
                            </div>
                          </div>
                          <div className="project-card-details">
                            <div className="project-card-divider"></div>
                            <div className="project-card-details-innter">
                              <p className="text-regular is-white-70">
                                Engineering the future of automotive telemetry
                                through integrated sensor hardware and
                                high-performance driver feedback systems.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="project-cl-wrap w-dyn-list">
                <div role="list" className="project-cl w-dyn-items">
                  <div role="listitem" className="project-cl-item w-dyn-item">
                    <Link
                      to={"/projects/wuuls-queix"}
                      data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"
                      data-wf-variant-state="base"
                      className="project-card-link w-inline-block"
                    >
                      <div
                        data-wf--img-wrap--variant="varsion-01"
                        className="img-wrap"
                      >
                        <img
                          box-img=""
                          loading="lazy"
                          alt="Astrox Img"
                          src="/images/69ee30661709f419eaa6a7d1_Project_20Thumbnail-1.52651.webp"
                          className="main-img"
                        />
                      </div>
                      <div className="project-content-wrap">
                        <div className="project-card-split">
                          <div className="project-ctg">
                            <div>saas</div>
                          </div>
                        </div>
                        <div className="project-card-split">
                          <div className="project-card-inner">
                            <div className="project-card-title">
                              Wuuls Queix
                            </div>
                            <div className="label margin-top-5 is-white">
                              Germany
                            </div>
                          </div>
                          <div className="project-card-details">
                            <div className="project-card-divider"></div>
                            <div className="project-card-details-innter">
                              <p className="text-regular is-white-70">
                                An enterprise-level cloud solution designed to
                                streamline asynchronous team collaboration and
                                automate complex project workflows.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="project-cl-wrap w-dyn-list">
                <div role="list" className="project-cl w-dyn-items">
                  <div role="listitem" className="project-cl-item w-dyn-item">
                    <Link
                      to={"/projects/engam"}
                      data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"
                      data-wf-variant-state="base"
                      className="project-card-link w-inline-block"
                    >
                      <div
                        data-wf--img-wrap--variant="varsion-01"
                        className="img-wrap"
                      >
                        <img
                          box-img=""
                          loading="lazy"
                          alt="Astrox Img"
                          src="/images/69ee2a7720b6501ed7d0a935_Project_20Thumbnail.52651.webp"
                          className="main-img"
                        />
                      </div>
                      <div className="project-content-wrap">
                        <div className="project-card-split">
                          <div className="project-ctg">
                            <div>Healthcare</div>
                          </div>
                        </div>
                        <div className="project-card-split">
                          <div className="project-card-inner">
                            <div className="project-card-title">Engam</div>
                            <div className="label margin-top-5 is-white">
                              USA
                            </div>
                          </div>
                          <div className="project-card-details">
                            <div className="project-card-divider"></div>
                            <div className="project-card-details-innter">
                              <p className="text-regular is-white-70">
                                A precision-driven platform for medical
                                professionals to track patient recovery metrics
                                using real-time biometric data and AI-led
                                diagnostics.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="project-v2-content-wrap">
                <div className="project-v2-content-split top">
                  <div className="project-v2-content">
                    <h3
                      data-target="16"
                      className="project-v2-content-text counter"
                    >
                      16
                    </h3>
                    <h3 data-target="16" className="project-v2-content-text">
                      +
                    </h3>
                  </div>
                  <div className="sub-title">
                    Successfully designed and launched projects across multiple
                    industries globally.
                  </div>
                </div>
                <div className="project-v2-content-split flex">
                  <Link
                    to={"/projects"}
                    data-wf--button--variant="primary-white"
                    data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                    data-wf-variant-state="71e1ed7e-cea8-8282-8baf-cbf1e9d409b1"
                    className="button w-inline-block"
                  >
                    <div className="button-inner">
                      <div className="button-text _01">
                        Explore All Projects
                      </div>
                      <div className="button-text _02 w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1">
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
                        className="button-arrow _02 w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1"
                      />
                    </div>
                    <div className="button-overlay">
                      <div className="button-bg w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1 _01"></div>
                      <div className="button-bg w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1 _02"></div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section process">
          <div className="w-layout-blockcontainer container w-container">
            <div className="process-sub-title">
              <div
                data-wf--sub-title--variant="black"
                className="sub-title-wrap"
              >
                <div className="sub-title-inner">
                  <div className="sub-title-dot"></div>
                  <div className="sub-title-text">working process</div>
                </div>
                <div className="sub-title-margin"></div>
              </div>
            </div>
            <div className="process-head-wrap">
              <div className="process-tilte-wrap">
                <h2 className="title-xl">Plan &rarr; Design &rarr; </h2>
                <h2 className="title-xl is-gray-200">
                  Construct &rarr; Launch.
                </h2>
              </div>
            </div>
            <div className="process-content">
              <div data-scroll="fade" className="process-wrapper">
                <div className="process-card-wrap">
                  <div className="process-card">
                    <div className="process-card-split">
                      <div className="process-card-head">
                        <div className="process-card-number">01</div>
                        <div className="process-card-head-text">
                          Ideation &amp; Strategy
                        </div>
                      </div>
                    </div>
                    <div
                      process-card-number="01"
                      className="process-card-split"
                    >
                      <p process-details="01" className="process-card-details">
                        We start every project by really getting to know your
                        goals, who your audience is, and what the market looks
                        like. We do this through fun workshops, chats.
                      </p>
                      <div className="process-card-ctg-wrap">
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">Ideation Phase</div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">
                              Concept Sketching
                            </div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">
                              Visual Direction
                            </div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">
                              Creative Exploration
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="process-card">
                    <div className="process-card-split">
                      <div className="process-card-head">
                        <div className="process-card-number">02</div>
                        <div className="process-card-head-text">
                          Wireframe &amp; Prototype
                        </div>
                      </div>
                    </div>
                    <div
                      process-card-number="02"
                      className="process-card-split"
                    >
                      <p process-details="02" className="process-card-details">
                        With some cool insights in hand, team gets together to
                        toss around ideas and come up with fun concepts. We
                        doodle our thoughts, whip up mood boards.z
                      </p>
                      <div className="process-card-ctg-wrap">
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">Visual Design</div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">Responsive</div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">
                              Content Integration
                            </div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">Performance</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="process-card">
                    <div className="process-card-split">
                      <div className="process-card-head">
                        <div className="process-card-number">03</div>
                        <div className="process-card-head-text">
                          Execution &amp; Deployment
                        </div>
                      </div>
                    </div>
                    <div
                      process-card-number="03"
                      className="process-card-split"
                    >
                      <p process-details="03" className="process-card-details">
                        Once we pick a concept, we dive into the design phase,
                        creating visuals, prototypes, and user experiences.
                        We&rsquo;ll work closely with you to get your feedback.
                      </p>
                      <div className="process-card-ctg-wrap">
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">
                              QA &amp; Bug Fixing
                            </div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">Client Review</div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">Final Approval</div>
                          </div>
                        </div>
                        <div
                          data-wf--sub-title--variant="black"
                          className="sub-title-wrap"
                        >
                          <div className="sub-title-inner">
                            <div className="sub-title-dot"></div>
                            <div className="sub-title-text">
                              Domain &amp; Hosting
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section testimonials">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="testimonials-content">
              <div className="testimonials-head-wrap">
                <div
                  data-wf--sub-title--variant="white"
                  className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">testimonials</div>
                  </div>
                  <div className="sub-title-margin"></div>
                </div>
                <h2 className="title-xl is-white">
                  Hear from what clients are saying.
                </h2>
              </div>
              <div className="testimonials-wrapper">
                <div className="testimonials-slide-blank"></div>
                <div
                  id="w-node-_9ee97544-c9e9-8f7a-1af4-87b1b14046f6-1e57b457"
                  className="testimonials-slider-wrap"
                >
                  <div
                    data-delay="4000"
                    data-animation="outin"
                    className="testimonials-slider w-slider"
                    data-autoplay="false"
                    data-easing="ease"
                    data-hide-arrows="false"
                    data-disable-swipe="false"
                    data-autoplay-limit="0"
                    data-nav-spacing="3"
                    data-duration="500"
                    data-infinite="true"
                  >
                    <div className="testimonials-slider-mask w-slider-mask">
                      <div className="testimonials-slide w-slide">
                        <div className="testimonials-slide-item">
                          <div className="testimonials-img-wrap">
                            <img
                              loading="lazy"
                              src="/images/69e8fe01bcae6c3d92666e46_Clients_20Img.dddf1.webp"
                              alt="Testimonials Img"
                              className="testimonials-img"
                            />
                          </div>
                          <div className="testimonials-details-wrap">
                            <p className="testimonials-details">
                              &ldquo;Working with Astrox felt like partnering
                              with a team that truly understands modern digital
                              presence. Every detail was refined with precision,
                              and the final result elevated our brand beyond
                              expectations.&rdquo;
                            </p>
                          </div>
                          <div className="testimonials-author-wrap">
                            <div className="testimonials-author-name">
                              Marvin McKinney
                            </div>
                            <div className="label is-white-70">
                              Brand Manager at novax
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="testimonials-slide w-slide">
                        <div className="testimonials-slide-item">
                          <div className="testimonials-img-wrap">
                            <img
                              loading="lazy"
                              src="/images/69f8efbb5bacfa02ad8ba865_Client_20Img.dddf1.webp"
                              alt="Testimonials Img"
                              className="testimonials-img"
                            />
                          </div>
                          <div className="testimonials-details-wrap">
                            <p className="testimonials-details">
                              Astrox transformed our digital presence into a
                              modern and scalable platform that clearly
                              communicates our brand message while ensuring
                              smooth user experience across all devices.
                            </p>
                          </div>
                          <div className="testimonials-author-wrap">
                            <div className="testimonials-author-name">
                              Eleanor Hayes
                            </div>
                            <div className="label is-white-70">
                              Creative Director at Novax
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="testimonials-slide w-slide">
                        <div className="testimonials-slide-item">
                          <div className="testimonials-img-wrap">
                            <img
                              loading="lazy"
                              src="/images/69f8efda19c03b31a6009252_Client_20Img_20_1_.dddf1.webp"
                              alt="Testimonials Img"
                              className="testimonials-img"
                            />
                          </div>
                          <div className="testimonials-details-wrap">
                            <p className="testimonials-details">
                              Astrox delivered a professional web experience
                              with creative design and technical precision,
                              building a strong digital identity that improved
                              engagement and overall brand trust across
                              platforms.
                            </p>
                          </div>
                          <div className="testimonials-author-wrap">
                            <div className="testimonials-author-name">
                              Daniel Carter
                            </div>
                            <div className="label is-white-70">
                              Marketing Lead at Novax
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="testimonials-slide w-slide">
                        <div className="testimonials-slide-item">
                          <div className="testimonials-img-wrap">
                            <img
                              loading="lazy"
                              src="/images/69f8f03f6ec6ab55639d00c4_clients_20img_20_1_.dddf1.webp"
                              alt="Testimonials Img"
                              className="testimonials-img"
                            />
                          </div>
                          <div className="testimonials-details-wrap">
                            <p className="testimonials-details">
                              Working with Astrox team was smooth and focused,
                              every design choice was user centered and aligned
                              with our goals, resulting in a clean and effective
                              final product.
                            </p>
                          </div>
                          <div className="testimonials-author-wrap">
                            <div className="testimonials-author-name">
                              Sophia Bennett
                            </div>
                            <div className="label is-white-70">
                              Senior Brand Strategist at Novax
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="display-none w-slider-arrow-left">
                      <div className="w-icon-slider-left"></div>
                    </div>
                    <div className="display-none w-slider-arrow-right">
                      <div className="w-icon-slider-right"></div>
                    </div>
                    <div className="testimonials-slider-nav w-slider-nav w-round"></div>
                  </div>
                </div>
                <div className="testimonials-slide-blank"></div>
                <div
                  id="w-node-a47df5a8-5156-20a4-4791-3e908111bd67-1e57b457"
                  className="testimonials-logo-wrap"
                >
                  <div className="testimonials-logo-inner">
                    <div className="testimonials-logo-item">
                      <div className="testimonials-logo-text _01">Engam</div>
                    </div>
                    <div className="testimonials-logo-item right-border-none">
                      <div className="testimonials-logo-text _02">
                        Wuuls Queix
                      </div>
                    </div>
                    <div className="testimonials-logo-item">
                      <div className="testimonials-logo-text _03">NovaX</div>
                    </div>
                    <div className="testimonials-logo-item left-border-off">
                      <div className="testimonials-logo-text _04">Adox</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-wf--bg-line--variant="white-8" className="bg-line-wrap">
            <div className="bg-line _01"></div>
            <div className="bg-line"></div>
            <div className="bg-line"></div>
            <div className="bg-line"></div>
          </div>
        </section>
        <section className="section stats-v2">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="stats-v2-wrapper">
              <div className="stats-v2-head">
                <div
                  data-wf--sub-title--variant="white"
                  className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">our stats</div>
                  </div>
                </div>
                <div className="label is-white">astrox studio</div>
                <div className="label is-white">&copy;2020 - 2026</div>
              </div>
              <div className="stats-v2-wrap">
                <div className="stats-v2-card-wrap top">
                  <div
                    data-wf--stats-v2-card--variant="stats-v2-card-01"
                    className="stats-v2-card"
                  >
                    <div className="stats-card-dot-wrap">
                      <div className="stats-card-dot _01"></div>
                      <div className="stats-card-dot _02"></div>
                      <div className="stats-card-dot _03"></div>
                      <div className="stats-card-dot _04"></div>
                    </div>
                    <div className="stats-card-content">
                      <div className="stats-card-counter">
                        <div
                          data-target="39"
                          className="title-xl is-white counter"
                        >
                          39
                        </div>
                        <div className="title-xl is-white">+</div>
                      </div>
                      <div className="label is-white">Countries Served</div>
                    </div>
                  </div>
                  <div
                    data-wf--stats-v2-card--variant="stats-v2-card-02"
                    className="stats-v2-card"
                  >
                    <div className="stats-card-dot-wrap">
                      <div className="stats-card-dot _01"></div>
                      <div className="stats-card-dot _02 w-variant-16f94af6-fb0e-9e0b-4581-765863915b58"></div>
                      <div className="stats-card-dot _03"></div>
                      <div className="stats-card-dot _04"></div>
                    </div>
                    <div className="stats-card-content">
                      <div className="stats-card-counter">
                        <div
                          data-target="99"
                          className="title-xl is-white counter"
                        >
                          99
                        </div>
                        <div className="title-xl is-white">+</div>
                      </div>
                      <div className="label is-white">Client Satisfaction</div>
                    </div>
                  </div>
                </div>
                <div className="stats-v2-author-wrap">
                  <div className="stats-v2-author-card">
                    <div className="stats-v2-author-split">
                      <div className="stats-v2-author-logo-wrap">
                        <img
                          src="/images/69f47d327507e6f3c0b7448e_Astrox_C2_AE_20_1_.dddf1.svg"
                          loading="lazy"
                          alt="Stats V2 Author Logo "
                          className="stats-v2-author-logo"
                        />
                      </div>
                      <div className="stats-v2-author-details-wrap">
                        <p className="sub-title is-white-70">
                          &ldquo;Our mission is to help brands grow with clarity
                          by aligning strategy, creativity, and data. We create
                          digital solutions that are scalable, and focused on
                          real business goals&rdquo;
                        </p>
                      </div>
                      <div className="stats-v2-author-info-wrap">
                        <div className="stats-v2-author-name">
                          Martin Astrox
                        </div>
                        <div className="label is-white-70">CEO at astrox</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="stats-v2-card-wrap bottom">
                  <div
                    data-wf--stats-v2-card--variant="stats-v2-card-03"
                    className="stats-v2-card w-variant-c30af55b-9493-dc41-4cda-cfa8ee11114f"
                  >
                    <div className="stats-card-dot-wrap">
                      <div className="stats-card-dot _01"></div>
                      <div className="stats-card-dot _02 w-variant-c30af55b-9493-dc41-4cda-cfa8ee11114f"></div>
                      <div className="stats-card-dot _03 w-variant-c30af55b-9493-dc41-4cda-cfa8ee11114f"></div>
                      <div className="stats-card-dot _04"></div>
                    </div>
                    <div className="stats-card-content">
                      <div className="stats-card-counter">
                        <div
                          data-target="600"
                          className="title-xl is-white counter"
                        >
                          600
                        </div>
                        <div className="title-xl is-white">+</div>
                      </div>
                      <div className="label is-white">Projects Delivered</div>
                    </div>
                  </div>
                  <div
                    data-wf--stats-v2-card--variant="stats-v2-card-04"
                    className="stats-v2-card"
                  >
                    <div className="stats-card-dot-wrap">
                      <div className="stats-card-dot _01"></div>
                      <div className="stats-card-dot _02 w-variant-e5026efb-81ac-aa55-48e2-3f582546ba84"></div>
                      <div className="stats-card-dot _03 w-variant-e5026efb-81ac-aa55-48e2-3f582546ba84"></div>
                      <div className="stats-card-dot _04 w-variant-e5026efb-81ac-aa55-48e2-3f582546ba84"></div>
                    </div>
                    <div className="stats-card-content">
                      <div className="stats-card-counter">
                        <div
                          data-target="88"
                          className="title-xl is-white counter"
                        >
                          88
                        </div>
                        <div className="title-xl is-white">+</div>
                      </div>
                      <div className="label is-white">Faster Development</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="stats-v2-bg"></div>
        </section>
        <section className="section pricing-v2">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="section-title-wrapper">
              <div className="section-title-left">
                <div
                  data-wf--sub-title--variant="black"
                  className="sub-title-wrap"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">pricing plan</div>
                  </div>
                </div>
                <h2 className="title-xl">&copy;Featured Works</h2>
              </div>
              <div className="section-title-right">
                <div className="label">#TRANSPARENT</div>
              </div>
            </div>
            <div data-scroll="fade" className="pricing-v2-wrapper grid">
              <div className="pricing-cl-wrap w-dyn-list">
                <div role="list" className="pricing-cl height-full w-dyn-items">
                  <div
                    role="listitem"
                    className="pricing-cl-item height-full w-dyn-item"
                  >
                    <div className="pricing-v2-card height-full">
                      <div className="pricing-card-head">
                        <div className="pricing-v2-card-head-wrap">
                          <div className="pricing-v2-card-head-inner">
                            <div className="sub-title">Starter Plan</div>
                          </div>
                          <div className="pricing-v2-card-head-inner">
                            <div className="pricing-toggle-wrap">
                              <div
                                pricing-toggle-01=""
                                className="pricing-toggle"
                              >
                                <div
                                  switch-01=""
                                  className="pricing-toggle-switch"
                                ></div>
                              </div>
                              <div className="pricing-toggle-label">Annual</div>
                            </div>
                          </div>
                        </div>
                        <div className="pricing-v2-card-details-wrap">
                          <p className="text-regular">
                            Ideal for startups and small teams building a solid
                            digital foundation.
                          </p>
                        </div>
                      </div>
                      <div className="pricing-card-plan">
                        <div className="pricing-v2-price-wrap">
                          <div plan-01="" className="pricing-v2-card-price _01">
                            899
                          </div>
                          <div plan-02="" className="pricing-v2-card-price _02">
                            999
                          </div>
                        </div>
                        <div className="pricing-v2-card-duration">/mo</div>
                      </div>
                      <Link
                        to={"/product/starter-plan"}
                        className="pricing-card-btn w-inline-block"
                      >
                        <div>Start A Project</div>
                      </Link>
                      <div className="pricing-card-list-wrap">
                        <div className="pricing-card-list-title">
                          What&rsquo;s included:
                        </div>
                        <ul role="list" className="pricing-card-list">
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Wireframe for project scope
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Design using Figma
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Implementation with Astrox
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pricing-cl-wrap w-dyn-list">
                <div role="list" className="pricing-cl w-dyn-items">
                  <div role="listitem" className="pricing-cl-item w-dyn-item">
                    <div className="pricing-v2-card">
                      <div className="pricing-card-head">
                        <div className="pricing-v2-card-head-wrap">
                          <div className="pricing-v2-card-head-inner">
                            <div className="sub-title">Premium Plan</div>
                          </div>
                          <div className="pricing-v2-card-head-inner">
                            <div className="pricing-toggle-wrap">
                              <div
                                pricing-toggle-02=""
                                className="pricing-toggle"
                              >
                                <div
                                  switch-02=""
                                  className="pricing-toggle-switch"
                                ></div>
                              </div>
                              <div className="pricing-toggle-label">Annual</div>
                            </div>
                          </div>
                        </div>
                        <div className="pricing-v2-card-details-wrap">
                          <p className="text-regular">
                            Designed for expanding businesses seeking to enhance
                            their digital presence.
                          </p>
                        </div>
                      </div>
                      <div className="pricing-card-plan">
                        <div className="pricing-v2-price-wrap">
                          <div plan-03="" className="pricing-v2-card-price _01">
                            3999
                          </div>
                          <div plan-04="" className="pricing-v2-card-price _02">
                            4999
                          </div>
                        </div>
                        <div className="pricing-v2-card-duration">/mo</div>
                      </div>
                      <Link
                        to={"/product/premium-plan"}
                        className="pricing-card-btn w-inline-block"
                      >
                        <div>Start A Project</div>
                      </Link>
                      <div className="pricing-card-list-wrap">
                        <div className="pricing-card-list-title">
                          What&rsquo;s included:
                        </div>
                        <ul role="list" className="pricing-card-list">
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Wireframe for project scope
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Design using Figma
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Implementation with Astrox
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Remote / Online collaboration
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Delivery within weekdays only
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              3 months support after launch
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Weekly Quality Check
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pricing-cl-wrap w-dyn-list">
                <div role="list" className="pricing-cl w-dyn-items">
                  <div role="listitem" className="pricing-cl-item w-dyn-item">
                    <div className="pricing-v2-card enterprise">
                      <div className="pricing-card-head">
                        <div className="pricing-v2-card-head-wrap">
                          <div className="pricing-v2-card-head-inner">
                            <div className="sub-title is-white">
                              Enterprise Plan
                            </div>
                          </div>
                          <div className="pricing-v2-card-head-inner">
                            <div className="pricing-toggle-wrap">
                              <div
                                pricing-toggle-03=""
                                className="pricing-toggle enterprise"
                              >
                                <div
                                  switch-03=""
                                  className="pricing-toggle-switch"
                                ></div>
                              </div>
                              <div className="pricing-toggle-label is-white">
                                Annual
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="pricing-v2-card-details-wrap enterprise">
                          <p className="text-regular is-white-70">
                            Tailored for large organizations requiring a robust
                            digital ecosystem with strategic insights.
                          </p>
                        </div>
                      </div>
                      <div className="pricing-card-plan">
                        <div className="pricing-v2-price-wrap">
                          <div
                            plan-05=""
                            className="pricing-v2-card-price _01 is-white"
                          >
                            8999
                          </div>
                          <div
                            plan-06=""
                            className="pricing-v2-card-price _02 is-white"
                          >
                            9999
                          </div>
                        </div>
                        <div className="pricing-v2-card-duration">/mo</div>
                      </div>
                      <Link
                        to={"/product/enterprise-plan"}
                        className="pricing-enter-card-btn w-inline-block"
                      >
                        <div>Start A Project</div>
                      </Link>
                      <div className="pricing-card-list-wrap">
                        <div className="pricing-card-list-title is-white">
                          What&rsquo;s included:
                        </div>
                        <ul
                          role="list"
                          className="pricing-card-list enterprise"
                        >
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Including Starter + Pro Plan
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              High Fidelity Figma UI Design
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Custom Development &amp; Animations
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              CMS Integration &amp; SEO Optimization
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Priority Support &amp; Fast Turnaround
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Tailored Scope Based Requirements
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Flexible Design Development Workflow
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Platform Choice As Preferred
                            </div>
                          </li>
                          <li className="pricing-card-list-item">
                            <div className="pricing-card-list-dot enterprise">
                              <img
                                src="/images/69ecb4db9a2fafe1e4afaff9_Pricing_20Card_20List_20Icon.dddf1.svg"
                                loading="lazy"
                                alt="Pricing Card List Icon"
                                className="pricing-card-list-icon"
                              />
                            </div>
                            <div className="pricing-card-list-text">
                              Custom Features &amp; Integrations
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section awards">
          <div className="w-layout-blockcontainer container w-container">
            <div className="awards-wrapper">
              <div data-scroll="fade" className="awards-head-wrapper">
                <div className="awards-head-left">
                  <div
                    data-wf--sub-title--variant="black"
                    className="sub-title-wrap"
                  >
                    <div className="sub-title-inner">
                      <div className="sub-title-dot"></div>
                      <div className="sub-title-text">awards Recognition</div>
                    </div>
                  </div>
                </div>
                <div className="awards-head-right">
                  <div className="awards-head-wrap">
                    <h2 className="title-xl">The Industry has Taken Note</h2>
                  </div>
                  <div className="label">2020 - 2026 (64)</div>
                </div>
              </div>
              <div data-scroll="fade" className="awards-content-wrap">
                <div className="awards-content-left">
                  <p className="text-regular is-black-200">
                    Every project is an opportunity for me express himself and
                    give people a new one look at the surrounding world.
                  </p>
                  <div className="button-wrap">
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
                <div className="awards-content-right">
                  <div className="awards-content-box">
                    <div className="awards-item-wrap">
                      <div className="awards-item">
                        <div className="awards-item-logo-wrap">
                          <img
                            loading="lazy"
                            src="/images/69ecc85ac25e5aee0cb6ce80_Awards_20Item_20Logo.dddf1.svg"
                            alt="Awards Item Logo "
                            className="awards-item-logo"
                          />
                        </div>
                        <div className="awards-item-number-wrap">
                          <div className="awards-item-number-text">X</div>
                          <div data-target="14" className="title-xl counter">
                            14
                          </div>
                        </div>
                      </div>
                      <div className="awards-item">
                        <div className="awards-item-logo-wrap">
                          <img
                            loading="lazy"
                            src="/images/69eccae25185651bc5c9088f_Awards_20Logo.dddf1.svg"
                            alt="Awards Item Logo "
                            className="awards-item-logo"
                          />
                        </div>
                        <div className="awards-item-number-wrap">
                          <div className="awards-item-number-text">X</div>
                          <div data-target="4" className="title-xl counter">
                            4
                          </div>
                        </div>
                      </div>
                      <div className="awards-item">
                        <div className="awards-item-logo-wrap">
                          <img
                            loading="lazy"
                            src="/images/69eccae2fbfa68d935ccaa53_Awards_20Logo_20_1_.dddf1.svg"
                            alt="Awards Item Logo "
                            className="awards-item-logo"
                          />
                        </div>
                        <div className="awards-item-number-wrap">
                          <div className="awards-item-number-text">X</div>
                          <div data-target="11" className="title-xl counter">
                            11
                          </div>
                        </div>
                      </div>
                      <div className="awards-item">
                        <div className="awards-item-logo-wrap">
                          <img
                            loading="lazy"
                            src="/images/69eccae23cb6ddafe9d03e21_Awards_20Logo_20_2_.dddf1.svg"
                            alt="Awards Item Logo "
                            className="awards-item-logo"
                          />
                        </div>
                        <div className="awards-item-number-wrap">
                          <div className="awards-item-number-text">X</div>
                          <div data-target="16" className="title-xl counter">
                            16
                          </div>
                        </div>
                      </div>
                      <div className="awards-item">
                        <div className="awards-item-logo-wrap">
                          <img
                            loading="lazy"
                            src="/images/69eccae241e967840e0a1e22_Awards_20Logo_20_3_.dddf1.svg"
                            alt="Awards Item Logo "
                            className="awards-item-logo"
                          />
                        </div>
                        <div className="awards-item-number-wrap">
                          <div className="awards-item-number-text">X</div>
                          <div data-target="10" className="title-xl counter">
                            10
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="awards-info-wrap">
                      <div className="awards-info">
                        <div className="awards-info-title">(including)</div>
                        <ul role="list" className="awards-info-list">
                          <li className="awards-info-list-item">
                            <div className="label">fwa of the Day - 2025</div>
                          </li>
                          <li className="awards-info-list-item">
                            <div className="label">
                              Featured in Design - 2023
                            </div>
                          </li>
                          <li className="awards-info-list-item">
                            <div className="label">
                              Studio of the Year - 2024
                            </div>
                          </li>
                        </ul>
                      </div>
                      <div className="awards-info">
                        <div className="awards-info-title">(including)</div>
                        <ul role="list" className="awards-info-list">
                          <li className="awards-info-list-item">
                            <div className="label">fwa of the Day - 2025</div>
                          </li>
                          <li className="awards-info-list-item">
                            <div className="label">
                              Featured in Design - 2023
                            </div>
                          </li>
                          <li className="awards-info-list-item">
                            <div className="label">
                              Studio of the Year - 2024
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <img
                      src="/images/69ecc92f3cc6e297b9ad940f_Pttern.dddf1.webp"
                      loading="lazy"
                      sizes="100vw"
                      srcSet="/images/69ecc92f3cc6e297b9ad940f_Pttern-p-500.dddf1.png 500w, /images/69ecc92f3cc6e297b9ad940f_Pttern-p-800.dddf1.png 800w, /images/69ecc92f3cc6e297b9ad940f_Pttern-p-1080.dddf1.png 1080w, /images/69ecc92f3cc6e297b9ad940f_Pttern-p-1600.dddf1.png 1600w, /images/69ecc92f3cc6e297b9ad940f_Pttern-p-2000.dddf1.png 2000w, /images/69ecc92f3cc6e297b9ad940f_Pttern.dddf1.webp 3680w"
                      alt="Awards Item Bg"
                      className="awards-item-bg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section choose">
          <div className="w-layout-blockcontainer container choose-container w-container">
            <div className="choose-wrapper">
              <div data-scroll="fade" className="choose-wrap">
                <div className="choose-split left">
                  <div
                    data-wf--sub-title--variant="white"
                    className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                  >
                    <div className="sub-title-inner">
                      <div className="sub-title-dot"></div>
                      <div className="sub-title-text">why choose us</div>
                    </div>
                    <div className="sub-title-margin"></div>
                  </div>
                  <div className="choose-left-title-wrap">
                    <h3 className="title-l is-white">
                      Trusted by brands and believe marketing isn&rsquo;t about
                      selling it&rsquo;s about connecting.
                    </h3>
                    <div className="button-wrap">
                      <Link
                        to={"/about"}
                        data-wf--button--variant="primary-white"
                        data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                        data-wf-variant-state="71e1ed7e-cea8-8282-8baf-cbf1e9d409b1"
                        className="button w-inline-block"
                      >
                        <div className="button-inner">
                          <div className="button-text _01">Learn About Us</div>
                          <div className="button-text _02 w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1">
                            Learn About Us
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
                            className="button-arrow _02 w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1"
                          />
                        </div>
                        <div className="button-overlay">
                          <div className="button-bg w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1 _01"></div>
                          <div className="button-bg w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1 _02"></div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="choose-split right">
                  <div
                    data-delay="4000"
                    data-animation="outin"
                    className="choose-slider w-slider"
                    data-autoplay="false"
                    data-easing="ease"
                    data-hide-arrows="false"
                    data-disable-swipe="false"
                    data-autoplay-limit="0"
                    data-nav-spacing="3"
                    data-duration="500"
                    data-infinite="true"
                  >
                    <div className="choose-slider-mask w-slider-mask">
                      <div className="choose-slide w-slide">
                        <div className="choose-slide-item">
                          <div className="choose-item-number-wrap">
                            <div className="choose-item-number">01</div>
                            <div className="choose-item-number">/05</div>
                          </div>
                          <div className="choose-item-inner-wrap">
                            <div className="choose-item-logo-wrap">
                              <img
                                loading="lazy"
                                src="/images/69ecd4ea8989b549c071263d_Choose_20Item_20Logo.dddf1.svg"
                                alt="Choose Item Logo "
                                className="choose-item-logo"
                              />
                            </div>
                            <div className="choose-item-inner-flex">
                              <div className="choose-item-title-wrap">
                                <div className="choose-item-title-inner">
                                  <h3 className="title-l is-white">
                                    Transparent Pricing
                                  </h3>
                                </div>
                                <p className="text-regular is-white-70">
                                  We believe in total clarity from day one.
                                  You&rsquo;ll receive detailed, upfront quotes
                                  with no hidden fees or surprise invoices.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="choose-slide w-slide">
                        <div className="choose-slide-item">
                          <div className="choose-item-number-wrap">
                            <div className="choose-item-number">02</div>
                            <div className="choose-item-number">/05</div>
                          </div>
                          <div className="choose-item-inner-wrap">
                            <div className="choose-item-logo-wrap">
                              <img
                                loading="lazy"
                                src="/images/69fa5996b7faee8e68a8f5e3_Choose_20Icon.dddf1.svg"
                                alt="Choose Item Logo "
                                className="choose-item-logo"
                              />
                            </div>
                            <div className="choose-item-inner-flex">
                              <div className="choose-item-title-wrap">
                                <div className="choose-item-title-inner">
                                  <h3 className="title-l is-white">
                                    24/7 Live Collaboration
                                  </h3>
                                </div>
                                <p className="text-regular is-white-70">
                                  Design shouldn't happen in a vacuum. We
                                  provide a seamless feedback loop where you can
                                  track progress in real-time and communicate.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="choose-slide w-slide">
                        <div className="choose-slide-item">
                          <div className="choose-item-number-wrap">
                            <div className="choose-item-number">03</div>
                            <div className="choose-item-number">/05</div>
                          </div>
                          <div className="choose-item-inner-wrap">
                            <div className="choose-item-logo-wrap">
                              <img
                                loading="lazy"
                                src="/images/69fa599685ca5ec3a89346ce_Choose_20Icon_20_1_.dddf1.svg"
                                alt="Choose Item Logo "
                                className="choose-item-logo"
                              />
                            </div>
                            <div className="choose-item-inner-flex">
                              <div className="choose-item-title-wrap">
                                <div className="choose-item-title-inner">
                                  <h3 className="title-l is-white">
                                    High-Quality Output
                                  </h3>
                                </div>
                                <p className="text-regular is-white-70">
                                  Excellence is our baseline, pixel and line of
                                  code undergoes rigorous quality assurance to
                                  ensure your project isn't just aesthetically
                                  pleasing.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="choose-slide w-slide">
                        <div className="choose-slide-item">
                          <div className="choose-item-number-wrap">
                            <div className="choose-item-number">04</div>
                            <div className="choose-item-number">/05</div>
                          </div>
                          <div className="choose-item-inner-wrap">
                            <div className="choose-item-logo-wrap">
                              <img
                                loading="lazy"
                                src="/images/69fa59962550a4dfd0497cf8_Choose_20Icon_20_2_.dddf1.svg"
                                alt="Choose Item Logo "
                                className="choose-item-logo"
                              />
                            </div>
                            <div className="choose-item-inner-flex">
                              <div className="choose-item-title-wrap">
                                <div className="choose-item-title-inner">
                                  <h3 className="title-l is-white">
                                    Conversion Focused
                                  </h3>
                                </div>
                                <p className="text-regular is-white-70">
                                  Good design is beautiful; great design sells.
                                  We integrate user psychology and data-driven
                                  layouts to guide your visitors toward action
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="choose-slide w-slide">
                        <div className="choose-slide-item">
                          <div className="choose-item-number-wrap">
                            <div className="choose-item-number">05</div>
                            <div className="choose-item-number">/05</div>
                          </div>
                          <div className="choose-item-inner-wrap">
                            <div className="choose-item-logo-wrap">
                              <img
                                loading="lazy"
                                src="/images/69fa5996e8a664e023b4f4c2_Choose_20Icon_20_3_.dddf1.svg"
                                alt="Choose Item Logo "
                                className="choose-item-logo"
                              />
                            </div>
                            <div className="choose-item-inner-flex">
                              <div className="choose-item-title-wrap">
                                <div className="choose-item-title-inner">
                                  <h3 className="title-l is-white">
                                    Strategic Planning
                                  </h3>
                                </div>
                                <p className="text-regular is-white-70">
                                  We don't just jump into the "pretty" stuff. We
                                  craft tailored strategies that align with your
                                  business goals and target audience perfectly
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="choose-slider-arrow left w-slider-arrow-left">
                      <img
                        src="/images/69ece05f7f6a120af9bdae46_Choose_20Slider_20Arrow.dddf1.svg"
                        loading="lazy"
                        alt="Choose Slider Arrow Icon"
                        className="choose-slider-arrow-icon _01"
                      />
                      <img
                        src="/images/69ece05fa04061dfc2e73711_Choose_20Slider_20Arrow_20Hover.dddf1.svg"
                        loading="lazy"
                        alt="Choose Slider Arrow Icon"
                        className="choose-slider-arrow-icon _02"
                      />
                    </div>
                    <div className="choose-slider-arrow right w-slider-arrow-right">
                      <img
                        src="/images/69ece05f7f6a120af9bdae46_Choose_20Slider_20Arrow.dddf1.svg"
                        loading="lazy"
                        alt="Choose Slider Arrow Icon"
                        className="choose-slider-arrow-icon _01"
                      />
                      <img
                        src="/images/69ece05fa04061dfc2e73711_Choose_20Slider_20Arrow_20Hover.dddf1.svg"
                        loading="lazy"
                        alt="Choose Slider Arrow Icon"
                        className="choose-slider-arrow-icon _02"
                      />
                    </div>
                    <div className="display-none w-slider-nav w-round w-num"></div>
                  </div>
                </div>
              </div>
            </div>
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
                id="e4a107df-f485-a8a5-0f66-9acf8bb262f5-video"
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
                          data-wf-page-id="69e614e71c223e791e57b457"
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
                          aria-current="page"
                          className="footer-menu-item w-inline-block w--current"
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
