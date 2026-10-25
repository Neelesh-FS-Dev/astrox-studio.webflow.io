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
  { src: "/js/site.24f663ec.e091d601f12d61d4.040cc.js" },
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

export default function HomePage() {
  return (
    <>
      <PageHead
        title={"Astrox - Ecommerce website template"}
        bodyClass={""}
        meta={[
          { charSet: "utf-8" },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "description",
          },
          {
            content: "Astrox - Ecommerce website template",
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
            content: "Astrox - Ecommerce website template",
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
          "/css/astrox-studio.site.69e614e71c223e791e57b456.868906ec0.opt.min.f939b.css",
        ]}
        headStyles={[
          'html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-divider), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-divider), [data-scroll="fade"], [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"]:is(.nav-menu-text._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"] :is(.nav-menu-text._02), :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.top, :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.botom, [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"]:is(.footer-menu-text._02), [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"] :is(.footer-menu-text._02), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"]:is(.title-xxl), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"] :is(.title-xxl), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"]:is([ large-title-02 ]), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"] :is([ large-title-02 ]), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-box), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-box), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-line), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-line), [ faq-item ] [ faq-panel ], [ faq-item ] [ faq-arrow-02 ], [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"]:is(.team-info), [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"] :is(.team-info), [ plan-02 ], [ plan-04 ], [ plan-06 ], .hero-v1-title._02, .hero-v1-title, .hero-v1-details, .hero-bottom-split, .hero-v1-img, :is(.hero-v1-card, .hero-v1-card) .hero-v1-card-arrow-img._02, :is(.project-v1-thumbnail-wrap, .project-v1-thumbnail-wrap) .project-v1-view-btn, .clients-tabs-link .clients-quote-wrap, .clients-tabs-link .clients-arrow._02, .clients-tabs-link .clients-item-split.middle, :is(.project-v1-arrow-wrap, .project-v1-arrow-wrap) .project-v1-arrow._02) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"]:is(.expertise-item-img), [data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"] :is(.expertise-item-img), :is(.services-v1-item, .services-v1-item) .services-v1-ticker-wrap, :is(.services-v1-item, .services-v1-item) .services-v1-thumbnail-wrap) {visibility: hidden !important;}}}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){@media not all and (max-width: 991px) and (min-width: 768px){html.w-mod-js:not(.w-mod-ix3) :is(.show-wrap .show-bg) {visibility: hidden !important;}}}}',
          ".w-site-badge{display:none!important}",
        ]}
        jsonLd={[
          '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "Astrox Studio",\n  "alternateName": "Astrox",\n  "url": "/",\n  "logo": {\n    "@type": "ImageObject",\n    "url": "https://cdn.prod.website-files.com/69e614e71c223e791e57b46e/69e9b93cf8a91520d468767d_Astrox%C2%AE.svg"\n  },\n  "description": "Full-service marketing studio that loves making beautiful websites and premium products. We\'re really good at creating brands, designing cool stuff, and making things work right.",\n  "address": {\n    "@type": "PostalAddress",\n    "streetAddress": "447 Broadway 2nd Fl, Suite 911",\n    "addressLocality": "New York",\n    "addressRegion": "NY",\n    "postalCode": "10013",\n    "addressCountry": "US"\n  },\n  "email": "hello@astroxstudio.com",\n  "telephone": "+1 202-555-0143",\n  "sameAs": [\n    "https://twitter.com/astroxstudio",\n    "https://instagram.com/astroxstudio",\n    "https://dribbble.com/astroxstudio",\n    "https://github.com/astroxstudio"\n  ],\n  "contactPoint": {\n    "@type": "ContactPoint",\n    "contactType": "Customer Service",\n    "email": "hello@astroxstudio.com",\n    "telephone": "+1 202-555-0143"\n  },\n  "aggregateRating": {\n    "@type": "AggregateRating",\n    "ratingValue": "99",\n    "bestRating": "100",\n    "ratingCount": "2500"\n  },\n  "slogan": "Navigating the digital transformation through bespoke creative solutions, providing a personal touch.",\n  "knowsAbout": [\n    "Web Design",\n    "Brand Identity",\n    "Product Design",\n    "SEO Marketing",\n    "UI/UX Design",\n    "Branding and Strategy",\n    "Content Marketing",\n    "Art Direction"\n  ],\n  "areaServed": {\n    "@type": "Place",\n    "name": "Worldwide"\n  },\n  "hasOfferCatalog": {\n    "@type": "OfferCatalog",\n    "name": "Digital Marketing Services",\n    "itemListElement": [\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "SEO Marketing",\n          "url": "/services/seo-marketing"\n        }\n      },\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "UI/UX Design",\n          "url": "/services/ui-ux-design"\n        }\n      },\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Branding and Strategy",\n          "url": "/services/branding-and-strategy"\n        }\n      },\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Content Marketing",\n          "url": "/services/content-marketing"\n        }\n      },\n      {\n        "@type": "Offer",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Art Direction",\n          "url": "/services/art-direct"\n        }\n      }\n    ]\n  },\n  "makesOffer": [\n    {\n      "@type": "Offer",\n      "name": "Starter Plan",\n      "description": "Ideal for startups and small teams building a solid digital foundation.",\n      "price": "899",\n      "priceCurrency": "USD",\n      "priceSpecification": {\n        "@type": "UnitPriceSpecification",\n        "price": "899",\n        "priceCurrency": "USD",\n        "unitText": "monthly"\n      },\n      "url": "/product/starter-plan"\n    },\n    {\n      "@type": "Offer",\n      "name": "Premium Plan",\n      "description": "Designed for expanding businesses seeking to enhance their digital presence.",\n      "price": "3999",\n      "priceCurrency": "USD",\n      "priceSpecification": {\n        "@type": "UnitPriceSpecification",\n        "price": "3999",\n        "priceCurrency": "USD",\n        "unitText": "monthly"\n      },\n      "url": "/product/premium-plan"\n    },\n    {\n      "@type": "Offer",\n      "name": "Enterprise Plan",\n      "description": "Tailored for large organizations requiring a robust digital ecosystem with strategic insights.",\n      "price": "8999",\n      "priceCurrency": "USD",\n      "priceSpecification": {\n        "@type": "UnitPriceSpecification",\n        "price": "8999",\n        "priceCurrency": "USD",\n        "unitText": "monthly"\n      },\n      "url": "/product/enterprise-plan"\n    }\n  ]\n}',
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
              <Link
                to={"/"}
                aria-current="page"
                className="nav-logo-link w-nav-brand w--current"
              >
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
                    aria-current="page"
                    className="menu-item w-inline-block w--current"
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
        <section className="section hero-v1">
          <div className="w-layout-blockcontainer container is-large w-container">
            <div className="hero-v1-wrapper">
              <div className="hero-v1-head">
                <div className="hero-v1-title-wrap margin-bottom-10">
                  <div className="hero-v1-title-box">
                    <h1 className="hero-v1-title _01">martin</h1>
                    <div className="hero-v1-title _02">martin</div>
                  </div>
                  <div className="hero-v1-ellips-wrap">
                    <img
                      src="/images/69e676d131711fbfe151329d_Hero_20V1_20Ellips.dddf1.svg"
                      loading="lazy"
                      alt="Hero V1 Ellips "
                      className="hero-v1-ellips"
                    />
                  </div>
                  <div className="hero-v1-title-box">
                    <h2 className="hero-v1-title _01">DE</h2>
                    <div className="hero-v1-title _02">DE</div>
                  </div>
                </div>
                <div className="hero-v1-title-wrap flex-align-bottom">
                  <div className="hero-v1-details-wrap">
                    <p className="hero-v1-details">
                      Only.
                      <br />
                      From Me To You.
                      <br />
                      Always Responsive.
                    </p>
                  </div>
                  <div className="hero-v1-title-box">
                    <h2 className="hero-v1-title _01">Astrox</h2>
                    <div className="hero-v1-title _02">Astrox</div>
                  </div>
                </div>
              </div>
              <div className="hero-v1-wrap flex-h">
                <div className="hero-bottom-split left">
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
                        data-wf--button--variant="primary-full"
                        data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                        data-wf-variant-state="d47b8bd1-8355-66ea-e903-4c28b882c5cf"
                        className="button w-variant-d47b8bd1-8355-66ea-e903-4c28b882c5cf w-inline-block"
                      >
                        <div className="button-inner">
                          <div className="button-text _01">Start A Project</div>
                          <div className="button-text _02">Start A Project</div>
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
                <div className="hero-bottom-split">
                  <Link
                    to={"/projects"}
                    className="hero-v1-card w-inline-block"
                  >
                    <div className="hero-v1-card-split">
                      <div className="label is-white">projects</div>
                      <div className="hero-v1-card-arrow">
                        <img
                          src="/images/69e67f068bbdca956a31eb5c_Hero_20V1_20Card_20Arrow.dddf1.svg"
                          loading="lazy"
                          alt="Hero V1 Card Icon"
                          className="hero-v1-card-arrow-img _01"
                        />
                        <img
                          src="/images/69fdba74340140c4a51533bf_Arrow.dddf1.svg"
                          loading="lazy"
                          alt="Hero V1 Card Icon"
                          className="hero-v1-card-arrow-img _02"
                        />
                      </div>
                    </div>
                    <div className="hero-v1-card-split">
                      <div className="hero-v1-card-number">
                        <div className="hero-v1-card-number-text">06</div>
                        <div className="hero-v1-card-number-text">+</div>
                      </div>
                      <div className="hero-v1-card-text">&copy;2020 - 2026</div>
                    </div>
                  </Link>
                </div>
              </div>
              <img
                src="/images/69e681ab732c827a2e2feeb0_Hero_20Img.dddf1.webp"
                loading="lazy"
                sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                srcSet="/images/69e681ab732c827a2e2feeb0_Hero_20Img-p-500.dddf1.webp 500w, /images/69e681ab732c827a2e2feeb0_Hero_20Img-p-800.dddf1.webp 800w, /images/69e681ab732c827a2e2feeb0_Hero_20Img-p-1080.dddf1.webp 1080w, /images/69e681ab732c827a2e2feeb0_Hero_20Img.dddf1.webp 1400w"
                alt="Hero V1 Img"
                className="hero-v1-img responsive-off"
              />
              <div className="hero-v1-line">
                <div className="hero-v1-border"></div>
                <div className="hero-v1-border center"></div>
                <div className="hero-v1-border"></div>
              </div>
            </div>
          </div>
          <div className="hero-v1-bg">
            <img
              src="/images/69e681ab732c827a2e2feeb0_Hero_20Img.dddf1.webp"
              loading="lazy"
              sizes="(max-width: 1400px) 100vw, 1400px"
              srcSet="/images/69e681ab732c827a2e2feeb0_Hero_20Img-p-500.dddf1.webp 500w, /images/69e681ab732c827a2e2feeb0_Hero_20Img-p-800.dddf1.webp 800w, /images/69e681ab732c827a2e2feeb0_Hero_20Img-p-1080.dddf1.webp 1080w, /images/69e681ab732c827a2e2feeb0_Hero_20Img.dddf1.webp 1400w"
              alt="Hero V1 Img"
              className="hero-v1-img responsive-on"
            />
            <div
              data-poster-url="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5b5005b10f2aeadab565_GettyImages_poster.0000000.jpg"
              data-video-urls="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5b5005b10f2aeadab565_GettyImages_mp4.mp4,https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5b5005b10f2aeadab565_GettyImages_webm.webm"
              data-autoplay="true"
              data-loop="true"
              data-wf-ignore="true"
              className="hero-v1-bg-video w-background-video w-background-video-atom"
            >
              <video
                id="8f67c17f-c2c3-e43e-2302-dc4bed2a9ccf-video"
                autoPlay
                loop
                style={{
                  backgroundImage:
                    'url("/images/69e614e71c223e791e57b46e_2F69fc5b5005b10f2aeadab565_GettyImages_poster.0000000.e782b.jpg")',
                }}
                muted
                playsInline
                data-wf-ignore="true"
                data-object-fit="cover"
              >
                <source
                  src="/assets/69e614e71c223e791e57b46e_2F69fc5b5005b10f2aeadab565_GettyImages_mp4.e782b.mp4"
                  data-wf-ignore="true"
                />
                <source
                  src="/assets/69e614e71c223e791e57b46e_2F69fc5b5005b10f2aeadab565_GettyImages_webm.e782b.webm"
                  data-wf-ignore="true"
                />
              </video>
            </div>
          </div>
        </section>
        <section className="section about-v1">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="about-v1-wrapper">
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
              <div className="about-v1-wrap flex-h">
                <div className="about-v1-left">
                  <h3 className="title-xl">
                    About Martin from{" "}
                    <span className="is-gray-100">Astrox</span>
                  </h3>
                </div>
                <div className="about-v1-right">
                  <div data-fill="color" className="about-v1-right-title">
                    Full-service maketing studio that loves making beautiful
                    websites and premium products. We're really good at creating
                    brands, designing cool stuff, and making things work right.
                  </div>
                </div>
              </div>
              <div className="about-v1-wrap flex-h align-bottom">
                <div className="about-v1-left width-full">
                  <Link
                    to={"/about"}
                    data-wf--button--variant="primary"
                    data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                    data-wf-variant-state="base"
                    className="button w-inline-block"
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
                      <div className="button-bg _01"></div>
                      <div className="button-bg _02"></div>
                    </div>
                  </Link>
                </div>
                <div className="about-v1-right flex-h">
                  <div className="about-v1-details-wrap">
                    <p className="text-regular">
                      I strive to make my designs better inspired &nbsp;peoples
                      forced them to think about them and feel deep emotions.
                    </p>
                  </div>
                  <div className="about-v1-details-wrap">
                    <p className="text-regular">
                      Every project is an opportunity for me express himself and
                      give people a new one look at the surrounding world.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-scroll="fade" className="ticker-wrap">
            <div className="ticker padding-top-90">
              <div ticker-item="" className="ticker-item">
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd0ef0d8ed248bd13a0_about_20ticker_20img-3.dddf1.webp"
                    loading="lazy"
                    alt="Ticker Item Img"
                    className="ticker-item-img"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4.dddf1.webp"
                    loading="lazy"
                    sizes="(max-width: 560px) 100vw, 560px"
                    srcSet="/images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4-p-500.dddf1.webp 500w, /images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4.dddf1.webp 560w"
                    alt="Ticker Item Img"
                    className="ticker-item-img max-height"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd08405543df9c78b7d_about_20ticker_20img-5.dddf1.webp"
                    loading="lazy"
                    alt="Ticker Item Img"
                    className="ticker-item-img"
                  />
                </div>
              </div>
              <div ticker-item="" className="ticker-item">
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd0ef0d8ed248bd13a0_about_20ticker_20img-3.dddf1.webp"
                    loading="lazy"
                    alt="Ticker Item Img"
                    className="ticker-item-img"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4.dddf1.webp"
                    loading="lazy"
                    sizes="(max-width: 560px) 100vw, 560px"
                    srcSet="/images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4-p-500.dddf1.webp 500w, /images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4.dddf1.webp 560w"
                    alt="Ticker Item Img"
                    className="ticker-item-img max-height"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd08405543df9c78b7d_about_20ticker_20img-5.dddf1.webp"
                    loading="lazy"
                    alt="Ticker Item Img"
                    className="ticker-item-img"
                  />
                </div>
              </div>
              <div ticker-item="" className="ticker-item">
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd0ef0d8ed248bd13a0_about_20ticker_20img-3.dddf1.webp"
                    loading="lazy"
                    alt="Ticker Item Img"
                    className="ticker-item-img"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4.dddf1.webp"
                    loading="lazy"
                    sizes="(max-width: 560px) 100vw, 560px"
                    srcSet="/images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4-p-500.dddf1.webp 500w, /images/69f08bd124c3241129cc011a_d707b64e73c28f558db48fe69326ff05_about_20ticker_20img-4.dddf1.webp 560w"
                    alt="Ticker Item Img"
                    className="ticker-item-img max-height"
                  />
                </div>
                <div className="ticker-item-inner">
                  <img
                    src="/images/69f08bd08405543df9c78b7d_about_20ticker_20img-5.dddf1.webp"
                    loading="lazy"
                    alt="Ticker Item Img"
                    className="ticker-item-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section project-v1">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="section-title-wrapper">
              <div className="section-title-left">
                <div
                  data-wf--sub-title--variant="black"
                  className="sub-title-wrap"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">projects</div>
                  </div>
                </div>
                <div
                  section-tilte="animate"
                  data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"
                  data-wf-variant-state="base"
                  className="section-title-wrap"
                >
                  <h2 section-title="" className="title-xxl _01">
                    &copy;Featured
                  </h2>
                  <h2 className="title-xxl _02">Works</h2>
                </div>
              </div>
              <div className="section-title-right">
                <div className="label">&copy;2020 - 2026 (64)</div>
              </div>
            </div>
            <div className="project-v1-wrapper">
              <div data-scroll="fade" className="project-v1-left">
                <Link
                  to={"/projects"}
                  data-wf--button--variant="primary"
                  data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                  data-wf-variant-state="base"
                  className="button w-inline-block"
                >
                  <div className="button-inner">
                    <div className="button-text _01">Explore All Projects</div>
                    <div className="button-text _02">Explore All Projects</div>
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
              <div className="project-v1-right">
                <div className="project-v1-wrap">
                  <div className="project-v1-item-wrap">
                    <div className="project-cl-wrap w-dyn-list">
                      <div role="list" className="project-cl w-dyn-items">
                        <div
                          role="listitem"
                          className="project-cl-item w-dyn-item"
                        >
                          <div data-scroll="fade" className="project-v1-item">
                            <div className="project-v1-item-left">
                              <div className="project-v1-item-head-wrap">
                                <div className="project-v1-title-flex">
                                  <div className="project-v1-title-wrap">
                                    <Link
                                      to={"/projects/engam"}
                                      aria-label="true"
                                      className="project-v1-title"
                                    >
                                      Engam
                                    </Link>
                                  </div>
                                  <Link
                                    to={"/projects/engam"}
                                    className="project-v1-arrow-wrap w-inline-block"
                                  >
                                    <img
                                      src="/images/69e79bec82bd4504a34d2953_Project_20V1_20Arrow.dddf1.svg"
                                      loading="lazy"
                                      alt="Project V1 Arrow"
                                      className="project-v1-arrow _01"
                                    />
                                    <img
                                      src="/images/69f1d9df6e8ed09b42766303_Project_20V1_20Arrow_20_1_.dddf1.svg"
                                      loading="lazy"
                                      alt="Project V1 Arrow"
                                      className="project-v1-arrow _02"
                                    />
                                  </Link>
                                </div>
                                <div className="project-v1-details-wrap">
                                  <p className="text-regular">
                                    A precision-driven platform for medical
                                    professionals to track patient recovery
                                    metrics using real-time biometric data and
                                    AI-led diagnostics.
                                  </p>
                                </div>
                              </div>
                              <div className="project-v1-item-ctg-wrap">
                                <div className="label">UX flow</div>
                                <div className="label">Data Visualization</div>
                                <div className="label">User Research</div>
                                <div className="label">BRAND STRATEGY</div>
                              </div>
                              <div className="project-v1-item-meta-wrap">
                                <div className="project-v1-meta-text">USA</div>
                                <div className="project-v1-meta-text">
                                  &copy;2026
                                </div>
                              </div>
                            </div>
                            <div className="project-v1-item-right">
                              <Link
                                to={"/projects/engam"}
                                className="project-v1-thumbnail-wrap w-inline-block"
                              >
                                <img
                                  src="/images/69ee2a7720b6501ed7d0a935_Project_20Thumbnail.52651.webp"
                                  loading="lazy"
                                  project-v1-thumbnail=""
                                  alt="Project V1 Thumbnail "
                                  sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                  srcSet="/images/69ee2a7720b6501ed7d0a935_Project_20Thumbnail-p-500.52651.webp 500w, /images/69ee2a7720b6501ed7d0a935_Project_20Thumbnail-p-800.52651.webp 800w, /images/69ee2a7720b6501ed7d0a935_Project_20Thumbnail-p-1080.52651.webp 1080w, /images/69ee2a7720b6501ed7d0a935_Project_20Thumbnail-p-1600.52651.webp 1600w, /images/69ee2a7720b6501ed7d0a935_Project_20Thumbnail.52651.webp 2070w"
                                  className="project-v1-thumbnail"
                                />
                                <div className="project-v1-categories">
                                  <div>Healthcare</div>
                                </div>
                                <div
                                  project-v1-btn=""
                                  className="project-v1-view-btn"
                                >
                                  <div>View</div>
                                </div>
                                <div className="project-v1-thumbnail-overlay"></div>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="project-v1-item-wrap">
                    <div className="project-cl-wrap w-dyn-list">
                      <div role="list" className="project-cl w-dyn-items">
                        <div
                          role="listitem"
                          className="project-cl-item w-dyn-item"
                        >
                          <div data-scroll="fade" className="project-v1-item">
                            <div className="project-v1-item-left left-to-right">
                              <div className="project-v1-item-head-wrap">
                                <div className="project-v1-title-flex">
                                  <div className="project-v1-title-wrap">
                                    <Link
                                      to={"/projects/wuuls-queix"}
                                      aria-label="true"
                                      className="project-v1-title"
                                    >
                                      Wuuls Queix
                                    </Link>
                                  </div>
                                  <Link
                                    to={"/projects/wuuls-queix"}
                                    className="project-v1-arrow-wrap w-inline-block"
                                  >
                                    <img
                                      src="/images/69e79bec82bd4504a34d2953_Project_20V1_20Arrow.dddf1.svg"
                                      loading="lazy"
                                      alt="Project V1 Arrow"
                                      className="project-v1-arrow _01"
                                    />
                                    <img
                                      src="/images/69f1d9df6e8ed09b42766303_Project_20V1_20Arrow_20_1_.dddf1.svg"
                                      loading="lazy"
                                      alt="Project V1 Arrow"
                                      className="project-v1-arrow _02"
                                    />
                                  </Link>
                                </div>
                                <div className="project-v1-details-wrap">
                                  <p className="text-regular">
                                    An enterprise-level cloud solution designed
                                    to streamline asynchronous team
                                    collaboration and automate complex project
                                    workflows.
                                  </p>
                                </div>
                              </div>
                              <div className="project-v1-item-ctg-wrap">
                                <div className="label">Web Application</div>
                                <div className="label">System Architecture</div>
                                <div className="label">Brand Identity</div>
                                <div className="label">Product Strategy</div>
                              </div>
                              <div className="project-v1-item-meta-wrap">
                                <div className="project-v1-meta-text">
                                  Germany
                                </div>
                                <div className="project-v1-meta-text">
                                  &copy;2026
                                </div>
                              </div>
                            </div>
                            <div className="project-v1-item-right padding-right">
                              <Link
                                to={"/projects/wuuls-queix"}
                                className="project-v1-thumbnail-wrap w-inline-block"
                              >
                                <img
                                  src="/images/69ee30661709f419eaa6a7d1_Project_20Thumbnail-1.52651.webp"
                                  loading="lazy"
                                  project-v1-thumbnail=""
                                  alt="Project V1 Thumbnail "
                                  sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                  srcSet="/images/69ee30661709f419eaa6a7d1_Project_20Thumbnail-1-p-500.52651.webp 500w, /images/69ee30661709f419eaa6a7d1_Project_20Thumbnail-1-p-800.52651.webp 800w, /images/69ee30661709f419eaa6a7d1_Project_20Thumbnail-1-p-1080.52651.webp 1080w, /images/69ee30661709f419eaa6a7d1_Project_20Thumbnail-1-p-1600.52651.webp 1600w, /images/69ee30661709f419eaa6a7d1_Project_20Thumbnail-1.52651.webp 2070w"
                                  className="project-v1-thumbnail"
                                />
                                <div className="project-v1-categories">
                                  <div>saas</div>
                                </div>
                                <div
                                  project-v1-btn=""
                                  className="project-v1-view-btn"
                                >
                                  <div>View</div>
                                </div>
                                <div className="project-v1-thumbnail-overlay"></div>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="project-v1-item-wrap">
                    <div className="project-cl-wrap w-dyn-list">
                      <div role="list" className="project-cl w-dyn-items">
                        <div
                          role="listitem"
                          className="project-cl-item w-dyn-item"
                        >
                          <div data-scroll="fade" className="project-v1-item">
                            <div className="project-v1-item-left">
                              <div className="project-v1-item-head-wrap">
                                <div className="project-v1-title-flex">
                                  <div className="project-v1-title-wrap">
                                    <Link
                                      to={"/projects/live-qora"}
                                      aria-label="true"
                                      className="project-v1-title"
                                    >
                                      Live Qora
                                    </Link>
                                  </div>
                                  <Link
                                    to={"/projects/live-qora"}
                                    className="project-v1-arrow-wrap w-inline-block"
                                  >
                                    <img
                                      src="/images/69e79bec82bd4504a34d2953_Project_20V1_20Arrow.dddf1.svg"
                                      loading="lazy"
                                      alt="Project V1 Arrow"
                                      className="project-v1-arrow _01"
                                    />
                                    <img
                                      src="/images/69f1d9df6e8ed09b42766303_Project_20V1_20Arrow_20_1_.dddf1.svg"
                                      loading="lazy"
                                      alt="Project V1 Arrow"
                                      className="project-v1-arrow _02"
                                    />
                                  </Link>
                                </div>
                                <div className="project-v1-details-wrap">
                                  <p className="text-regular">
                                    Engineering the future of automotive
                                    telemetry through integrated sensor hardware
                                    and high-performance driver feedback
                                    systems.
                                  </p>
                                </div>
                              </div>
                              <div className="project-v1-item-ctg-wrap">
                                <div className="label">Industrial Design</div>
                                <div className="label">Mobile Integration</div>
                                <div className="label">Embedded UI</div>
                                <div className="label">Market Analysis</div>
                              </div>
                              <div className="project-v1-item-meta-wrap">
                                <div className="project-v1-meta-text">
                                  Canada
                                </div>
                                <div className="project-v1-meta-text">
                                  &copy;2026
                                </div>
                              </div>
                            </div>
                            <div className="project-v1-item-right">
                              <Link
                                to={"/projects/live-qora"}
                                className="project-v1-thumbnail-wrap w-inline-block"
                              >
                                <img
                                  src="/images/69ee309b9651caedf8198933_Project_20Thumbnail-5.52651.webp"
                                  loading="lazy"
                                  project-v1-thumbnail=""
                                  alt="Project V1 Thumbnail "
                                  sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                  srcSet="/images/69ee309b9651caedf8198933_Project_20Thumbnail-5-p-500.52651.webp 500w, /images/69ee309b9651caedf8198933_Project_20Thumbnail-5-p-800.52651.webp 800w, /images/69ee309b9651caedf8198933_Project_20Thumbnail-5-p-1080.52651.webp 1080w, /images/69ee309b9651caedf8198933_Project_20Thumbnail-5.52651.webp 2070w"
                                  className="project-v1-thumbnail"
                                />
                                <div className="project-v1-categories">
                                  <div>hardware</div>
                                </div>
                                <div
                                  project-v1-btn=""
                                  className="project-v1-view-btn"
                                >
                                  <div>View</div>
                                </div>
                                <div className="project-v1-thumbnail-overlay"></div>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="project-v1-item-wrap responsive-off">
                    <div className="project-v1-item blank">
                      <div className="project-v1-item-left"></div>
                      <div className="project-v1-item-right"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section services-v1">
          <div className="w-layout-blockcontainer container w-container">
            <div className="services-v1-wrapper">
              <div className="services-v1-head">
                <div
                  data-wf--sub-title--variant="white"
                  className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">Service we provide</div>
                  </div>
                </div>
                <div className="label is-white">book a service</div>
              </div>
              <div className="services-v1-wrap">
                <div data-scroll="fade" className="services-v1-item-wrap">
                  <div className="services-cl-wrap w-dyn-list">
                    <div role="list" className="services-cl flex-v w-dyn-items">
                      <div
                        role="listitem"
                        className="services-cl-item w-dyn-item"
                      >
                        <div className="services-v1-item">
                          <Link
                            to={"/services/seo-marketing"}
                            services-title-01=""
                            className="services-v1-title-wrap w-inline-block"
                          >
                            <h2 className="title-xl">SEO Marketing</h2>
                            <div className="label margin-top-5">(01)</div>
                          </Link>
                          <Link
                            to={"/services/seo-marketing"}
                            services-ticker-01=""
                            className="services-v1-ticker-wrap w-inline-block"
                          >
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                SEO Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                          </Link>
                          <Link
                            to={"/services/seo-marketing"}
                            services-img-01=""
                            className="services-v1-thumbnail-wrap w-inline-block"
                          >
                            <img
                              src="/images/69f20e5194f424ea14c9ac9d_services_20thumbnail.52651.webp"
                              loading="lazy"
                              alt="Services V1 Thumbnail "
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet="/images/69f20e5194f424ea14c9ac9d_services_20thumbnail-p-500.52651.webp 500w, /images/69f20e5194f424ea14c9ac9d_services_20thumbnail-p-800.52651.webp 800w, /images/69f20e5194f424ea14c9ac9d_services_20thumbnail.52651.webp 990w"
                              className="services-v1-thumbnail"
                            />
                          </Link>
                        </div>
                      </div>
                      <div
                        role="listitem"
                        className="services-cl-item w-dyn-item"
                      >
                        <div className="services-v1-item">
                          <Link
                            to={"/services/ui-ux-design"}
                            services-title-01=""
                            className="services-v1-title-wrap w-inline-block"
                          >
                            <h2 className="title-xl">UI/UX Design</h2>
                            <div className="label margin-top-5">(01)</div>
                          </Link>
                          <Link
                            to={"/services/ui-ux-design"}
                            services-ticker-01=""
                            className="services-v1-ticker-wrap w-inline-block"
                          >
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                UI/UX Design
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                          </Link>
                          <Link
                            to={"/services/ui-ux-design"}
                            services-img-01=""
                            className="services-v1-thumbnail-wrap w-inline-block"
                          >
                            <img
                              src="/images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1.52651.png"
                              loading="lazy"
                              alt="Services V1 Thumbnail "
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet="/images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1-p-500.52651.png 500w, /images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1-p-800.52651.png 800w, /images/69f20d8d1b7f28b8e69090ad_services_20thumbnail-1.52651.png 990w"
                              className="services-v1-thumbnail"
                            />
                          </Link>
                        </div>
                      </div>
                      <div
                        role="listitem"
                        className="services-cl-item w-dyn-item"
                      >
                        <div className="services-v1-item">
                          <Link
                            to={"/services/branding-and-strategy"}
                            services-title-01=""
                            className="services-v1-title-wrap w-inline-block"
                          >
                            <h2 className="title-xl">Branding and Strategy</h2>
                            <div className="label margin-top-5">(01)</div>
                          </Link>
                          <Link
                            to={"/services/branding-and-strategy"}
                            services-ticker-01=""
                            className="services-v1-ticker-wrap w-inline-block"
                          >
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Branding and Strategy
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                          </Link>
                          <Link
                            to={"/services/branding-and-strategy"}
                            services-img-01=""
                            className="services-v1-thumbnail-wrap w-inline-block"
                          >
                            <img
                              src="/images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp"
                              loading="lazy"
                              alt="Services V1 Thumbnail "
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet="/images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail-p-500.52651.webp 500w, /images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp 660w"
                              className="services-v1-thumbnail"
                            />
                          </Link>
                        </div>
                      </div>
                      <div
                        role="listitem"
                        className="services-cl-item w-dyn-item"
                      >
                        <div className="services-v1-item">
                          <Link
                            to={"/services/content-marketing"}
                            services-title-01=""
                            className="services-v1-title-wrap w-inline-block"
                          >
                            <h2 className="title-xl">Content Marketing</h2>
                            <div className="label margin-top-5">(01)</div>
                          </Link>
                          <Link
                            to={"/services/content-marketing"}
                            services-ticker-01=""
                            className="services-v1-ticker-wrap w-inline-block"
                          >
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Content Marketing
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                          </Link>
                          <Link
                            to={"/services/content-marketing"}
                            services-img-01=""
                            className="services-v1-thumbnail-wrap w-inline-block"
                          >
                            <img
                              src="/images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_.52651.webp"
                              loading="lazy"
                              alt="Services V1 Thumbnail "
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet="/images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_-p-500.52651.webp 500w, /images/6a14a2e4474bc67ac1f213c4_service_20thumbnail_20_1_.52651.webp 660w"
                              className="services-v1-thumbnail"
                            />
                          </Link>
                        </div>
                      </div>
                      <div
                        role="listitem"
                        className="services-cl-item w-dyn-item"
                      >
                        <div className="services-v1-item">
                          <Link
                            to={"/services/art-direct"}
                            services-title-01=""
                            className="services-v1-title-wrap w-inline-block"
                          >
                            <h2 className="title-xl">Art Direct</h2>
                            <div className="label margin-top-5">(01)</div>
                          </Link>
                          <Link
                            to={"/services/art-direct"}
                            services-ticker-01=""
                            className="services-v1-ticker-wrap w-inline-block"
                          >
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                            <div className="services-v1-ticker-item">
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                              <div className="services-v1-ticker-tilte">
                                Art Direct
                              </div>
                              <div className="services-v1-ticker-tilte">-</div>
                            </div>
                          </Link>
                          <Link
                            to={"/services/art-direct"}
                            services-img-01=""
                            className="services-v1-thumbnail-wrap w-inline-block"
                          >
                            <img
                              src="/images/69f20d05851cd85c43c63032_services_20thumbnail-4.52651.webp"
                              loading="lazy"
                              alt="Services V1 Thumbnail "
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet="/images/69f20d05851cd85c43c63032_services_20thumbnail-4-p-500.52651.webp 500w, /images/69f20d05851cd85c43c63032_services_20thumbnail-4-p-800.52651.webp 800w, /images/69f20d05851cd85c43c63032_services_20thumbnail-4.52651.webp 990w"
                              className="services-v1-thumbnail"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-scroll="fade" className="button-wrap">
                  <Link
                    to={"/services"}
                    data-wf--button--variant="primary-white"
                    data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                    data-wf-variant-state="71e1ed7e-cea8-8282-8baf-cbf1e9d409b1"
                    className="button w-inline-block"
                  >
                    <div className="button-inner">
                      <div className="button-text _01">
                        Explore All Services
                      </div>
                      <div className="button-text _02 w-variant-71e1ed7e-cea8-8282-8baf-cbf1e9d409b1">
                        Explore All Services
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
          <div className="services-v1-bg">
            <div className="services-v1-overlay"></div>
            <div
              data-poster-url="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_poster.0000000.jpg"
              data-video-urls="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_mp4.mp4,https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc5c64ad27c4963bd10bb7_Maelstrom_Dark_webm.webm"
              data-autoplay="true"
              data-loop="true"
              data-wf-ignore="true"
              className="services-v1-bg-video w-background-video w-background-video-atom"
            >
              <video
                id="a41a91e3-bd75-db2d-6002-b582d310c7b6-video"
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
        <section className="section core">
          <div className="w-layout-blockcontainer container w-container">
            <div className="core-content">
              <div className="core-wrapper">
                <div data-scroll="fade" className="core-head-wraper">
                  <div
                    data-wf--sub-title--variant="black"
                    className="sub-title-wrap"
                  >
                    <div className="sub-title-inner">
                      <div className="sub-title-dot"></div>
                      <div className="sub-title-text">CORE VALUE</div>
                    </div>
                    <div className="sub-title-margin"></div>
                  </div>
                  <h2 className="title-xl">
                    Trusted by Brands from{" "}
                    <span className="is-gray-100">Worldwide</span>
                  </h2>
                </div>
                <div data-scroll="fade" className="core-card-wrapper">
                  <div className="core-card-wrap">
                    <div
                      data-wf--core-card--variant="white"
                      className="core-card"
                    >
                      <div className="core-card-icon-wrap">
                        <img
                          loading="lazy"
                          src="/images/69ecd4ea8989b549c071263d_Choose_20Item_20Logo.dddf1.svg"
                          alt="Core Card Icon "
                          className="core-card-icon"
                        />
                      </div>
                      <div className="core-card-box-wrap">
                        <div className="core-card-title-wrap">
                          <div className="core-card-title margin-bottom-10">
                            <h3 className="title-m">Transparent Pricing</h3>
                          </div>
                          <p className="text-regular">
                            We believe in total clarity from day one.
                            You&rsquo;ll receive detailed, upfront quotes with
                            no hidden fees or surprise invoices.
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
                    <div
                      data-wf--core-card--variant="black"
                      className="core-card w-variant-5b37cfbc-95e7-84c8-a617-ccfdec29901a"
                    >
                      <div className="core-card-icon-wrap">
                        <img
                          loading="lazy"
                          src="/images/69fdeada1569da25f01240f4_Core_20Card_20Icon-3.dddf1.svg"
                          alt="Core Card Icon "
                          className="core-card-icon"
                        />
                      </div>
                      <div className="core-card-box-wrap w-variant-5b37cfbc-95e7-84c8-a617-ccfdec29901a">
                        <div className="core-card-title-wrap">
                          <div className="core-card-title margin-bottom-10">
                            <h3 className="title-m">24/7 Live Collaboration</h3>
                          </div>
                          <p className="text-regular w-variant-5b37cfbc-95e7-84c8-a617-ccfdec29901a">
                            Design shouldn't happen in a vacuum. We provide a
                            seamless feedback loop where you can track progress
                            in real-time and communicate.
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
                    <div
                      data-wf--core-card--variant="white"
                      className="core-card"
                    >
                      <div className="core-card-icon-wrap">
                        <img
                          loading="lazy"
                          src="/images/69fdeada2456b243f982586b_Core_20Card_20Icon.dddf1.svg"
                          alt="Core Card Icon "
                          className="core-card-icon"
                        />
                      </div>
                      <div className="core-card-box-wrap">
                        <div className="core-card-title-wrap">
                          <div className="core-card-title margin-bottom-10">
                            <h3 className="title-m">High-Quality Output</h3>
                          </div>
                          <p className="text-regular">
                            Excellence is our baseline, pixel and line of code
                            undergoes rigorous quality assurance to ensure your
                            project isn't just aesthetically pleasing.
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
                            <h3 className="title-m">Conversion Focused</h3>
                          </div>
                          <p className="text-regular w-variant-a70868f3-4178-1ccd-a535-9c5e8c9e8007">
                            Good design is beautiful; great design sells. We
                            integrate user psychology and data-driven layouts to
                            guide your visitors toward action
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
                    <div
                      data-wf--core-card--variant="white"
                      className="core-card"
                    >
                      <div className="core-card-icon-wrap">
                        <img
                          loading="lazy"
                          src="/images/69fdeadac404352cc79830c2_Core_20Card_20Icon-1.dddf1.svg"
                          alt="Core Card Icon "
                          className="core-card-icon"
                        />
                      </div>
                      <div className="core-card-box-wrap">
                        <div className="core-card-title-wrap">
                          <div className="core-card-title margin-bottom-10">
                            <h3 className="title-m">Strategic Planning</h3>
                          </div>
                          <p className="text-regular">
                            We don't just jump into the "pretty" stuff. We craft
                            tailored strategies that align with your business
                            goals and target audience perfectly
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
            </div>
          </div>
        </section>
        <section
          data-wf-component-id="1a5e602d-0efa-1801-7df4-1369857211b7"
          data-wf-variant-state="base"
          className="section collab"
        >
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="collab-head-wrap">
              <div className="collab-head-left">
                <div
                  data-wf--sub-title--variant="black"
                  className="sub-title-wrap"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">collaboration</div>
                  </div>
                </div>
                <div className="trusted-head-inner">
                  <h2 data-fill="color" className="title-l is-gray-100">
                    Trusted by brands and believe marketing isn&rsquo;t about
                    selling it&rsquo;s about connecting.
                  </h2>
                </div>
              </div>
              <div className="collab-head-right">
                <div className="collab-head-label">100+</div>
              </div>
            </div>
          </div>
          <div data-scroll="fade" className="collab-ticker">
            <div className="collab-ticker-inner">
              <div className="collab-ticker-item">
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">01.</div>
                  <img
                    src="/images/69e8db6d2eff018cd049b9e5_Trusted_20Ticker_20Logo-5.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Logoipsum</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">02.</div>
                  <img
                    src="/images/69e8db6d1d481dd87f0f9381_Trusted_20Ticker_20Logo.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Interlock</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">03.</div>
                  <img
                    src="/images/69e8db6d65f0ce8c352fb491_Trusted_20Ticker_20Logo-1.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Catelog</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">04.</div>
                  <img
                    src="/images/69e8db6d124c3b6c56176f91_Trusted_20Ticker_20Logo-2.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Sisyphus</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">05.</div>
                  <img
                    src="/images/69e8db6d9607c385b10e809d_Trusted_20Ticker_20Logo-3.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Acme Corp</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">06.</div>
                  <img
                    src="/images/69e8db6dc15f4d91b16f6bc7_Trusted_20Ticker_20Logo-4.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Galileo</div>
                </div>
              </div>
              <div className="collab-ticker-item">
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">01.</div>
                  <img
                    src="/images/69e8db6d2eff018cd049b9e5_Trusted_20Ticker_20Logo-5.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Logoipsum</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">02.</div>
                  <img
                    src="/images/69e8db6d1d481dd87f0f9381_Trusted_20Ticker_20Logo.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Interlock</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">03.</div>
                  <img
                    src="/images/69e8db6d65f0ce8c352fb491_Trusted_20Ticker_20Logo-1.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Catelog</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">04.</div>
                  <img
                    src="/images/69e8db6d124c3b6c56176f91_Trusted_20Ticker_20Logo-2.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Sisyphus</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">05.</div>
                  <img
                    src="/images/69e8db6d9607c385b10e809d_Trusted_20Ticker_20Logo-3.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Acme Corp</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">06.</div>
                  <img
                    src="/images/69e8db6dc15f4d91b16f6bc7_Trusted_20Ticker_20Logo-4.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Galileo</div>
                </div>
              </div>
              <div className="collab-ticker-item">
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">01.</div>
                  <img
                    src="/images/69e8db6d2eff018cd049b9e5_Trusted_20Ticker_20Logo-5.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Logoipsum</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">02.</div>
                  <img
                    src="/images/69e8db6d1d481dd87f0f9381_Trusted_20Ticker_20Logo.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Interlock</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">03.</div>
                  <img
                    src="/images/69e8db6d65f0ce8c352fb491_Trusted_20Ticker_20Logo-1.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Catelog</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">04.</div>
                  <img
                    src="/images/69e8db6d124c3b6c56176f91_Trusted_20Ticker_20Logo-2.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Sisyphus</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">05.</div>
                  <img
                    src="/images/69e8db6d9607c385b10e809d_Trusted_20Ticker_20Logo-3.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Acme Corp</div>
                </div>
                <div className="collab-ticker-card">
                  <div className="collab-ticker-text">06.</div>
                  <img
                    src="/images/69e8db6dc15f4d91b16f6bc7_Trusted_20Ticker_20Logo-4.dddf1.svg"
                    loading="lazy"
                    alt="Trusted Ticker Logo"
                    className="collab-ticker-logo"
                  />
                  <div className="collab-ticker-title">Galileo</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="why-stats">
          <section className="section why">
            <div
              data-large-title="animate"
              data-wf--large-title-box--variant="is-orange"
              data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"
              data-wf-variant-state="base"
              className="large-title-wrap"
            >
              <h2 large-title-01="" className="large-title _01">
                Why astrox
              </h2>
              <h2 large-title-02="" className="large-title _02">
                Why astrox
              </h2>
            </div>
            <div className="why-main-wrap">
              <div className="w-layout-blockcontainer container is-large w-container">
                <div data-scroll="fade" className="why-wrapper">
                  <p className="text-regular is-white-70">
                    We thrive on turning imaginative concepts into user-friendly
                    digital solutions. Whether it's a sleek website, a
                    user-friendly app, or a brand identity, we focus on creating
                    designs that not only look great but also resonate with your
                    audience.
                  </p>
                  <div className="why-info-wrap">
                    <div className="why-info">
                      <img
                        loading="lazy"
                        src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                        alt="Why Info Icon"
                        className="why-info-icon"
                      />
                      <div className="label is-white">Strategic Planning</div>
                    </div>
                    <div className="why-info">
                      <img
                        loading="lazy"
                        src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                        alt="Why Info Icon"
                        className="why-info-icon"
                      />
                      <div className="label is-white">Fast Delivery</div>
                    </div>
                    <div className="why-info">
                      <img
                        loading="lazy"
                        src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                        alt="Why Info Icon"
                        className="why-info-icon"
                      />
                      <div className="label is-white">Revenue generated</div>
                    </div>
                    <div className="why-info">
                      <img
                        loading="lazy"
                        src="/images/69e9f4f7bf63eb188e26d2a4_About_20V2_20Label_20Icon.dddf1.svg"
                        alt="Why Info Icon"
                        className="why-info-icon"
                      />
                      <div className="label is-white">
                        Transparent communication
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="section stats-v1">
            <div className="w-layout-blockcontainer container is-large w-container">
              <div data-scroll="fade" className="stats-v1-content">
                <div className="stats-v1-wrapper grid">
                  <div className="stats-v1-wrap _01">
                    <div className="stats-v1-single-wrap _01">
                      <div
                        data-wf--stats-v1-card--variant="card-number-01"
                        className="stats-v1-card"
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
                              className="title-xxl is-white counter"
                            >
                              39
                            </div>
                            <div
                              data-target="39"
                              className="title-xxl is-white"
                            >
                              +
                            </div>
                          </div>
                          <div className="label is-white">Countries Served</div>
                          <div className="text-regular is-white-70">
                            Trusted by clients across multiple industries
                            globally.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="stats-v1-wrap _02">
                    <div className="stats-v1-single-wrap _02">
                      <div
                        data-wf--stats-v1-card--variant="card-number-02"
                        className="stats-v1-card"
                      >
                        <div className="stats-card-dot-wrap">
                          <div className="stats-card-dot _01"></div>
                          <div className="stats-card-dot _02 w-variant-fb529dea-4239-6772-a9c1-b7d421a7d184"></div>
                          <div className="stats-card-dot _03"></div>
                          <div className="stats-card-dot _04"></div>
                        </div>
                        <div className="stats-card-content">
                          <div className="stats-card-counter">
                            <div
                              data-target="600"
                              className="title-xxl is-white counter"
                            >
                              600
                            </div>
                            <div
                              data-target="39"
                              className="title-xxl is-white"
                            >
                              +
                            </div>
                          </div>
                          <div className="label is-white">
                            Projects Delivered
                          </div>
                          <div className="text-regular is-white-70">
                            Successfully designed and launched projects across
                            multiple industries globally.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="stats-v1-wrap">
                    <div className="stats-v1-single-wrap _03">
                      <div
                        data-wf--stats-v1-card--variant="card-number-03"
                        className="stats-v1-card"
                      >
                        <div className="stats-card-dot-wrap">
                          <div className="stats-card-dot _01"></div>
                          <div className="stats-card-dot _02 w-variant-3a4e72e7-66a3-1544-97d3-62fbe833e501"></div>
                          <div className="stats-card-dot _03 w-variant-3a4e72e7-66a3-1544-97d3-62fbe833e501"></div>
                          <div className="stats-card-dot _04"></div>
                        </div>
                        <div className="stats-card-content">
                          <div className="stats-card-counter">
                            <div
                              data-target="99"
                              className="title-xxl is-white counter"
                            >
                              99
                            </div>
                            <div
                              data-target="39"
                              className="title-xxl is-white"
                            >
                              %
                            </div>
                          </div>
                          <div className="label is-white">
                            Client Satisfaction
                          </div>
                          <div className="text-regular is-white-70">
                            Proven track record of building designs &amp; apps
                            clients love.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="stats-v1-wrap _02">
                    <div className="stats-v1-single-wrap _04">
                      <div
                        data-wf--stats-v1-card--variant="card-number-04"
                        className="stats-v1-card"
                      >
                        <div className="stats-card-dot-wrap">
                          <div className="stats-card-dot _01"></div>
                          <div className="stats-card-dot _02 w-variant-a1ecafa2-3cbe-8ba7-28ea-3491146c5218"></div>
                          <div className="stats-card-dot _03 w-variant-a1ecafa2-3cbe-8ba7-28ea-3491146c5218"></div>
                          <div className="stats-card-dot _04 w-variant-a1ecafa2-3cbe-8ba7-28ea-3491146c5218"></div>
                        </div>
                        <div className="stats-card-content">
                          <div className="stats-card-counter">
                            <div
                              data-target="88"
                              className="title-xxl is-white counter"
                            >
                              88
                            </div>
                            <div
                              data-target="39"
                              className="title-xxl is-white"
                            >
                              %
                            </div>
                          </div>
                          <div className="label is-white">
                            Faster Development
                          </div>
                          <div className="text-regular is-white-70">
                            No-code tools and AI cut delivery time almost in
                            half.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div className="show-wrap">
            <div className="show-bg-inner">
              <div className="show-bg">
                <div
                  data-poster-url="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc6ae0161abea086265257_Getty_Images_poster.0000000.jpg"
                  data-video-urls="https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc6ae0161abea086265257_Getty_Images_mp4.mp4,https://cdn.prod.website-files.com/69e614e71c223e791e57b46e%2F69fc6ae0161abea086265257_Getty_Images_webm.webm"
                  data-autoplay="true"
                  data-loop="true"
                  data-wf-ignore="true"
                  className="show-bg-video w-background-video w-background-video-atom"
                >
                  <video
                    id="74c97d13-7af6-7468-3f04-7a66fb0b0357-video"
                    autoPlay
                    loop
                    style={{
                      backgroundImage:
                        'url("/images/69e614e71c223e791e57b46e_2F69fc6ae0161abea086265257_Getty_Images_poster.0000000.e782b.jpg")',
                    }}
                    muted
                    playsInline
                    data-wf-ignore="true"
                    data-object-fit="cover"
                  >
                    <source
                      src="/assets/69e614e71c223e791e57b46e_2F69fc6ae0161abea086265257_Getty_Images_mp4.e782b.mp4"
                      data-wf-ignore="true"
                    />
                    <source
                      src="/assets/69e614e71c223e791e57b46e_2F69fc6ae0161abea086265257_Getty_Images_webm.e782b.webm"
                      data-wf-ignore="true"
                    />
                  </video>
                </div>
                <div className="show-title-wrap">
                  <div className="show-title _01">showreel</div>
                  <div className="show-title _02"> 2026</div>
                  <div className="show-title _03">&nbsp;&#10148;</div>
                </div>
              </div>
            </div>
          </div>
          <div className="show-line">
            <div
              data-wf--bg-line--variant="padding-off-white-8"
              className="bg-line-wrap w-variant-07788b6e-b0d7-62cb-4a46-c8894660b782"
            >
              <div className="bg-line _01"></div>
              <div className="bg-line"></div>
              <div className="bg-line"></div>
              <div className="bg-line"></div>
            </div>
          </div>
        </div>
        <section className="section pricing-v1">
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
                <div
                  section-tilte="animate"
                  data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"
                  data-wf-variant-state="base"
                  className="section-title-wrap"
                >
                  <h2 section-title="" className="title-xxl _01">
                    &copy;Flexible
                  </h2>
                  <h2 className="title-xxl _02">Pricing</h2>
                </div>
              </div>
              <div className="section-title-right">
                <div className="label">#TRANSPARENT</div>
              </div>
            </div>
            <div data-scroll="fade" className="pricing-v1-wrapper">
              <div className="pricing-v1-left">
                <div className="pricing-v1-card-wrap _01">
                  <div className="w-dyn-list">
                    <div role="list" className="w-dyn-items">
                      <div role="listitem" className="w-dyn-item">
                        <div className="pricing-v1-card">
                          <div className="pricing-v1-card-split">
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
                                  <div className="pricing-toggle-label">
                                    Annual
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="pricing-v1-card-details-wrap">
                              <p className="text-regular">
                                Ideal for startups and small teams building a
                                solid digital foundation.
                              </p>
                            </div>
                          </div>
                          <div className="pricing-v1-card-split">
                            <div className="pricing-card-plan">
                              <div className="pricing-v2-price-wrap">
                                <div
                                  plan-01=""
                                  className="pricing-v2-card-price _01"
                                >
                                  899
                                </div>
                                <div
                                  plan-02=""
                                  className="pricing-v2-card-price _02"
                                >
                                  999
                                </div>
                              </div>
                              <div className="pricing-v2-card-duration">
                                /mo
                              </div>
                            </div>
                            <Link
                              to={"/product/starter-plan"}
                              className="pricing-card-btn w-inline-block"
                            >
                              <div>Start A Project</div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pricing-v1-card-wrap _02">
                  <div className="w-dyn-list">
                    <div role="list" className="w-dyn-items">
                      <div role="listitem" className="w-dyn-item">
                        <div className="pricing-v1-card">
                          <div className="pricing-v1-card-split">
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
                                  <div className="pricing-toggle-label">
                                    Annual
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="pricing-v1-card-details-wrap">
                              <p className="text-regular">
                                Designed for expanding businesses seeking to
                                enhance their digital presence.
                              </p>
                            </div>
                          </div>
                          <div className="pricing-v1-card-split">
                            <div className="pricing-card-plan">
                              <div className="pricing-v2-price-wrap">
                                <div
                                  plan-03=""
                                  className="pricing-v2-card-price _01"
                                >
                                  3999
                                </div>
                                <div
                                  plan-04=""
                                  className="pricing-v2-card-price _02"
                                >
                                  4999
                                </div>
                              </div>
                              <div className="pricing-v2-card-duration">
                                /mo
                              </div>
                            </div>
                            <Link
                              to={"/product/premium-plan"}
                              className="pricing-card-btn w-inline-block"
                            >
                              <div>Start A Project</div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pricing-v1-card-wrap _03">
                  <div className="w-dyn-list">
                    <div role="list" className="w-dyn-items">
                      <div role="listitem" className="w-dyn-item">
                        <div className="pricing-v1-card">
                          <div className="pricing-v1-card-split">
                            <div className="pricing-v2-card-head-wrap">
                              <div className="pricing-v2-card-head-inner">
                                <div className="sub-title">Enterprise Plan</div>
                              </div>
                              <div className="pricing-v2-card-head-inner">
                                <div className="pricing-toggle-wrap">
                                  <div
                                    pricing-toggle-03=""
                                    className="pricing-toggle"
                                  >
                                    <div
                                      switch-03=""
                                      className="pricing-toggle-switch"
                                    ></div>
                                  </div>
                                  <div className="pricing-toggle-label">
                                    Annual
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="pricing-v1-card-details-wrap">
                              <p className="text-regular">
                                Tailored for large organizations requiring a
                                robust digital ecosystem with strategic
                                insights.
                              </p>
                            </div>
                          </div>
                          <div className="pricing-v1-card-split">
                            <div className="pricing-card-plan">
                              <div className="pricing-v2-price-wrap">
                                <div
                                  plan-05=""
                                  className="pricing-v2-card-price _01"
                                >
                                  8999
                                </div>
                                <div
                                  plan-06=""
                                  className="pricing-v2-card-price _02"
                                >
                                  9999
                                </div>
                              </div>
                              <div className="pricing-v2-card-duration">
                                /mo
                              </div>
                            </div>
                            <Link
                              to={"/product/enterprise-plan"}
                              className="pricing-card-btn w-inline-block"
                            >
                              <div>Start A Project</div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pricing-v1-right">
                <div
                  data-current="Tab 1"
                  data-easing="ease"
                  data-duration-in="300"
                  data-duration-out="100"
                  className="pricing-v1-tabs w-tabs"
                >
                  <div className="pricing-v1-menu w-tab-menu">
                    <a
                      data-w-tab="Tab 1"
                      pricing-tabs-link-01=""
                      className="pricing-v1-tab-link w-inline-block w-tab-link w--current"
                    >
                      <div>Starter Plan</div>
                      <div className="text-regular text-white">
                        Best for Personal
                      </div>
                    </a>
                    <a
                      data-w-tab="Tab 2"
                      pricing-tabs-link-02=""
                      className="pricing-v1-tab-link w-inline-block w-tab-link"
                    >
                      <div>Premium Plan</div>
                      <div className="text-regular text-white">
                        Popular Plan
                      </div>
                    </a>
                    <a
                      data-w-tab="Tab 3"
                      pricing-tabs-link-03=""
                      className="pricing-v1-tab-link w-inline-block w-tab-link"
                    >
                      <div>Enterprise Plan</div>
                      <div className="text-regular text-white">
                        Specialized Plan
                      </div>
                    </a>
                  </div>
                  <div className="pricing-v1-content w-tab-content">
                    <div
                      data-w-tab="Tab 1"
                      className="w-tab-pane w--tab-active"
                    >
                      <div className="w-dyn-list">
                        <div role="list" className="w-dyn-items">
                          <div role="listitem" className="w-dyn-item">
                            <div className="pricing-card-list-title is-white">
                              What&rsquo;s included:
                            </div>
                            <ul role="list" className="pricing-card-list v1">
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
                                  Wireframe for project scope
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
                                  Design using Figma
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
                                  Implementation with Astrox
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div data-w-tab="Tab 2" className="w-tab-pane">
                      <div className="w-dyn-list">
                        <div role="list" className="w-dyn-items">
                          <div role="listitem" className="w-dyn-item">
                            <div className="pricing-card-list-title is-white">
                              What&rsquo;s included:
                            </div>
                            <ul role="list" className="pricing-card-list v1">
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
                                  Wireframe for project scope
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
                                  Design using Figma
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
                                  Implementation with Astrox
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
                                  Remote / Online collaboration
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
                                  Delivery within weekdays only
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
                                  3 months support after launch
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
                                  Weekly Quality Check
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div data-w-tab="Tab 3" className="w-tab-pane">
                      <div className="w-dyn-list">
                        <div role="list" className="w-dyn-items">
                          <div role="listitem" className="w-dyn-item">
                            <div className="pricing-card-list-title is-white">
                              What&rsquo;s included:
                            </div>
                            <ul role="list" className="pricing-card-list v1">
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
            </div>
          </div>
        </section>
        <section className="section clients">
          <div className="w-layout-blockcontainer container w-container">
            <div data-scroll="fade" className="section-title-wrapper">
              <div className="section-title-left">
                <div
                  data-wf--sub-title--variant="white"
                  className="sub-title-wrap w-variant-509be724-2465-ab66-3a2a-fcbf6df82026"
                >
                  <div className="sub-title-inner">
                    <div className="sub-title-dot"></div>
                    <div className="sub-title-text">testimonials</div>
                  </div>
                </div>
                <h2 className="title-xxl is-white">Clients Observation</h2>
              </div>
              <div className="section-title-right">
                <div className="label is-white">2500+ Clients</div>
              </div>
            </div>
          </div>
          <div data-scroll="fade" className="clients-tabs-wrap">
            <div className="clients-tabs-link">
              <div className="clients-item">
                <div className="clients-item-split left">
                  <div className="clients-item-title">NovaX</div>
                </div>
                <div
                  clients-sevies-wrap=""
                  className="clients-item-split middle"
                >
                  <div className="label">Services</div>
                  <div className="clients-item-ctg-wrap">
                    <div className="clients-item-ctg">
                      <div className="label">WEB DESIGN</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">BRAND IDENTITY</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">PRODUCT DESIGN</div>
                    </div>
                  </div>
                </div>
                <div className="clients-item-split right">
                  <div className="clients-content">
                    <div clients-quote-wrap="" className="clients-quote-wrap">
                      <div className="clients-img-wrap">
                        <img
                          src="/images/69e8fe01bcae6c3d92666e46_Clients_20Img.dddf1.webp"
                          loading="lazy"
                          alt="Clients Img "
                          className="clients-img"
                        />
                      </div>
                      <p className="title-s mb">
                        &ldquo;Working with Astrox felt like partnering with a
                        team that truly understands modern digital presence.
                        Every detail was refined with precision, and the final
                        result elevated our brand beyond expectations.&rdquo;
                      </p>
                    </div>
                    <div className="clients-author-wrap">
                      <div className="clients-author-inner">
                        <div className="title-s is-white">Marvin McKinney</div>
                      </div>
                      <div className="clients-author-inner _02">
                        <div className="label">Brand Manager at novax</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="clients-arrow-wrap">
                  <img
                    src="/images/69e91af78ec01efa88cdb19f_b836061a24b6dfe7f5b9935c16bacf85_Clients_20Arrow_20_20White.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _01"
                  />
                  <img
                    src="/images/69e91af76ac2cab109cfffa8_f19821e794ea9f493f7cdb4f622beeac_Clients_20Arrow_20Red.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _02"
                  />
                </div>
              </div>
            </div>
            <div className="clients-tabs-link">
              <div className="clients-item">
                <div className="clients-item-split left">
                  <div className="clients-item-title">Wuuls Queix</div>
                </div>
                <div
                  clients-sevies-wrap=""
                  className="clients-item-split middle"
                >
                  <div className="label">Services</div>
                  <div className="clients-item-ctg-wrap">
                    <div className="clients-item-ctg">
                      <div className="label">WEB DESIGN</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">BRAND IDENTITY</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">PRODUCT DESIGN</div>
                    </div>
                  </div>
                </div>
                <div className="clients-item-split right">
                  <div className="clients-content">
                    <div clients-quote-wrap="" className="clients-quote-wrap">
                      <div className="clients-img-wrap">
                        <img
                          src="/images/69f8efbb5bacfa02ad8ba865_Client_20Img.dddf1.webp"
                          loading="lazy"
                          alt="Clients Img "
                          className="clients-img"
                        />
                      </div>
                      <p className="title-s mb">
                        &ldquo;We were looking for a partner who truly
                        understood branding at a strategic level, and they
                        exceeded that expectation. From visual identity to
                        website launch, everything felt cohesive and
                        premium.&rdquo;
                      </p>
                    </div>
                    <div className="clients-author-wrap">
                      <div className="clients-author-inner">
                        <div className="title-s is-white">Dianne Russell</div>
                      </div>
                      <div className="clients-author-inner _02">
                        <div className="label">Brand Manager at novax</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="clients-arrow-wrap">
                  <img
                    src="/images/69e91af78ec01efa88cdb19f_b836061a24b6dfe7f5b9935c16bacf85_Clients_20Arrow_20_20White.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _01"
                  />
                  <img
                    src="/images/69e91af76ac2cab109cfffa8_f19821e794ea9f493f7cdb4f622beeac_Clients_20Arrow_20Red.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _02"
                  />
                </div>
              </div>
            </div>
            <div className="clients-tabs-link">
              <div className="clients-item">
                <div className="clients-item-split left">
                  <div className="clients-item-title">Engam</div>
                </div>
                <div
                  clients-sevies-wrap=""
                  className="clients-item-split middle"
                >
                  <div className="label">Services</div>
                  <div className="clients-item-ctg-wrap">
                    <div className="clients-item-ctg">
                      <div className="label">WEB DESIGN</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">BRAND IDENTITY</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">PRODUCT DESIGN</div>
                    </div>
                  </div>
                </div>
                <div className="clients-item-split right">
                  <div className="clients-content">
                    <div clients-quote-wrap="" className="clients-quote-wrap">
                      <div className="clients-img-wrap">
                        <img
                          src="/images/69f8efda19c03b31a6009252_Client_20Img_20_1_.dddf1.webp"
                          loading="lazy"
                          alt="Clients Img "
                          className="clients-img"
                        />
                      </div>
                      <p className="title-s mb">
                        &ldquo;The collaboration felt like an extension of our
                        internal team. Their communication was consistent, their
                        timelines were clear, and their execution was flawless.
                        The final result positioned us stronger in the
                        market.&rdquo;
                      </p>
                    </div>
                    <div className="clients-author-wrap">
                      <div className="clients-author-inner">
                        <div className="title-s is-white">Wade Warren</div>
                      </div>
                      <div className="clients-author-inner _02">
                        <div className="label">Brand Manager at novax</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="clients-arrow-wrap">
                  <img
                    src="/images/69e91af78ec01efa88cdb19f_b836061a24b6dfe7f5b9935c16bacf85_Clients_20Arrow_20_20White.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _01"
                  />
                  <img
                    src="/images/69e91af76ac2cab109cfffa8_f19821e794ea9f493f7cdb4f622beeac_Clients_20Arrow_20Red.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _02"
                  />
                </div>
              </div>
            </div>
            <div className="clients-tabs-link">
              <div className="clients-item">
                <div className="clients-item-split left">
                  <div className="clients-item-title">Adox</div>
                </div>
                <div
                  clients-sevies-wrap=""
                  className="clients-item-split middle"
                >
                  <div className="label">Services</div>
                  <div className="clients-item-ctg-wrap">
                    <div className="clients-item-ctg">
                      <div className="label">WEB DESIGN</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">BRAND IDENTITY</div>
                    </div>
                    <div className="clients-item-ctg">
                      <div className="label">PRODUCT DESIGN</div>
                    </div>
                  </div>
                </div>
                <div className="clients-item-split right">
                  <div className="clients-content">
                    <div clients-quote-wrap="" className="clients-quote-wrap">
                      <div className="clients-img-wrap">
                        <img
                          src="/images/69f8f03f6ec6ab55639d00c4_clients_20img_20_1_.dddf1.webp"
                          loading="lazy"
                          alt="Clients Img "
                          className="clients-img"
                        />
                      </div>
                      <p className="title-s mb">
                        &ldquo;&ldquo;Their UI/UX expertise transformed our
                        product usability and significantly improved customer
                        engagement. The team listened carefully, provided
                        thoughtful recommendations, and delivered beyond
                        expectations.&rdquo;
                      </p>
                    </div>
                    <div className="clients-author-wrap">
                      <div className="clients-author-inner">
                        <div className="title-s is-white">Jenny Wilson</div>
                      </div>
                      <div className="clients-author-inner _02">
                        <div className="label">Brand Manager at novax</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="clients-arrow-wrap">
                  <img
                    src="/images/69e91af78ec01efa88cdb19f_b836061a24b6dfe7f5b9935c16bacf85_Clients_20Arrow_20_20White.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _01"
                  />
                  <img
                    src="/images/69e91af76ac2cab109cfffa8_f19821e794ea9f493f7cdb4f622beeac_Clients_20Arrow_20Red.dddf1.svg"
                    loading="lazy"
                    alt="Clients Arrow "
                    className="clients-arrow _02"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section blog-v1">
          <div className="w-layout-blockcontainer container is-large w-container">
            <div data-scroll="fade" className="blog-v1-head-wrap">
              <div className="blog-v1-head-left">
                <div className="blog-v1-head-split left">
                  <div
                    data-wf--sub-title--variant="black"
                    className="sub-title-wrap"
                  >
                    <div className="sub-title-inner">
                      <div className="sub-title-dot"></div>
                      <div className="sub-title-text">blogs</div>
                    </div>
                  </div>
                  <div className="label responsive-on">(05+)</div>
                </div>
                <div className="blog-v1-head-split right">
                  <h2 className="title-xl">
                    Powerful Journal for{" "}
                    <span className="is-gray-100">growing.</span>
                  </h2>
                  <Link
                    to={"/contact"}
                    data-wf--button--variant="primary-gray"
                    data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                    data-wf-variant-state="cf54e57c-6686-fdaa-a799-dc065763c003"
                    className="button w-variant-cf54e57c-6686-fdaa-a799-dc065763c003 w-inline-block"
                  >
                    <div className="button-inner">
                      <div className="button-text _01">Explore All Blogs</div>
                      <div className="button-text _02 w-variant-cf54e57c-6686-fdaa-a799-dc065763c003">
                        Explore All Blogs
                      </div>
                    </div>
                    <div className="button-inner arrow">
                      <img
                        loading="lazy"
                        src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                        alt="Button Arrow"
                        className="button-arrow _01 w-variant-cf54e57c-6686-fdaa-a799-dc065763c003"
                      />
                      <img
                        loading="lazy"
                        src="/images/69f8a5e30bc76ceb12f20b95_Button_20Arrow.dddf1.svg"
                        alt="Button Arrow"
                        className="button-arrow _02"
                      />
                    </div>
                    <div className="button-overlay">
                      <div className="button-bg w-variant-cf54e57c-6686-fdaa-a799-dc065763c003 _01"></div>
                      <div className="button-bg w-variant-cf54e57c-6686-fdaa-a799-dc065763c003 _02"></div>
                    </div>
                  </Link>
                </div>
              </div>
              <div className="blog-v1-head-right">
                <div className="label">(05+)</div>
              </div>
            </div>
            <div className="blog-v1-divder-wrap">
              <div className="blog-v1-divder"></div>
            </div>
            <div className="blog-v1-wrapper grid-col-4">
              <div
                id="w-node-f0f72e33-490d-bf45-a543-09da0be342b6-1e57b456"
                className="blog-v1-wrap"
              >
                <div className="blog-cl-wrap w-dyn-list">
                  <div
                    data-scroll="fade"
                    role="list"
                    className="blog-cl w-dyn-items"
                  >
                    <div role="listitem" className="blog-cl-item w-dyn-item">
                      <div className="blog-card">
                        <div className="blog-card-meta-wrap">
                          <div className="blog-card-meta-text">
                            April 26, 2026
                          </div>
                          <div className="blog-card-meta-text is-white">
                            marketing
                          </div>
                        </div>
                        <Link
                          to={
                            "/blogs/why-great-work-starts-with-great-people-at-the-speed-of-change"
                          }
                          className="blog-card-img-wrap w-inline-block"
                        >
                          <img
                            loading="lazy"
                            src="/images/69f35c0a2368d072b13a8d67_Blog_20V1_20Thumbnail.52651.webp"
                            alt="Blog V1 Card Thumbnail"
                            sizes="100vw"
                            srcSet="/images/69f35c0a2368d072b13a8d67_Blog_20V1_20Thumbnail-p-500.52651.webp 500w, /images/69f35c0a2368d072b13a8d67_Blog_20V1_20Thumbnail-p-800.52651.webp 800w, /images/69f35c0a2368d072b13a8d67_Blog_20V1_20Thumbnail-p-1080.52651.webp 1080w, /images/69f35c0a2368d072b13a8d67_Blog_20V1_20Thumbnail.52651.webp 1360w"
                            className="blog-card-thumbnail"
                          />
                        </Link>
                        <div className="blog-card-title-wrap">
                          <Link
                            to={
                              "/blogs/why-great-work-starts-with-great-people-at-the-speed-of-change"
                            }
                            className="blog-card-title"
                          >
                            Why great work starts with great people at the speed
                            of change.
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="blog-v1-wrap">
                <div className="blog-cl-wrap w-dyn-list">
                  <div
                    data-scroll="fade"
                    role="list"
                    className="blog-cl w-dyn-items"
                  >
                    <div role="listitem" className="blog-cl-item w-dyn-item">
                      <div className="blog-card">
                        <div className="blog-card-meta-wrap">
                          <div className="blog-card-meta-text">
                            April 26, 2026
                          </div>
                          <div className="blog-card-meta-text is-white">
                            marketing
                          </div>
                        </div>
                        <Link
                          to={
                            "/blogs/creative-chaos-how-we-make-ideas-happen-in-reality"
                          }
                          className="blog-card-img-wrap w-inline-block"
                        >
                          <img
                            loading="lazy"
                            src="/images/69f35c19f7a36bfcb2efed97_Blog_20V1_20Thumbnail-1.52651.webp"
                            alt="Blog V1 Card Thumbnail"
                            sizes="100vw"
                            srcSet="/images/69f35c19f7a36bfcb2efed97_Blog_20V1_20Thumbnail-1-p-500.52651.webp 500w, /images/69f35c19f7a36bfcb2efed97_Blog_20V1_20Thumbnail-1.52651.webp 660w"
                            className="blog-card-thumbnail"
                          />
                        </Link>
                        <div className="blog-card-title-wrap">
                          <Link
                            to={
                              "/blogs/creative-chaos-how-we-make-ideas-happen-in-reality"
                            }
                            className="blog-card-title"
                          >
                            Creative chaos: How we make ideas happen in reality.
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="blog-v1-wrap">
                <div className="blog-cl-wrap w-dyn-list">
                  <div
                    data-scroll="fade"
                    role="list"
                    className="blog-cl w-dyn-items"
                  >
                    <div role="listitem" className="blog-cl-item w-dyn-item">
                      <div className="blog-card">
                        <div className="blog-card-meta-wrap">
                          <div className="blog-card-meta-text">
                            April 26, 2026
                          </div>
                          <div className="blog-card-meta-text is-white">
                            design
                          </div>
                        </div>
                        <Link
                          to={
                            "/blogs/from-concept-to-click-design-that-converts-value"
                          }
                          className="blog-card-img-wrap w-inline-block"
                        >
                          <img
                            loading="lazy"
                            src="/images/69f35c20e6cf23db93adf28f_Blog_20V1_20Thumbnail-2.52651.webp"
                            alt="Blog V1 Card Thumbnail"
                            sizes="100vw"
                            srcSet="/images/69f35c20e6cf23db93adf28f_Blog_20V1_20Thumbnail-2-p-500.52651.webp 500w, /images/69f35c20e6cf23db93adf28f_Blog_20V1_20Thumbnail-2.52651.webp 660w"
                            className="blog-card-thumbnail"
                          />
                        </Link>
                        <div className="blog-card-title-wrap">
                          <Link
                            to={
                              "/blogs/from-concept-to-click-design-that-converts-value"
                            }
                            className="blog-card-title"
                          >
                            From concept to click: Design that converts value.
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
                    <Link
                      to={"/"}
                      aria-current="page"
                      className="footer-logo-link w-inline-block w--current"
                    >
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
                          data-wf-page-id="69e614e71c223e791e57b456"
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
                          aria-current="page"
                          className="footer-menu-item w-inline-block w--current"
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
                  <Link
                    to={"/"}
                    aria-current="page"
                    className="footer-copyright-link w--current"
                  >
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
