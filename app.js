/* Ammar Hossam · operations console portfolio
   Plain JS, no dependencies. */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);

  /* ---------------- boot ---------------- */

  var boot = document.getElementById("boot");
  var bootSkip = document.getElementById("bootSkip");
  var booted = false;

  function endBoot() {
    if (booted || !boot) return;
    booted = true;
    boot.classList.add("done");
    window.setTimeout(function () {
      if (boot && boot.parentNode) boot.parentNode.removeChild(boot);
    }, 500);
    try { sessionStorage.setItem("opsBoot", "1"); } catch (e) {}
  }

  if (!boot || reduceMotion || params.get("boot") === "0") {
    if (boot) boot.parentNode.removeChild(boot);
    booted = true;
  } else {
    var seen = false;
    try { seen = sessionStorage.getItem("opsBoot") === "1"; } catch (e) {}
    if (seen) {
      boot.parentNode.removeChild(boot);
      booted = true;
    } else {
      if (bootSkip) bootSkip.addEventListener("click", endBoot);
      window.setTimeout(endBoot, 2600);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === "Escape" || e.key === " ") endBoot();
      }, { once: true });
    }
  }

  /* ---------------- clock ---------------- */

  var clock = document.getElementById("clock");
  var fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  function tick() {
    if (!clock) return;
    try { clock.textContent = "CAIRO " + fmt.format(new Date()); } catch (e) { clock.textContent = "CAIRO"; }
  }
  tick();
  window.setInterval(tick, 15000);

  /* ---------------- reveal on scroll ---------------- */

  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function showAll() { reveals.forEach(function (el) { el.classList.add("in"); }); }
  if ("IntersectionObserver" in window && !reduceMotion) {
    var ioFired = false;
    var io = new IntersectionObserver(function (entries) {
      ioFired = true;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
    /* safety net: never leave content hidden if the observer cannot run */
    window.setTimeout(function () { if (!ioFired) showAll(); }, 900);
  } else {
    showAll();
  }

  /* ---------------- mission data ---------------- */

  var MISSIONS = {
    scilab: {
      id: "OP-01",
      title: "SciLab",
      sub: "Free bilingual virtual biology lab for Faculty of Science students.",
      radio: [
        ["cmd", "SciLab. Over 1,300 licensed slides. Who is it for?"],
        ["me", "Science students who cannot get lab time. Arabic and English, right to left included."],
        ["cmd", "And the microscope?"],
        ["me", "Drawn on canvas, not WebGL. Focus, light, objectives, drag and pinch. The slide never leaves the field."],
        ["cmd", "Status."],
        ["me", "Live on Cloudflare Workers, with a backend for accounts and leaderboards."]
      ],
      objectives: [
        "Virtual microscope with over 1,300 licensed photomicrographs: histology, botany, microbiology, zoology, hematology, aquatic life and genetics, with search, favourites, focus and light controls.",
        "Practical exam room: specimen identification, slide comparison, stain selection, and a lab notebook kept in the browser.",
        "Labelled diagrams for study and exam practice.",
        "Every specimen photo carries its author, licence and source link.",
        "Bilingual Arabic and English with full RTL layout, light and dark themes.",
        "Built for speed: WebP photos, a 1200x630 share image, and Open Graph tags."
      ],
      stack: ["React 19", "TypeScript", "Vite 7", "Tailwind CSS 4", "React Router 7", "Framer Motion", "Canvas 2D", "Cloudflare Workers"],
      links: [
        ["Live site", "https://scilab.amarhossam0000.workers.dev/"],
        ["Repository", "https://github.com/Ammarhossamalqahran/scilab"]
      ]
    },
    smartattend: {
      id: "OP-02",
      title: "SmartAttend",
      sub: "Live lecture attendance for universities.",
      radio: [
        ["cmd", "Attendance. Every university has a system nobody uses."],
        ["me", "Because it makes students install something. This one is a code in a phone browser."],
        ["cmd", "Six digits, rotating. The doctor watches the roster fill."],
        ["me", "Then exports it as Excel. Flask, SQLite, one container. Polling only, no websockets."],
        ["cmd", "Anything clever in the scoping?"],
        ["me", "Each doctor only ever sees their own course. Two doctors, two dashboards, no crossover."]
      ],
      objectives: [
        "A doctor starts a live session with a rotating six-digit code or a rotating QR code.",
        "Students check in from a phone browser, and a second check-in just says they are already present.",
        "The doctor sees the roster fill live and downloads it as Excel.",
        "Registration is limited to a student ID and email that are on the imported roster, on an allowed email domain.",
        "Each doctor account is scoped to one subject and course code.",
        "One attendance record per student per lecture, enforced by a database constraint."
      ],
      stack: ["Python", "Flask", "SQLite", "Docker", "Fly.io", "html5-qrcode"],
      links: [
        ["Repository", "https://github.com/Ammarhossamalqahran/Smart"]
      ]
    },
    lastfloor: {
      id: "OP-03",
      title: "The Last Floor · الدور الأخير",
      sub: "A 30-floor Egyptian horror game, first person, mobile first.",
      radio: [
        ["cmd", "A horror game. In a portfolio."],
        ["me", "It is the hardest engineering on the list. Procedural hallways, ten challenge types, a bawab with a vision cone."],
        ["cmd", "Why 3 AM?"],
        ["me", "Because the lift is broken and the delivery is for the roof flat. Climb 30 floors, then hide until the dawn call to prayer."],
        ["cmd", "And the tests?"],
        ["me", "Headless playtests that solve floor one for real: climb, keypad, death, retry, ending."]
      ],
      objectives: [
        "30 procedural floors: mosaic and terrazzo hallways, oil-painted dado, wooden doors, gas cylinders, chalk Arabic graffiti.",
        "Ten challenge types that return with rising difficulty: lost key, symbol lock, collapsing floor, power cut, radio freeze, stealth past the bawab, rolling cylinders, door bells, laundry maze, and a chase.",
        "A bawab and a shadow stalker with patrol routes, vision cones and hiding checks.",
        "Arabic RTL menus, HUD, touch joystick, gamepad and keyboard input, synthesized audio.",
        "Unit tests for the floor plan, rules and save parsing, plus a headless tour of every challenge type."
      ],
      stack: ["three.js", "TypeScript", "Vite", "WebAudio", "pnpm"],
      links: [
        ["Repository", "https://github.com/Ammarhossamalqahran/the-last-floor"]
      ]
    },
    tawakol: {
      id: "OP-04",
      title: "Al-Tawakol Steel",
      sub: "Bilingual site for a steel fabrication and galvanizing company.",
      radio: [
        ["cmd", "Client work. A steel company."],
        ["me", "Bilingual, Arabic first. Their customers do not read English spec sheets."],
        ["cmd", "What did you ship?"],
        ["me", "The whole site: structure, layout, both languages, served through Cloudflare."],
        ["cmd", "Anything to watch?"],
        ["me", "Arabic sets the grid. If the layout only works in English, it is not finished."]
      ],
      objectives: [
        "Full bilingual Arabic and English site, Arabic as the default route.",
        "Structure, layout and section copy built from scratch for a fabricator in 10th of Ramadan City.",
        "Static HTML and CSS, served through Cloudflare.",
        "Built to load fast on a phone, which is where most of the traffic lands."
      ],
      stack: ["HTML", "CSS", "Arabic RTL", "Cloudflare"],
      links: [
        ["Live site", "https://galva-altawakol.com/ar/"]
      ]
    }
  };

  /* ---------------- modal ---------------- */

  var modal = document.getElementById("modal");
  var panel = modal ? modal.querySelector(".modal-panel") : null;
  var lastFocus = null;

  function linkEl(label, url) {
    var a = document.createElement("a");
    a.className = "btn btn-ghost";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = label + " ↗";
    return a;
  }

  function openMission(key, updateHash) {
    var m = MISSIONS[key];
    if (!m || !modal) return;
    lastFocus = document.activeElement;

    document.getElementById("modalId").textContent = m.id;
    document.getElementById("modalTitle").textContent = m.title;
    document.getElementById("modalSub").textContent = m.sub;

    var radio = document.getElementById("modalRadio");
    radio.textContent = "";
    m.radio.forEach(function (pair, i) {
      var p = document.createElement("p");
      var who = document.createElement("span");
      who.className = "who " + pair[0];
      who.textContent = (pair[0] === "cmd" ? "COMMAND> " : "AMMAR> ");
      var said = document.createElement("span");
      said.className = "said";
      said.textContent = pair[1];
      p.appendChild(who);
      p.appendChild(said);
      p.style.opacity = "0";
      radio.appendChild(p);
      if (!reduceMotion) {
        window.setTimeout(function () { p.style.transition = "opacity .25s ease"; p.style.opacity = "1"; }, 60 * i);
      } else {
        p.style.opacity = "1";
      }
    });

    var obj = document.getElementById("modalObj");
    obj.textContent = "";
    m.objectives.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      obj.appendChild(li);
    });

    var stack = document.getElementById("modalStack");
    stack.textContent = "";
    m.stack.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      stack.appendChild(li);
    });

    var links = document.getElementById("modalLinks");
    links.textContent = "";
    m.links.forEach(function (pair) { links.appendChild(linkEl(pair[0], pair[1])); });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (panel) {
      panel.scrollTop = 0;
      panel.focus();
    }
    if (updateHash !== false && history.replaceState) {
      history.replaceState(null, "", "#brief=" + key);
    }
  }

  function closeMission() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll(".card"), function (card) {
    card.addEventListener("click", function () { openMission(card.getAttribute("data-op")); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMission(card.getAttribute("data-op"));
      }
    });
  });

  if (modal) {
    Array.prototype.forEach.call(modal.querySelectorAll("[data-close]"), function (el) {
      el.addEventListener("click", closeMission);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMission();
    });
  }

  /* ---------------- terminal ---------------- */

  var log = document.getElementById("log");
  var termBody = document.getElementById("termBody");
  var form = document.getElementById("termForm");
  var input = document.getElementById("termInput");

  function write(text, cls) {
    if (!log) return;
    var p = document.createElement("p");
    p.className = "line " + (cls || "say");
    p.innerHTML = text;
    log.appendChild(p);
    if (termBody) termBody.scrollTop = termBody.scrollHeight;
  }

  var COMMANDS = {
    help: function () {
      write("Available commands:", "ok");
      write("  <b>whoami</b>      who is behind this console");
      write("  <b>missions</b>    list the mission files");
      write("  <b>open</b> &lt;n&gt;    open a briefing (1 to 4)");
      write("  <b>stack</b>       tools and languages");
      write("  <b>record</b>      roles and status");
      write("  <b>contact</b>     how to reach me");
      write("  <b>clear</b>       wipe the screen");
      write("  <b>ls</b>          look around");
    },
    whoami: function () {
      write("Ammar Hossam Alqahran. Cairo, Egypt.", "say");
      write("Cybersecurity student at SUTECH. Full-stack and IoT builder. Linux and network security.", "say");
      write("Vice president of two student clubs. I ship things other people have to use.", "say");
    },
    missions: function () {
      write("Mission files on record:", "ok");
      write("  1  OP-01  SciLab          LIVE      bilingual virtual biology lab");
      write("  2  OP-02  SmartAttend     BUILT     live lecture attendance");
      write("  3  OP-03  The Last Floor  IN DEV    30-floor horror game");
      write("  4  OP-04  Al-Tawakol      CLIENT    bilingual company site");
      write("Type <b>open 1</b> to read the briefing.", "cmd");
    },
    stack: function () {
      write("Languages: Python, TypeScript, JavaScript, HTML, CSS", "say");
      write("Web and deploy: React, Vite, Tailwind, three.js, Flask, SQLite, Docker, Cloudflare Workers, Vercel, Fly.io", "say");
      write("Systems and networking: Linux, ESP32, Wireshark, Cisco Packet Tracer, Palo Alto firewalls", "say");
    },
    record: function () {
      write("Cybersecurity student, SUTECH                     ACTIVE", "say");
      write("Vice president, Nova Student Club                  ACTIVE", "say");
      write("Vice president, Ofoq Student Club                  ACTIVE", "say");
      write("Full-stack and IoT developer, client work          ACTIVE", "say");
      write("Network security track, Palo Alto Networks Academy IN PROGRESS", "warn");
    },
    contact: function () {
      write("GitHub: <b>github.com/Ammarhossamalqahran</b>", "ok");
      write("Fastest route is GitHub. Send a brief, not a hello.", "say");
    },
    ls: function () {
      write("missions/   console/   record/   contact/", "say");
      write("Try <b>open 3</b> if you want the game.", "cmd");
    },
    sudo: function () {
      write("Nice try. Clearance: VISITOR.", "err");
    },
    hack: function () {
      write("Scope check: only systems I am allowed to test.", "warn");
      write("Everything else stays a bad idea, however fun it looks.", "say");
    },
    coffee: function () {
      write("Brewing ... just kidding. Ask about the game instead.", "say");
    },
    clear: function () {
      if (log) log.textContent = "";
    }
  };

  function run(raw) {
    var line = raw.trim();
    if (!line) return;
    write("visitor@ops:~$ " + escapeHtml(line), "echo");
    var parts = line.toLowerCase().split(/\s+/);
    var cmd = parts[0];

    if (cmd === "open") {
      var n = parseInt(parts[1], 10);
      var keys = ["scilab", "smartattend", "lastfloor", "tawakol"];
      if (n >= 1 && n <= 4) {
        write("Opening " + MISSIONS[keys[n - 1]].id + " ...", "ok");
        openMission(keys[n - 1]);
      } else {
        write("open: pick a number from 1 to 4. <b>missions</b> lists them.", "err");
      }
      return;
    }

    var fn = COMMANDS[cmd];
    if (fn) {
      fn();
    } else {
      write("command not found: " + escapeHtml(cmd) + ". Type <b>help</b>.", "err");
    }
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  if (form && input) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = input.value;
      input.value = "";
      run(value);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-cmd]"), function (btn) {
    btn.addEventListener("click", function () {
      run(btn.getAttribute("data-cmd"));
      if (input) input.focus();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== input && modal && modal.hidden) {
      e.preventDefault();
      if (input) input.focus();
    }
  });

  /* ---------------- deep links ---------------- */

  function fromHash() {
    var h = location.hash.replace(/^#/, "");
    if (!h) return;
    var key = h.indexOf("brief=") === 0 ? h.slice(6) : h;
    if (MISSIONS[key]) openMission(key, false);
  }
  fromHash();
  window.addEventListener("hashchange", fromHash);
})();
