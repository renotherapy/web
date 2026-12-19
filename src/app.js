const menuButton = document.querySelector("[data-menu-button]");
const mobileNavigation = document.querySelector("[data-mobile-navigation]");
const form = document.querySelector("[data-estimate-form]");
const formMessage = document.querySelector("[data-form-message]");
const formButton = form?.querySelector('button[type="submit"]');
const year = document.querySelector("[data-current-year]");
const serviceSelect = document.querySelector("#service");

if (year) year.textContent = new Date().getFullYear();

const requestedService = new URLSearchParams(window.location.search).get("service");
if (serviceSelect && requestedService) {
  const matchingOption = [...serviceSelect.options].find((option) => option.text === requestedService);
  if (matchingOption) serviceSelect.value = matchingOption.value;
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  mobileNavigation?.classList.toggle("nav-open", !isOpen);
});

mobileNavigation?.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuButton?.setAttribute("aria-expanded", "false");
  mobileNavigation.classList.remove("nav-open");
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (formButton.disabled || !form.reportValidity()) return;

  const data = new FormData(form);
  if (form.action.startsWith("mailto:")) {
    openEmailDraft(form.action, data);
    return;
  }

  formButton.disabled = true;
  formMessage.textContent = "Sending your enquiry…";

  try {
    const response = await fetch(form.action, {
      method: form.method,
      headers: { Accept: "application/json" },
      body: data,
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) throw new Error(`Estimate form returned ${response.status}`);

    form.reset();
    formMessage.textContent = "Thank you. Renotherapy received your enquiry.";
  } catch {
    formMessage.textContent = "We couldn’t confirm that your enquiry was received. Your details are still here. Try again, or call or email Renotherapy.";
  } finally {
    formButton.disabled = false;
  }
});

function openEmailDraft(recipient, data) {
  const subject = `Renovation enquiry — ${data.get("service")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Phone: ${data.get("phone") || "Not provided"}`,
    `Service: ${data.get("service")}`,
    "",
    "Project details:",
    data.get("details"),
  ].join("\n");

  formMessage.textContent = "Review and send the draft from your email app. You can also call Renotherapy for an estimate.";
  window.location.href = `${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
