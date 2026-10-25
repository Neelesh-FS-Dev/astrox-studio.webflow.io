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

export default function PricingPage() {
  return (
    <>
      <PageHead
        title={"Pricing - Astrox Ecommerce website template"}
        bodyClass={""}
        meta={[
          { charSet: "utf-8" },
          {
            content:
              "Astrox-Studio is a modern ecommerce template for agencies, portfolios, startups, and service businesses with sleek layouts and smooth interactions.",
            name: "description",
          },
          {
            content: "Pricing - Astrox Ecommerce website template",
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
            content: "Pricing - Astrox Ecommerce website template",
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
          "/css/astrox-studio.site.69e614e71c223e791e57b45f.d636da821.opt.min.f939b.css",
        ]}
        headStyles={[
          'html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([data-scroll="fade"]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-02 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-04 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3):is([ plan-06 ]) * {visibility: hidden !important;}html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-details), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"]:is(.project-card-divider), [data-wf-component-id="8ba6b5cc-b779-8a09-3dc6-b9379294265b"] :is(.project-card-divider), [data-scroll="fade"], [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-text._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-arrow._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._01), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"]:is(.button-bg._02), [data-wf-component-id="112b5cb2-bda1-331c-1d53-e78a6c5185b5"] :is(.button-bg._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"]:is(.nav-menu-text._02), [data-wf-component-id="86115907-563c-7215-22ba-c1a84a32bcb9"] :is(.nav-menu-text._02), :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.top, :is(.footer-social-link, .footer-social-link) .footer-social-bg-circle.botom, [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"]:is(.footer-menu-text._02), [data-wf-component-id="c2697ca2-abf4-b9fd-36d6-bcd46696ad02"] :is(.footer-menu-text._02), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"]:is(.title-xxl), [data-wf-component-id="8f37cbb8-e4d4-e500-cc6f-dd915aa208e1"] :is(.title-xxl), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"]:is([ large-title-02 ]), [data-wf-component-id="50d9c56e-4493-d5bd-f12f-f11aa7c2ae5b"] :is([ large-title-02 ]), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-wrap), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"]:is(.nav-menu-box), [data-wf-component-id="57e12f09-ba30-e193-cd6d-ffdc10d3a6bf"] :is(.nav-menu-box), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-text._02), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"]:is(.menu-item-line), [data-wf-component-id="4eee04a1-5209-34ee-cfc9-999c4ffd848d"] :is(.menu-item-line), [ faq-item ] [ faq-panel ], [ faq-item ] [ faq-arrow-02 ], [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"]:is(.team-info), [data-wf-component-id="3ee404d0-9da5-d72b-59c9-6037b7f08610"] :is(.team-info), [ plan-02 ], [ plan-04 ], [ plan-06 ]) {visibility: hidden !important;}@media not all and (max-width: 479px) and (min-width: 0px){@media not all and (max-width: 767px) and (min-width: 480px){html.w-mod-js:not(.w-mod-ix3) :is([data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"]:is(.expertise-item-img), [data-wf-component-id="b089f996-7e16-59db-f051-645d5b36a997"] :is(.expertise-item-img)) {visibility: hidden !important;}}}',
          ".w-site-badge{display:none!important}",
        ]}
        jsonLd={[
          '{\n  "@context": "https://schema.org",\n  "@type": "WebPage",\n  "name": "Pricing - Astrox Ecommerce website template",\n  "description": "Astrox is a modern, sleek Astrox template for agencies, portfolios, startups, and professionals with responsive design and smooth user experience.",\n  "url": "/pricing",\n  "inLanguage": "en",\n  "mainEntity": {\n    "@type": "ItemList",\n    "itemListElement": [\n      {\n        "@type": "Offer",\n        "name": "Starter Plan",\n        "description": "Ideal for startups and small teams building a solid digital foundation.",\n        "price": "899",\n        "priceCurrency": "USD",\n        "billingDuration": "P1M",\n        "url": "/product/starter-plan",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Starter Plan Annual",\n          "description": "Wireframe for project scope, Design using Figma, Implementation with Astrox"\n        }\n      },\n      {\n        "@type": "Offer",\n        "name": "Premium Plan",\n        "description": "Designed for expanding businesses seeking to enhance their digital presence.",\n        "price": "3999",\n        "priceCurrency": "USD",\n        "billingDuration": "P1M",\n        "url": "/product/premium-plan",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Premium Plan Annual",\n          "description": "Wireframe for project scope, Design using Figma, Implementation with Astrox, Remote / Online collaboration, Delivery within weekdays only, 3 months support after launch, Weekly Quality Check"\n        }\n      },\n      {\n        "@type": "Offer",\n        "name": "Enterprise Plan",\n        "description": "Tailored for large organizations requiring a robust digital ecosystem with strategic insights.",\n        "price": "8999",\n        "priceCurrency": "USD",\n        "billingDuration": "P1M",\n        "url": "/product/enterprise-plan",\n        "itemOffered": {\n          "@type": "Service",\n          "name": "Enterprise Plan Annual",\n          "description": "Including Starter + Pro Plan, High Fidelity Figma UI Design, Custom Development & Animations, CMS Integration & SEO Optimization, Priority Support & Fast Turnaround, Tailored Scope Based Requirements, Flexible Design Development Workflow, Platform Choice As Preferred, Custom Features & Integrations"\n        }\n      }\n    ]\n  }\n}',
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
                    aria-current="page"
                    className="menu-item w-inline-block w--current"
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
        <section className="section pricing">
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
                low-cost&#8232; pricing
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
            <div className="pricing-wrap">
              <div data-scroll="fade" className="pricing-v2-wrapper grid">
                <div className="pricing-cl-wrap w-dyn-list">
                  <div
                    role="list"
                    className="pricing-cl height-full w-dyn-items"
                  >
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
                                <div className="pricing-toggle-label">
                                  Annual
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="pricing-v2-card-details-wrap">
                            <p className="text-regular">
                              Ideal for startups and small teams building a
                              solid digital foundation.
                            </p>
                          </div>
                        </div>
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
                                <div className="pricing-toggle-label">
                                  Annual
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="pricing-v2-card-details-wrap">
                            <p className="text-regular">
                              Designed for expanding businesses seeking to
                              enhance their digital presence.
                            </p>
                          </div>
                        </div>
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
                              Tailored for large organizations requiring a
                              robust digital ecosystem with strategic insights.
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
                          data-wf-page-id="69e614e71c223e791e57b45f"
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
                          aria-current="page"
                          className="footer-menu-item w-inline-block w--current"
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
