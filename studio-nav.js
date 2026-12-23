// Shared by the JFMedia app pages:
// an app switcher under the app's name, a shelf of the other apps above the footer,
// and a pop-up for the waitlist form.
// Each page includes it with <script src="../studio-nav.js" defer></script>.
(function () {
  var root = new URL(".", document.currentScript.src);
  var apps = [["crescendo", "Crescendo"], ["hotline", "Hotline"], ["gpg-for-gmail", "GPG for Gmail"], ["worksuite", "WorkSuite"], ["carson", "Carson"]];
  var here = apps.filter(function (a) { return location.pathname.indexOf("/" + a[0] + "/") > -1; })[0];
  if (!here) return;
  function url(path) { return new URL(path, root).href; }
  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function appLink(a, cls) {
    var link = make("a", cls), img = make("img");
    link.href = url(a[0] + "/"); img.src = url("img/" + a[0] + ".png"); img.alt = "";
    link.appendChild(img); link.appendChild(make("span", "", a[1]));
    return link;
  }

  var css = make("style");
  css.textContent = [
    // :where() carries no specificity, so each page's own .brand styles still apply to the button.
    ":where(.jf-switch){display:inline-flex;align-items:center;gap:12px;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer}",
    ".jf-switch::after{content:'';width:7px;height:7px;border-right:2px solid;border-bottom:2px solid;opacity:.55;transform:translateY(-2px) rotate(45deg);margin:0 2px 0 -2px;transition:transform .2s}",
    ".jf-switch[aria-expanded=true]::after{transform:translateY(2px) rotate(225deg)}",
    ".jf-wrap{position:relative;display:inline-flex}",
    ".jf-menu{position:absolute;top:calc(100% + 14px);left:-12px;z-index:200;width:236px;box-sizing:border-box;padding:8px;background:#15141b;border:1px solid #2d2b39;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.65);text-align:left}",
    ".jf-menu[hidden]{display:none}",
    ".jf-menu a{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:10px;color:#fff;text-decoration:none;font:700 15px/1.2 Lato,system-ui,sans-serif;letter-spacing:0;white-space:nowrap}",
    ".jf-menu a:hover,.jf-menu a:focus-visible,.jf-menu a[aria-current]{background:#24222e;color:#fff}",
    ".jf-menu .jf-row img{width:28px;height:28px;border-radius:7px;margin:0;display:block}",
    ".jf-menu .jf-all{margin-top:6px;border-top:1px solid #2d2b39;border-radius:0 0 10px 10px;padding-top:12px;font-weight:400;color:#b4b3bd}",
    ".jf-shelf{position:relative;max-width:1160px;margin:0 auto;padding:56px 32px 48px;box-sizing:border-box;border-top:1px solid #262930;text-align:center;font-family:Lato,system-ui,sans-serif}",
    ".jf-shelf h2{margin:0 0 28px;font:700 12px/1.4 Lato,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9d9ca6}",
    ".jf-apps{display:flex;flex-wrap:wrap;justify-content:center;gap:24px}",
    ".jf-app{display:flex;flex-direction:column;align-items:center;gap:10px;width:120px;color:#fff;text-decoration:none;font:700 14px/1.3 Lato,system-ui,sans-serif}",
    ".jf-app img{width:64px;height:64px;border-radius:15px;display:block;transition:transform .2s}",
    ".jf-app:hover{color:#fff}.jf-app:hover img{transform:translateY(-4px)}",
    ".jf-more{display:inline-block;margin-top:28px;color:#b4b3bd;text-decoration:none;font:400 14px/1.4 Lato,system-ui,sans-serif}",
    ".jf-more:hover{color:#fff;text-decoration:underline}",
    ".jf-pop{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:12px;box-sizing:border-box;border:0;background:rgba(6,5,10,.72);opacity:0;transition:opacity .3s ease}",
    ".jf-pop[open]{display:flex;align-items:center;justify-content:center}",
    ".jf-pop::backdrop{background:transparent}",
    ".jf-pop.jf-in{opacity:1}",
    ".jf-card{display:flex;flex-direction:column;width:100%;max-width:640px;height:100%;max-height:720px;overflow:hidden;background:#171717;border:1px solid #2c2c31;border-radius:20px;box-shadow:0 40px 100px rgba(0,0,0,.6);transform:translateY(14px) scale(.98);transition:transform .35s cubic-bezier(.2,.8,.2,1)}",
    ".jf-in .jf-card{transform:none}",
    ".jf-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 12px 10px 24px;border-bottom:1px solid #2c2c31;font:400 13px/1.4 Lato,system-ui,sans-serif}",
    ".jf-bar a{color:#9d9ca6;text-decoration:underline}",
    ".jf-bar button{width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#26262b;color:#e8e8ea;font:400 22px/1 system-ui,sans-serif;cursor:pointer}",
    ".jf-bar button:hover{background:#33333a}",
    ".jf-body{position:relative;flex:1;min-height:0}",
    ".jf-body p{position:absolute;inset:40px 0 auto;margin:0;text-align:center;color:#9d9ca6;font:400 14px/1.4 Lato,system-ui,sans-serif}",
    ".jf-loaded .jf-body p{display:none}",
    ".jf-body iframe{position:relative;width:100%;height:100%;border:0;padding:0 24px;box-sizing:border-box;color-scheme:light;filter:invert(.91) hue-rotate(180deg)}",
    "@media (prefers-reduced-motion:reduce){.jf-switch::after,.jf-app img,.jf-pop,.jf-card{transition:none}}"
  ].join("\n");
  document.head.appendChild(css);

  // The waitlist: Tally links open the form in a pop-up on this page. Nothing is loaded from Tally until then,
  // and the links still work as links (new tab, modified clicks, or a browser without <dialog>).
  var forms = {};
  function popup(id, href) {
    if (forms[id]) return forms[id];
    var dialog = make("dialog", "jf-pop"), card = make("div", "jf-card"), bar = make("div", "jf-bar");
    var out = make("a", "", "Open in a new tab"), shut = make("button", "", "×"), body = make("div", "jf-body"), frame = make("iframe");
    dialog.setAttribute("aria-label", "Join the " + here[1] + " waitlist");
    out.href = href; out.target = "_blank"; out.rel = "noopener";
    shut.type = "button"; shut.setAttribute("aria-label", "Close"); shut.autofocus = true;
    frame.title = "Join the " + here[1] + " waitlist";
    frame.src = "https://tally.so/embed/" + id + "?alignLeft=1";
    frame.addEventListener("load", function () { card.classList.add("jf-loaded"); });
    bar.appendChild(out); bar.appendChild(shut);
    body.appendChild(make("p", "", "Loading the form…")); body.appendChild(frame);
    card.appendChild(bar); card.appendChild(body); dialog.appendChild(card);
    document.body.appendChild(dialog);
    function close() {
      dialog.classList.remove("jf-in");
      setTimeout(function () { if (!dialog.classList.contains("jf-in")) { dialog.close(); document.documentElement.style.overflow = ""; } }, 300);
    }
    shut.addEventListener("click", close);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) close(); });
    dialog.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
    // Kept after closing, so anything half-typed is still there next time.
    return (forms[id] = dialog);
  }
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href^="https://tally.so/r/"]');
    if (!link || link.closest(".jf-pop") || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var dialog = popup(link.getAttribute("href").split("/r/")[1].split(/[?#]/)[0], link.href);
    if (!dialog.showModal) return;
    e.preventDefault();
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    dialog.offsetWidth; // start the fade from transparent
    dialog.classList.add("jf-in");
  });

  // The switcher: the page's own logo or name becomes a button.
  var brand = document.querySelector(".nav .brand, header .brand, .nav > .wrap > img");
  if (brand) {
    var wrap = make("span", "jf-wrap"), button = make("button"), menu = make("div", "jf-menu");
    button.type = "button";
    if (brand.tagName === "IMG") { button.className = "jf-switch"; button.style.gap = "8px"; button.appendChild(brand.cloneNode(true)); }
    else { button.className = brand.className + " jf-switch"; while (brand.firstChild) button.appendChild(brand.firstChild); }
    button.setAttribute("aria-label", here[1] + ": switch app");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "jf-menu");
    menu.id = "jf-menu"; menu.hidden = true;
    apps.forEach(function (a) {
      var link = appLink(a, "jf-row");
      if (a === here) link.setAttribute("aria-current", "page");
      menu.appendChild(link);
    });
    var all = make("a", "jf-all", "All JFMedia apps →"); all.href = url("#apps"); menu.appendChild(all);
    wrap.appendChild(button); wrap.appendChild(menu);
    brand.parentNode.replaceChild(wrap, brand);

    var set = function (open) { menu.hidden = !open; button.setAttribute("aria-expanded", String(open)); };
    button.addEventListener("click", function () { set(menu.hidden); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) set(false); });
    wrap.addEventListener("focusout", function (e) { if (e.relatedTarget && !wrap.contains(e.relatedTarget)) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { set(false); button.focus(); } });
    addEventListener("scroll", function () { set(false); }, { passive: true });
  }

  // The shelf: the other apps, just above the footer.
  var footer = document.querySelector("footer");
  if (footer) {
    var shelf = make("aside", "jf-shelf"), list = make("div", "jf-apps"), more = make("a", "jf-more", "See all apps →");
    shelf.setAttribute("aria-label", "More apps");
    shelf.appendChild(make("h2", "", "More from JFMedia App Studio"));
    apps.forEach(function (a) { if (a !== here) list.appendChild(appLink(a, "jf-app")); });
    more.href = url("#apps");
    shelf.appendChild(list); shelf.appendChild(more);
    footer.parentNode.insertBefore(shelf, footer);
  }
})();
