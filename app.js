const steps = [
  {
    label: "Step 01",
    title: "向 New CIES Office 申请净资产评估",
    copy: "通常需要会计师协助准备证明文件，确认申请人满足 HK$3,000 万净资产要求。"
  },
  {
    label: "Step 02",
    title: "取得证明后递交入境申请",
    copy: "向入境事务处提交 New CIES 入境申请，申请获原则批准后，再按指定时间完成承诺投资。"
  },
  {
    label: "Step 03",
    title: "配置 HK$3,000 万许可投资",
    copy: "至少 HK$2,700 万进入许可投资资产，另有 HK$300 万进入 CIES Investment Portfolio，并接受投资要求核验。"
  },
  {
    label: "Step 04",
    title: "持续维持投资组合",
    copy: "获批后仍需按规则维持组合，并在周年节点提交投资组合维持要求相关材料。"
  }
];

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 60, 260)}ms`;
  revealObserver.observe(element);
});

const stepButtons = document.querySelectorAll(".step");
const stepLabel = document.querySelector("#stepLabel");
const stepTitle = document.querySelector("#stepTitle");
const stepCopy = document.querySelector("#stepCopy");

function setStep(index) {
  const selected = steps[index];
  stepLabel.textContent = selected.label;
  stepTitle.textContent = selected.title;
  stepCopy.textContent = selected.copy;

  stepButtons.forEach((button) => {
    const active = Number(button.dataset.step) === index;
    button.classList.toggle("is-active", active);
  });
}

stepButtons.forEach((button) => {
  button.addEventListener("click", () => setStep(Number(button.dataset.step)));
});

document.querySelector(".path-panel")?.addEventListener("pointermove", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  event.currentTarget.style.setProperty("--mx", `${x}%`);
  event.currentTarget.style.setProperty("--my", `${y}%`);
});

setStep(0);
