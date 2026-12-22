(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Preloader ---------- */
  window.addEventListener("load", function () {
    setTimeout(function () {
      var p = document.getElementById("preloader");
      if (p) p.classList.add("done");
    }, reduced ? 0 : 650);
  });
  setTimeout(function () { // safety: never trap the visitor
    var p = document.getElementById("preloader");
    if (p) p.classList.add("done");
  }, 3000);

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Typing roles ---------- */
  var roles = [
    "Spring Boot Developer",
    "React Developer",
    "Microservices Architect",
    "Kafka Event Engineer",
    "Team Lead"
  ];
  var typingEl = document.getElementById("typing");
  if (reduced) {
    typingEl.textContent = roles[0];
  } else {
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

  /* ---------- Skill keyboard ---------- */
  var skills = [
    { key: "J", name: "Java 21", tag: "BACKEND", level: 92, label: "Expert · 5 years",
      desc: "My core language for five years — modern Java with records, sealed types and deep Collections / concurrency knowledge." },
    { key: "S", name: "Spring Boot", tag: "BACKEND", level: 92, label: "Expert · 5 years",
      desc: "Production microservices with Spring Cloud Gateway, Eureka, JPA/Hibernate and Spring AI integrations." },
    { key: "R", name: "React", tag: "FRONTEND", level: 90, label: "Expert · 5 years",
      desc: "Five years of React product work — dashboards, e-commerce storefronts and enterprise UIs with TypeScript." },
    { key: "K", name: "Kafka", tag: "MESSAGING", level: 84, label: "Advanced",
      desc: "Event-driven systems for live vessel tracking — producers, consumers, webhooks and reliable stream processing." },
    { key: "P", name: "PostgreSQL", tag: "DATA", level: 86, label: "Advanced",
      desc: "Schema design, complex queries, indexing and optimisation, with Liquibase-managed migrations." },
    { key: "T", name: "TypeScript", tag: "FRONTEND", level: 88, label: "Advanced",
      desc: "Type-safe React and Node codebases — the default for every frontend I ship." },
    { key: "M", name: "Microservices", tag: "ARCHITECTURE", level: 88, label: "Advanced",
      desc: "Service boundaries, API gateways, service discovery, resilience and honest trade-offs at scale." },
    { key: "E", name: "Spring Security", tag: "BACKEND", level: 84, label: "Advanced",
      desc: "Authentication and authorisation for enterprise APIs — JWT, role-based access and secure-by-default design." },
    { key: "A", name: "JPA / Hibernate", tag: "DATA", level: 85, label: "Advanced",
      desc: "Entity modelling, transaction management, optimistic locking and N+1 hunting in production systems." },
    { key: "D", name: "MongoDB", tag: "DATA", level: 78, label: "Proficient",
      desc: "Document modelling for e-commerce catalogues and flexible product data." },
    { key: "N", name: "Node.js", tag: "BACKEND", level: 80, label: "Proficient",
      desc: "Express and NestJS services, AIS/webhook integrations and API layers alongside Java systems." },
    { key: "G", name: "Git", tag: "TOOLING", level: 90, label: "Expert",
      desc: "Branching strategies, code reviews and release coordination across a five-person team." }
  ];

  var kb = document.getElementById("keyboardEl");
  var panel = {
    tag: document.getElementById("skillTag"),
    name: document.getElementById("skillName"),
    desc: document.getElementById("skillDesc"),
    bar: document.getElementById("skillBar"),
    level: document.getElementById("skillLevel")
  };
  var keyEls = {};

  function selectSkill(skill, el) {
    Object.keys(keyEls).forEach(function (k) { keyEls[k].classList.remove("active"); });
    if (el) el.classList.add("active");
    panel.tag.textContent = skill.tag;
    panel.name.textContent = skill.name;
    panel.desc.textContent = skill.desc;
    panel.bar.style.width = skill.level + "%";
    panel.level.textContent = skill.label;
    if (!reduced && window.gsap) {
      window.gsap.fromTo("#skillPanel", { y: 8, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
    }
  }

  skills.forEach(function (skill, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "key" + (i === 0 ? " active" : "");
    btn.setAttribute("aria-label", skill.name + " skill");
    btn.innerHTML = "<small>" + skill.key + "</small><b>" + skill.name + "</b>";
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
  panel.bar.style.width = skills[0].level + "%";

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

  /* ---------- Counters ---------- */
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

  /* ---------- Scroll: progress, timeline, laptop ---------- */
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
      var angle = -72 + lp * 72; // -72deg (closed-ish) -> 0 (open)
      screen.style.transform = "rotateX(" + angle + "deg)";
      laptop.classList.toggle("open", lp > 0.72);
    } else {
      laptop.classList.add("open");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Reveal animations (GSAP if present, else IntersectionObserver) ---------- */
  var countersDone = false;
  function maybeCounters(el) {
    if (!countersDone && el.closest && el.closest(".stats")) {
      countersDone = true;
      animateCounters();
    }
  }
  if (!reduced && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray(".reveal").forEach(function (el) {
      window.gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: {
          trigger: el, start: "top 88%",
          onEnter: function () { el.classList.add("shown"); maybeCounters(el); }
        }
      });
    });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          maybeCounters(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    if (reduced) document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("shown"); });
  }

  /* ---------- Project tilt ---------- */
  if (!reduced && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateY(" + x * 8 + "deg) rotateX(" + -y * 8 + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------- Three.js particle background (graceful fallback) ---------- */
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
      var mat = new window.THREE.PointsMaterial({
        color: 0x67e8f9, size: 0.055, transparent: true, opacity: 0.75,
        blending: window.THREE.AdditiveBlending, depthWrite: false
      });
      var points = new window.THREE.Points(geo, mat);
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
    /* Background is decorative — the site works without it. */
    var c = document.getElementById("bg3d");
    if (c) c.style.display = "none";
  }
})();
