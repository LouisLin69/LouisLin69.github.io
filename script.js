const details = {
  resume: {
    kicker: "React / JavaScript",
    title: "AI Resume Builder",
    body:
      "这个项目的重点不是普通表单，而是把简历创建流程拆成可持续编辑的工作区：访客进入后可以从空白状态开始，添加技能、项目、经历、教育模块，并在实时预览中看到结构变化。后续可扩展为模板切换、AI 文案优化和版本管理。"
  },
  playpal: {
    kicker: "Frontend Interaction",
    title: "PlayPal 游戏推荐网页",
    body:
      "PlayPal 的核心用户路径是浏览、筛选、查看详情。我负责筛选逻辑和详情内容呈现，让用户可以按人数、时长、风格、形式和价格缩小选择范围。这个项目适合继续沉淀为一个完整的推荐系统或社交游戏发现工具。"
  },
  supply: {
    kicker: "INFO / Systems Case Study",
    title: "Fashion Supply Chain Traceability Platform",
    body:
      "这个方向聚焦 FashionForward 的可持续时尚供应链。需求分析包括 supplier onboarding、区块链溯源、物流管理、IoT 条件监测和 analytics dashboard；我把它整理成可视化平台需求，方便后续继续发展成产品原型。"
  }
};

const courses = {
  build: {
    kicker: "Build",
    title: "Frontend & Information Systems",
    body: "从网页开发、React/Vite 作业、数据库与信息系统课程里训练把需求落成可运行界面。",
    chips: [
      "INFO 340 Web Development",
      "INFO 330 Databases",
      "INFO 201 Technical Foundations",
      "CSE 160 Data Programming"
    ]
  },
  design: {
    kicker: "Design",
    title: "UI, Interaction & Product Thinking",
    body: "围绕界面层级、用户路径、原型呈现和团队产品迭代，形成从设计判断到前端实现的连接。",
    chips: [
      "INFO 360 Design Methods",
      "INFO 380 Product Crew",
      "INFO 463B Computers as Theater",
      "PlayPal Interaction Project"
    ]
  },
  data: {
    kicker: "Data",
    title: "Analysis, Visualization & BI",
    body: "用 R、可视化、数据整理和 dashboard 思维处理复杂信息，强调趋势、比较和决策可读性。",
    chips: [
      "INFO 310 Data Visualization",
      "INFO 201 Data in R",
      "INFO 330 Business Intelligence",
      "Interactive Graphs / Shiny"
    ]
  },
  research: {
    kicker: "Research",
    title: "Research Methods & Social Context",
    body: "从研究问题、文献综述、访谈、问卷、A/B survey 到社会议题呈现，训练把模糊问题变成可验证证据。",
    chips: [
      "INFO 300 Research Methods",
      "INFO 290 Group Project",
      "Seattle Segregation Presentation",
      "ECON 201 Macro / Micro Context"
    ]
  }
};

const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const copyEmail = document.querySelector("#copyEmail");
const toast = document.querySelector("#toast");
const modal = document.querySelector("#detailModal");
const closeModal = document.querySelector("#closeModal");
const modalKicker = document.querySelector("#modalKicker");
const modalTitle = document.querySelector("#modalTitle");
const modalBody = document.querySelector("#modalBody");
const coursePreview = document.querySelector("#coursePreview");
const courseChips = document.querySelector("#courseChips");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function updateThemeIcon() {
  const icon = themeToggle.querySelector("i, svg");
  if (!icon) return;
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "切换到浅色主题" : "切换到深色主题");
  themeToggle.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}"></i>`;
  refreshIcons();
}

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "" : "dark";
  if (next) {
    root.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
  } else {
    delete root.dataset.theme;
    localStorage.removeItem("portfolio-theme");
  }
  updateThemeIcon();
});

copyEmail.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("louis042200@gmail.com");
    toast.textContent = "Email copied";
    toast.classList.add("show");
    window.setTimeout(() => {
      toast.classList.remove("show");
      toast.textContent = "";
    }, 2400);
  } catch {
    window.location.href = "mailto:louis042200@gmail.com";
  }
});

document.querySelectorAll("[data-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    const item = details[button.dataset.detail];
    if (!item) return;
    modalKicker.textContent = item.kicker;
    modalTitle.textContent = item.title;
    modalBody.textContent = item.body;
    modal.showModal();
    document.body.classList.add("modal-open");
  });
});

function closeDetailModal() {
  modal.close();
  document.body.classList.remove("modal-open");
}

closeModal.addEventListener("click", closeDetailModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeDetailModal();
});
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

document.querySelectorAll(".course-tab").forEach((button) => {
  button.addEventListener("click", () => {
    const course = courses[button.dataset.course];
    if (!course) return;

    document.querySelectorAll(".course-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    coursePreview.querySelector(".eyebrow").textContent = course.kicker;
    coursePreview.querySelector("h3").textContent = course.title;
    coursePreview.querySelector(".course-summary p").textContent = course.body;
    courseChips.innerHTML = course.chips.map((item) => `<span>${item}</span>`).join("");
  });
});

document.querySelectorAll(".life-filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".life-filter").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    const filter = button.dataset.lifeFilter;
    document.querySelectorAll(".life-card").forEach((card) => {
      const categories = card.dataset.lifeCategory.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const navLinks = [...document.querySelectorAll(".nav-links a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((section) => navObserver.observe(section));

const canTilt = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (canTilt) {
  document.querySelectorAll("[data-tilt]").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 7}deg) translateY(-2px)`;
    });

    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

updateThemeIcon();
refreshIcons();
