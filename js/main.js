(() => {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const closeDrawerBtn = document.getElementById("close-drawer");
    const drawerBackdrop = document.getElementById("drawer-backdrop");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    function openDrawer() {
        mobileDrawer.classList.add("open");
        drawerBackdrop.classList.add("open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        hamburgerBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
        mobileDrawer.classList.remove("open");
        drawerBackdrop.classList.remove("open");
        mobileDrawer.setAttribute("aria-hidden", "true");
        hamburgerBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    if (hamburgerBtn && mobileDrawer && closeDrawerBtn && drawerBackdrop) {
        hamburgerBtn.addEventListener("click", openDrawer);
        closeDrawerBtn.addEventListener("click", closeDrawer);
        drawerBackdrop.addEventListener("click", closeDrawer);
        mobileLinks.forEach((link) => link.addEventListener("click", closeDrawer));
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && mobileDrawer.classList.contains("open")) {
                closeDrawer();
            }
        });
    }

    // Active nav link highlight
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if ("IntersectionObserver" in window) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id;
                        navLinks.forEach((link) => {
                            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                        });
                        mobileLinks.forEach((link) => {
                            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );
        sections.forEach((section) => navObserver.observe(section));
    }

    // Project filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            projectCards.forEach((card) => {
                const categories = (card.dataset.category || "").split(/\s+/);
                const visible = filter === "all" || categories.includes(filter);
                card.classList.toggle("hidden-card", !visible);
            });
        });
    });

    // Toast notification
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
    }

    // Copy email
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", async () => {
            const email = copyEmailBtn.dataset.copy;
            try {
                await navigator.clipboard.writeText(email);
                showToast(`Copied ${email}`);
            } catch {
                showToast(email);
            }
        });
    }

    // Contact form
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const subject = document.getElementById("contact-subject").value.trim();
            const message = document.getElementById("contact-message").value.trim();

            if (!name || !email || !subject || !message) {
                if (formStatus) formStatus.textContent = "Please fill in all fields.";
                return;
            }

            const body = `Hi Anamika,\n\n${message}\n\nBest regards,\n${name} (${email})`;
            const mailtoUrl = `mailto:anamikatverma888@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoUrl;

            if (formStatus) {
                formStatus.textContent = "Opening your email client...";
            }
            showToast("Opening email client to send your message.");
            contactForm.reset();
        });
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();