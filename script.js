(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
  function iconImg(path, name, cls) {
    if (!path) return '<span class="key-emoji" aria-hidden="true">⬡</span>';
    return '<img src="' + ICON + path + '" alt="' + name + ' icon" loading="lazy" onerror="this.outerHTML=\'<span class=&quot;key-emoji&quot;>⬡</span>\'">';
  }

  window.addEventListener("load", function () {
    setTimeout(function () {
      var p = document.getElementById("preloader");
      if (p) p.classList.add("done");
    }, reduced ? 0 : 650);
  });
  setTimeout(function () {
    var p = document.getElementById("preloader");
    if (p) p.classList.add("done");
  }, 3000);
  document.getElementById("year").textContent = new Date().getFullYear();

  var roles = ["Spring Boot Developer", "React Developer", "Microservices Engineer", "Kafka Event Engineer", "Full Stack Product Builder"];
  var typingEl = document.getElementById("typing");
  if (reduced) { typingEl.textContent = roles[0]; }
  else {
    var ri = 0, ci = 0, deleting = false;
    (function type() {
      var word = roles[ri];
      typingEl.textContent = word.slice(0, ci);
      var delay = deleting ? 38 : 72;
      if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 350; }
      else ci += deleting ? -1 : 1;
      setTimeout(type, delay);
    })();
  }

  var TECH = {
    java: { name: "Java 21", icon: "java/java-original.svg" },
    spring: { name: "Spring Boot", icon: "spring/spring-original.svg" },
    react: { name: "React", icon: "react/react-original.svg" },
    kafka: { name: "Apache Kafka", icon: "apachekafka/apachekafka-original.svg" },
    postgresql: { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
    typescript: { name: "TypeScript", icon: "typescript/typescript-original.svg" },
    microservices: { name: "Microservices", icon: "kubernetes/kubernetes-plain.svg" },
    security: { name: "Spring Security", icon: "spring/spring-original.svg" },
    hibernate: { name: "JPA / Hibernate", icon: "hibernate/hibernate-original.svg" },
    mongodb: { name: "MongoDB", icon: "mongodb/mongodb-original.svg" },
    nodejs: { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
    git: { name: "Git", icon: "git/git-original.svg" },
    nextjs: { name: "Next.js", icon: "nextjs/nextjs-original.svg" },
    nestjs: { name: "NestJS", icon: "nestjs/nestjs-original.svg" },
    express: { name: "Express.js", icon: "express/express-original.svg" },
    javascript: { name: "JavaScript", icon: "javascript/javascript-original.svg" },
    docker: { name: "Docker", icon: "docker/docker-original.svg" },
    html5: { name: "HTML5", icon: "html5/html5-original.svg" },
    css3: { name: "CSS3", icon: "css3/css3-original.svg" },
    redux: { name: "Redux", icon: "redux/redux-original.svg" },
    tailwind: { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
    swagger: { name: "Swagger", icon: "swagger/swagger-original.svg" },
    postman: { name: "Postman", icon: "postman/postman-original.svg" },
    intellij: { name: "IntelliJ IDEA", icon: "intellij/intellij-original.svg" },
    vscode: { name: "VS Code", icon: "vscode/vscode-original.svg" },
    linux: { name: "Linux", icon: "linux/linux-original.svg" },
    gradle: { name: "Gradle", icon: "gradle/gradle-original.svg" }
  };

  /* Hero icons + slim marquee + grouped stack list + tags */
  document.getElementById("heroIcons").innerHTML =
    ["java", "spring", "react", "kafka", "postgresql", "typescript", "docker", "git"].map(function (k) {
      return iconImg(TECH[k].icon, TECH[k].name);
    }).join("");

  var marqueeKeys = ["java", "spring", "react", "kafka", "postgresql", "typescript", "docker", "git"];
  var marqueeHTML = marqueeKeys.map(function (k) {
    return "<span>" + iconImg(TECH[k].icon, TECH[k].name) + TECH[k].name.toUpperCase() + "</span>";
  }).join("");
  document.getElementById("marqueeTrack").innerHTML = marqueeHTML + marqueeHTML;

  var TECH_GROUPS = [
    { title: "Backend", icon: "⚙️", keys: ["java", "spring", "security", "hibernate", "microservices", "nodejs", "nestjs", "express"] },
    { title: "Frontend", icon: "🎨", keys: ["react", "typescript", "javascript", "nextjs", "redux", "html5", "css3", "tailwind"] },
    { title: "Data & Messaging", icon: "🗄️", keys: ["postgresql", "mongodb", "kafka"] },
    { title: "Tools", icon: "🧰", keys: ["docker", "git", "gradle", "swagger", "postman", "intellij", "vscode", "linux"] }
  ];
  document.getElementById("techGroups").innerHTML = TECH_GROUPS.map(function (g) {
    return '<div class="tech-group"><h4>' + g.icon + " " + g.title + '</h4><ul>' +
      g.keys.map(function (k) {
        return "<li>" + iconImg(TECH[k].icon, TECH[k].name) + "<span>" + TECH[k].name + "</span></li>";
      }).join("") + "</ul></div>";
  }).join("");

  document.querySelectorAll("[data-tags]").forEach(function (el) {
    el.innerHTML = el.getAttribute("data-tags").split(",").map(function (k) {
      k = k.trim();
      return TECH[k] ? "<span>" + iconImg(TECH[k].icon, TECH[k].name) + TECH[k].name + "</span>" : "";
    }).join("");
  });

  var skills = [
    { key: "J", tech: "java", tag: "BACKEND", level: 92, label: "Expert · 5 years", desc: "My core language for five years — modern Java with records, sealed types and deep Collections / concurrency knowledge." },
    { key: "S", tech: "spring", tag: "BACKEND", level: 92, label: "Expert · 5 years", desc: "Production microservices with Spring Cloud Gateway, Eureka, JPA/Hibernate and Spring AI integrations." },
    { key: "R", tech: "react", tag: "FRONTEND", level: 90, label: "Expert · 5 years", desc: "Five years of React product work — dashboards, marketplaces and enterprise UIs with TypeScript." },
    { key: "K", tech: "kafka", tag: "MESSAGING", level: 84, label: "Advanced", desc: "Event-driven systems for shipment milestone updates and vessel updates — producers, consumers, webhooks and reliable stream processing." },
    { key: "P", tech: "postgresql", tag: "DATA", level: 86, label: "Advanced", desc: "Schema design, complex queries, indexing and optimisation, with Liquibase-managed migrations." },
    { key: "T", tech: "typescript", tag: "FRONTEND", level: 88, label: "Advanced", desc: "Type-safe React and Node codebases — the default for every frontend I ship." },
    { key: "M", tech: "microservices", tag: "ARCHITECTURE", level: 88, label: "Advanced", desc: "Service boundaries, API gateways, service discovery, resilience and honest trade-offs at scale." },
    { key: "E", tech: "security", tag: "BACKEND", level: 84, label: "Advanced", desc: "Authentication and authorisation for enterprise APIs — JWT, role-based access and secure-by-default design." },
    { key: "A", tech: "hibernate", tag: "DATA", level: 85, label: "Advanced", desc: "Entity modelling, transaction management, optimistic locking and N+1 hunting in production systems." },
    { key: "D", tech: "mongodb", tag: "DATA", level: 78, label: "Proficient", desc: "Document modelling for marketplace catalogues and flexible product data." },
    { key: "N", tech: "nodejs", tag: "BACKEND", level: 80, label: "Proficient", desc: "Express and NestJS services, AIS/webhook integrations and API layers alongside Java systems." },
    { key: "G", tech: "git", tag: "TOOLING", level: 90, label: "Expert", desc: "Branching strategies, code reviews and release coordination for production releases." }
  ];

  var kb = document.getElementById("keyboardEl");
  var panel = {
    tag: document.getElementById("skillTag"), name: document.getElementById("skillName"),
    desc: document.getElementById("skillDesc"), bar: document.getElementById("skillBar"),
    level: document.getElementById("skillLevel"), icon: document.getElementById("skillIcon")
  };
  var keyEls = {};
  function selectSkill(skill, el) {
    Object.keys(keyEls).forEach(function (k) { keyEls[k].classList.remove("active"); });
    if (el) el.classList.add("active");
    panel.tag.textContent = skill.tag;
    panel.name.textContent = TECH[skill.tech].name;
    panel.desc.textContent = skill.desc;
    panel.bar.style.width = skill.level + "%";
    panel.level.textContent = skill.label;
    panel.icon.style.display = "";
    panel.icon.src = ICON + TECH[skill.tech].icon;
    panel.icon.alt = TECH[skill.tech].name + " icon";
    if (!reduced && window.gsap) window.gsap.fromTo("#skillPanel", { y: 8, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
  }
  skills.forEach(function (skill, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "key" + (i === 0 ? " active" : "");
    btn.setAttribute("aria-label", TECH[skill.tech].name + " skill");
    btn.innerHTML = "<small>" + skill.key + "</small>" + iconImg(TECH[skill.tech].icon, TECH[skill.tech].name) + "<b>" + TECH[skill.tech].name + "</b>";
    btn.addEventListener("mouseenter", function () { selectSkill(skill, btn); });
    btn.addEventListener("click", function () {
      btn.classList.add("pressed");
      setTimeout(function () { btn.classList.remove("pressed"); }, 160);
      selectSkill(skill, btn);
    });
    btn.addEventListener("focus", function () { selectSkill(skill, btn); });
    kb.appendChild(btn);
    keyEls[skill.key] = btn;
  });
  selectSkill(skills[0], keyEls[skills[0].key]);

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = (e.key || "").toUpperCase();
    var skill = skills.filter(function (s) { return s.key === k; })[0];
    if (!skill) return;
    var el = keyEls[k];
    el.classList.add("pressed");
    setTimeout(function () { el.classList.remove("pressed"); }, 180);
    selectSkill(skill, el);
  });

  function animateCounters() {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (reduced) { el.textContent = target + "+"; return; }
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1400, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? "+" : "");
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* Ocean Tracking live feed */
  var feed = document.getElementById("eventFeed");
  var events = [
    "Milestone update · Container Pickup confirmed · MSKU-482910",
    "Kafka stream · milestone-updates · Gate In received",
    "Milestone update · Loaded on Vessel · MV Aurora",
    "Vessel update · AIS position 13.08°N 80.29°E · 14.2 kn",
    "Kafka stream · vessel-updates · ETA recalculated",
    "Milestone update · In Transit · next: Arrived Singapore"
  ];
  var ei = 0;
  function pushEvent() {
    if (!feed) return;
    var time = new Date().toLocaleTimeString("en-IN", { hour12: false });
    var div = document.createElement("div");
    div.innerHTML = "<b>●</b> " + time + " — " + events[ei % events.length];
    ei++;
    feed.prepend(div);
    while (feed.children.length > 3) feed.removeChild(feed.lastChild);
    var clock = document.getElementById("oceanClock");
    if (clock) clock.textContent = time + " IST";
    var speed = document.getElementById("vesselSpeed");
    if (speed) speed.textContent = (13.6 + Math.random() * 1.4).toFixed(1) + " kn";
  }
  pushEvent(); pushEvent(); pushEvent();
  if (!reduced) setInterval(pushEvent, 2800);


  /* Ocean Tracking milestone progress */
  var milestoneItems = document.querySelectorAll("#milestoneTrack li");
  var milestoneProgress = document.getElementById("milestoneProgress");
  var milestoneCurrent = document.getElementById("milestoneCurrent");
  var milestoneNames = ["Container Pickup","Gate In","Loaded on Vessel","Vessel Departed","In Transit","Arrived","Discharged","Delivered","Container Returned"];
  var milestoneStage = 4;
  function runMilestones() {
    milestoneItems.forEach(function (li, i) {
      li.classList.toggle("done", i < milestoneStage);
      li.classList.toggle("current", i === milestoneStage);
    });
    if (milestoneProgress) milestoneProgress.style.width = (milestoneStage / (milestoneNames.length - 1) * 100) + "%";
    if (milestoneCurrent) milestoneCurrent.textContent = "Current milestone: " + milestoneNames[milestoneStage];
    milestoneStage = milestoneStage >= milestoneNames.length - 1 ? 0 : milestoneStage + 1;
  }
  if (milestoneItems.length) {
    if (reduced) { milestoneStage = 4; runMilestones(); }
    else { runMilestones(); setInterval(runMilestones, 2400); }
  }

  /* Flipping portrait */
  var flip = document.getElementById("portraitFlip");
  if (flip) flip.addEventListener("click", function () {
    var on = flip.classList.toggle("flipped");
    flip.setAttribute("aria-pressed", on ? "true" : "false");
  });

  /* Inquiry-to-Quote flow: email -> LLM extract -> rates -> best-rate quote */
  var steps = document.querySelectorAll("#workflow .wf-step");
  var lines = document.querySelectorAll("#workflow .wf-line");
  var stages = document.querySelectorAll(".quote-stage");
  var status = document.getElementById("quoteStatus");
  var sendBtn = document.getElementById("sendBtn");
  var totalEl = document.getElementById("quoteTotal");
  var TOTAL = 289395;
  function countTotal() {
    if (!totalEl) return;
    if (reduced) { totalEl.textContent = "\u20B9" + TOTAL.toLocaleString("en-IN"); return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var pr = Math.min((ts - start) / 1300, 1);
      totalEl.textContent = "\u20B9" + Math.round(TOTAL * (1 - Math.pow(1 - pr, 3))).toLocaleString("en-IN");
      if (pr < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var qStage = 0;
  var qNames = ["1 \u00B7 EMAIL INQUIRY", "2 \u00B7 LLM EXTRACTS", "3 \u00B7 RATES: SPOT / CONTRACT / AGENT", "4 \u00B7 BEST-RATE QUOTE \u2713"];
  function runQuote() {
    steps.forEach(function (el, i) { el.classList.toggle("active", i <= qStage); });
    lines.forEach(function (el, i) { el.classList.toggle("done", i < qStage); });
    stages.forEach(function (el, i) { el.classList.toggle("active", i === qStage); });
    if (status) { status.textContent = qNames[qStage]; status.className = "quote-status" + (qStage === 3 ? " approved" : qStage === 2 ? " sent" : ""); }
    if (qStage === 3) { countTotal(); if (sendBtn) { sendBtn.textContent = "Quote sent \u2713"; } }
    if (qStage === 0 && sendBtn) sendBtn.textContent = "Send quote \u2192";
    qStage = (qStage + 1) % 4;
  }
  if (stages.length) {
    if (reduced) { qStage = 3; runQuote(); }
    else { runQuote(); setInterval(runQuote, 3000); }
  }

  /* EVINDIA cycling tabs: dealers / availability / news+blogs / offers */
  var evTabs = document.querySelectorAll(".ev-tab");
  var evPanels = document.querySelectorAll(".ev-panel");
  var evIdx = 0, evTimer = null;
  function showEv(i) {
    evIdx = i;
    evTabs.forEach(function (t, j) { t.classList.toggle("active", j === i); });
    evPanels.forEach(function (pn, j) { pn.classList.toggle("active", j === i); });
  }
  function cycleEv() { showEv((evIdx + 1) % evPanels.length); }
  evTabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      showEv(i);
      if (evTimer) { clearInterval(evTimer); if (!reduced) evTimer = setInterval(cycleEv, 3400); }
    });
  });
  if (evPanels.length && !reduced) evTimer = setInterval(cycleEv, 3400);
  var news = [
    "Location-based dealers near you \u2014 Chennai, Bengaluru, Ahmedabad\u2026",
    "EV availability updated by dealers in your city\u2026",
    "EV news & blogs: charging, range guides, launches\u2026",
    "Offers: festive discounts, exchange bonus, charging credits\u2026"
  ];
  var ni = 0, newsEl = document.getElementById("evNews");
  if (newsEl && !reduced) setInterval(function () {
    newsEl.style.opacity = 0;
    setTimeout(function () { ni = (ni + 1) % news.length; newsEl.textContent = news[ni]; newsEl.style.opacity = 1; }, 400);
  }, 3400);

  var progress = document.querySelector(".scroll-progress");
  var laptop = document.getElementById("laptopEl");
  var laptopStage = document.getElementById("laptopStage");
  var screen = laptop.querySelector(".laptop-screen");
  var tlProgress = document.getElementById("tlProgress");
  var timeline = document.querySelector(".timeline");
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    if (timeline && tlProgress) {
      var r = timeline.getBoundingClientRect();
      var p = Math.min(Math.max((window.innerHeight * 0.75 - r.top) / r.height, 0), 1);
      tlProgress.style.height = p * 100 + "%";
    }
    if (!reduced && laptopStage) {
      var lr = laptopStage.getBoundingClientRect();
      var lp = Math.min(Math.max((window.innerHeight - lr.top) / (window.innerHeight * 0.95), 0), 1);
      screen.style.transform = "rotateX(" + (-72 + lp * 72) + "deg)";
      laptop.classList.toggle("open", lp > 0.72);
    } else { laptop.classList.add("open"); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  var countersDone = false;
  function maybeCounters(el) {
    if (!countersDone && el.closest && el.closest(".stats")) { countersDone = true; animateCounters(); }
  }
  if (!reduced && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray(".reveal").forEach(function (el) {
      window.gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", onEnter: function () { el.classList.add("shown"); maybeCounters(el); } }
      });
    });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("shown"); maybeCounters(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    if (reduced) document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("shown"); });
  }

  try {
    if (!reduced && window.THREE) {
      var canvas = document.getElementById("bg3d");
      var renderer = new window.THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      var scene = new window.THREE.Scene();
      var camera = new window.THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 14;
      var count = window.innerWidth < 700 ? 500 : 1100;
      var positions = new Float32Array(count * 3);
      for (var i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 36;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      }
      var geo = new window.THREE.BufferGeometry();
      geo.setAttribute("position", new window.THREE.BufferAttribute(positions, 3));
      var points = new window.THREE.Points(geo, new window.THREE.PointsMaterial({
        color: 0x67e8f9, size: 0.055, transparent: true, opacity: 0.75,
        blending: window.THREE.AdditiveBlending, depthWrite: false
      }));
      scene.add(points);
      var wire = new window.THREE.Mesh(
        new window.THREE.IcosahedronGeometry(3.4, 1),
        new window.THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.16 })
      );
      wire.position.set(7.5, 2.5, -3);
      scene.add(wire);
      var mouseX = 0, mouseY = 0;
      window.addEventListener("mousemove", function (e) {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
      function resize() {
        renderer.setSize(window.innerWidth, window.innerHeight);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
      }
      window.addEventListener("resize", resize);
      resize();
      (function animate(t) {
        requestAnimationFrame(animate);
        points.rotation.y = t * 0.00003 + mouseX * 0.12;
        points.rotation.x = mouseY * 0.08;
        wire.rotation.x = t * 0.00012;
        wire.rotation.y = t * 0.00018;
        wire.position.y = 2.5 + Math.sin(t * 0.0006) * 0.5;
        renderer.render(scene, camera);
      })(0);
    }
  } catch (err) {
    var c = document.getElementById("bg3d");
    if (c) c.style.display = "none";
  }
})();
