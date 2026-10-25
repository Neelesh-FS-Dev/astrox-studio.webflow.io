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

export default function BrandingAndStrategyPage() {
  return (
    <>
      <PageHead
        title={"Branding and Strategy - Astrox Ecommerce website template"}
        bodyClass={""}
        meta={[
          { charSet: "utf-8" },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "description",
          },
          {
            content:
              "Branding and Strategy - Astrox Ecommerce website template",
            property: "og:title",
          },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            property: "og:description",
          },
          {
            content:
              "../images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp",
            property: "og:image",
          },
          {
            content:
              "Branding and Strategy - Astrox Ecommerce website template",
            name: "twitter:title",
          },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "twitter:description",
          },
          {
            content:
              "../images/6a14a2a1409cf7e5e7d9e5bb_service_20thumbnail.52651.webp",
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
          "/css/astrox-studio.site.69f20b9a6f3e4efdba4f7f55.843cb7fba.opt.min.f939b.css",
        ]}
        headStyles={[
          'html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-divider), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-divider), [data-scroll="fade"], [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"]:is(.nav-menu-text._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"] :is(.nav-menu-text._02), :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.top, :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.botom, [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"]:is(.footer-menu-text._02), [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"] :is(.footer-menu-text._02), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"]:is(.title-xxl), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"] :is(.title-xxl), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"]:is([ large-title-02 ]), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"] :is([ large-title-02 ]), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-box), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-box), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-line), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-line), [ faq-item ] [ faq-panel ], [ faq-item ] [ faq-arrow-02 ], [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"]:is(.team-info), [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"] :is(.team-info), [ plan-02 ], [ plan-04 ], [ plan-06 ]) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"]:is(.expertise-item-img), [data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"] :is(.expertise-item-img)) {visibility: hidden !important;}}}',
          ".w-site-badge{display:none!important}",
        ]}
        jsonLd={[
          '{\n  "@context": "https://schema.org",\n  "@type": "WebPage",\n  "name": "Branding and Strategy",\n  "description": "We develop high-performance websites that are fast, secure, and scalable. Combining clean code with modern technologies, we transform designs into fully functional.",\n  "url": "/services/branding-and-strategy",\n  "inLanguage": "en",\n  "dateModified": "2026-06-28T15:38:42.885Z",\n  "datePublished": "2026-06-28T16:11:03.769Z",\n  "mainEntity": {\n    "@type": "Service",\n    "name": "Branding and Strategy",\n    "description": "We develop high-performance websites that are fast, secure, and scalable. Combining clean code with modern technologies, we transform designs into fully functional.",\n    "provider": {\n      "@type": "Organization",\n      "name": "Astrox"\n    },\n    "category": "Brand Strategy",\n    "offers": {\n      "@type": "Offer",\n      "price": "$3,500/mo",\n      "priceCurrency": "USD"\n    },\n    "image": "https://cdn.prod.website-files.com/69edf6f17d80a8cb23b3e5c1/6a14a2a1409cf7e5e7d9e5bb_service%20thumbnail.webp",\n    "serviceOutput": "Product Strategy,&nbsp;Product Design,&nbsp;Brand,&nbsp;Marketing Site"\n  }\n}',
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
        <section className="section services-single">
          <div className="w-layout-blockcontainer container w-container">
            <div data-banner="animate" className="services-single-head-wrap">
              <h1 banner-title="" className="title-xxl capitalize-none">
                Branding and Strategy
              </h1>
            </div>
            <div
              data-scroll="fade"
              data-wf--banner-info--variant="varsion-01"
              className="banner-info"
            >
              <div className="label _01">Keyword</div>
              <div className="label responsive">Site Audits</div>
              <div className="label">site optimization</div>
            </div>
            <div data-scroll="fade" className="services-single-main-img">
              <img
                className="parallax-img"
                src="/images/69f20e35084339e20053d050_services_20main-1_compressed.52651.webp"
                data-wf-component-id="eee89f7f-cdab-7838-c0f6-f0ad2857208c"
                alt="Parallax Img"
                parallax-img=""
                data-wf-variant-state="base"
                sizes="100vw"
                loading="lazy"
                srcSet="/images/69f20e35084339e20053d050_services_20main-1_compressed-p-500.52651.webp 500w, /images/69f20e35084339e20053d050_services_20main-1_compressed-p-800.52651.webp 800w, /images/69f20e35084339e20053d050_services_20main-1_compressed-p-1080.52651.webp 1080w, /images/69f20e35084339e20053d050_services_20main-1_compressed-p-1600.52651.webp 1600w, /images/69f20e35084339e20053d050_services_20main-1_compressed-p-2000.52651.webp 2000w, /images/69f20e35084339e20053d050_services_20main-1_compressed-p-2600.52651.webp 2600w, /images/69f20e35084339e20053d050_services_20main-1_compressed.52651.webp 2800w"
              />
            </div>
            <div className="services-single-meta-wrap">
              <div data-scroll="fade" className="services-single-meta-flex">
                <div className="services-meta-item">
                  <div className="label margin-bottom-15">Starts</div>
                  <div className="text-large">$3,500/mo</div>
                </div>
                <div className="services-meta-item">
                  <div className="label margin-bottom-15">Deliverable</div>
                  <div className="text-large">
                    Product Strategy,&nbsp;Product
                    Design,&nbsp;Brand,&nbsp;Marketing Site
                  </div>
                </div>
                <div className="services-meta-item">
                  <div className="label margin-bottom-15">timeline</div>
                  <div className="text-large">5 - 8 days</div>
                </div>
              </div>
            </div>
            <div data-scroll="fade" className="services-single-card-wrap grid">
              <div
                data-wf--services-single-card--variant="card-number-01"
                className="services-single-card"
              >
                <div className="services-single-card-split">
                  <div className="services-single-dot-wrap">
                    <div className="services-single-dot _01"></div>
                    <div className="services-single-dot _02"></div>
                    <div className="services-single-dot _03"></div>
                    <div className="services-single-dot _04"></div>
                  </div>
                </div>
                <div className="services-single-card-split">
                  <div className="sub-title margin-bottom-10">
                    Modern, Clean UI
                  </div>
                  <div className="text-regular">
                    Transparent pricing, senior talent, and strategy-focused
                    meetings.
                  </div>
                </div>
              </div>
              <div
                data-wf--services-single-card--variant="card-number-02"
                className="services-single-card"
              >
                <div className="services-single-card-split">
                  <div className="services-single-dot-wrap">
                    <div className="services-single-dot _01"></div>
                    <div className="services-single-dot _02 w-variant-a0ac2d0d-873a-e939-b7ee-54397b9c7f0b"></div>
                    <div className="services-single-dot _03"></div>
                    <div className="services-single-dot _04"></div>
                  </div>
                </div>
                <div className="services-single-card-split">
                  <div className="sub-title margin-bottom-10">Weekly Syncs</div>
                  <div className="text-regular">
                    Every week, we align on priorities, review progress, and
                    keep strategy sharp.
                  </div>
                </div>
              </div>
              <div
                data-wf--services-single-card--variant="card-number-03"
                className="services-single-card"
              >
                <div className="services-single-card-split">
                  <div className="services-single-dot-wrap">
                    <div className="services-single-dot _01"></div>
                    <div className="services-single-dot _02 w-variant-a0c3aaa0-ed0b-ef8d-89a6-3cd9f17f6a08"></div>
                    <div className="services-single-dot _03 w-variant-a0c3aaa0-ed0b-ef8d-89a6-3cd9f17f6a08"></div>
                    <div className="services-single-dot _04"></div>
                  </div>
                </div>
                <div className="services-single-card-split">
                  <div className="sub-title margin-bottom-10">
                    Fully Responsive Design
                  </div>
                  <div className="text-regular">
                    Revenue figures are client-reported and reflect the impact
                    across all digital channel.
                  </div>
                </div>
              </div>
              <div
                data-wf--services-single-card--variant="card-number-04"
                className="services-single-card"
              >
                <div className="services-single-card-split">
                  <div className="services-single-dot-wrap">
                    <div className="services-single-dot _01"></div>
                    <div className="services-single-dot _02 w-variant-a5ca1afe-12ba-4385-c8ee-3bc739e2a19f"></div>
                    <div className="services-single-dot _03 w-variant-a5ca1afe-12ba-4385-c8ee-3bc739e2a19f"></div>
                    <div className="services-single-dot _04 w-variant-a5ca1afe-12ba-4385-c8ee-3bc739e2a19f"></div>
                  </div>
                </div>
                <div className="services-single-card-split">
                  <div className="sub-title margin-bottom-10">
                    SEO-Friendly Design
                  </div>
                  <div className="text-regular">
                    Every project begins with questions. I dive deep into
                    understanding.
                  </div>
                </div>
              </div>
            </div>
            <div className="services-single-rich-wrap">
              <div
                data-scroll="fade"
                className="services-single-rich w-richtext"
              >
                <h6>Overview</h6>
                <p>
                  At Lumatix, we design digital experiences that combine visual
                  clarity, usability, and performance. Our UX/UI approach
                  focuses on understanding user behavior and transforming
                  complex ideas into intuitive interfaces that feel natural and
                  engaging.From early research to final interface design, every
                  decision is guided by user needs and business goals. The
                  result is a seamless digital experience that not only looks
                  modern but also improves engagement, usability, and overall
                  product satisfaction.
                </p>
                <h6>User Experience Research</h6>
                <p>
                  Great digital experiences begin with understanding users. We
                  conduct research to uncover how people interact with products,
                  what challenges they face, and what motivates their decisions.
                  These insights allow us to design experiences that feel
                  intuitive and purposeful. By analyzing user journeys and
                  behavior patterns, we identify opportunities to simplify
                  navigation, improve interactions, and create meaningful
                  digital solutions that align with both user expectations and
                  business objectives.
                </p>
                <h6>Interface Design</h6>
                <p>
                  Our UI design process focuses on clarity, visual hierarchy,
                  and consistency. We create modern interfaces that guide users
                  naturally through digital products while maintaining strong
                  brand identity and aesthetic balance. Every element&mdash;from
                  typography and color systems to layout and
                  micro-interactions&mdash;is carefully designed to enhance
                  usability while delivering a visually engaging experience
                  across all modern digital devices and user environments.
                </p>
                <h6>Product Experience Strategy</h6>
                <p>
                  A successful digital product requires more than just
                  attractive visuals. Our strategy process connects business
                  goals with user needs to build experiences that deliver real
                  value. We map out user flows, define product structure, and
                  design interaction patterns that improve usability and help
                  users accomplish tasks quickly and efficiently.
                </p>
              </div>
              <div data-scroll="fade" className="button-wrap">
                <Link
                  to={"/contact"}
                  data-wf--button--variant="primary"
                  data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"
                  data-wf-variant-state="base"
                  className="button w-inline-block"
                >
                  <div className="button-inner">
                    <div className="button-text _01">Explore Pricing</div>
                    <div className="button-text _02">Explore Pricing</div>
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
            <div data-scroll="fade" className="services-single-img-wrap grid">
              <div data-wf--img-wrap--variant="varsion-01" className="img-wrap">
                <img
                  box-img=""
                  loading="lazy"
                  alt="Astrox Img"
                  src="/images/69f21510e49deca892f65569_services_20single_20img.dddf1.webp"
                  className="main-img"
                />
              </div>
              <div data-wf--img-wrap--variant="varsion-01" className="img-wrap">
                <img
                  box-img=""
                  loading="lazy"
                  alt="Astrox Img"
                  src="/images/69f2151034212d97ab5021f8_services_20single_20img-1.dddf1.webp"
                  className="main-img"
                />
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
                          data-wf-page-id="69f20b9a6f3e4efdba4f7f55"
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
