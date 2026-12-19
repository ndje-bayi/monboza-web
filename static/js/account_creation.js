class RegistrationWizard {

    constructor(form) {
        this.form = form;
        this.header = document.querySelector('#form-purpose');
        this.steps = Array.from(
            form.querySelectorAll("[data-step]")
        );

        this.storageKey = "registration_progress";

        this.currentStep = 0;

        this.validators = {
            "email-or-phone": input => this.validateEmailOrPhone(input),
            "full-name": input => this.validateFullName(input)
        }

        this.init();
    }

    init() {

        this.restoreProgress();

        this.showStep(this.currentStep, false);

        this.form.querySelectorAll("[data-next]")
            .forEach(button => {
                button.addEventListener("click", () => this.next());
            });

        this.form.querySelectorAll("[data-previous]")
            .forEach(button => {
                button.addEventListener("click", () => this.previous());
            });

        this.form.addEventListener("input", () => {
            this.saveProgress();
        });

        this.form.addEventListener("change", () => {
            this.saveProgress();
        });

        this.form.addEventListener("submit", event => {
            event.preventDefault();

            if (this.validateStep(this.currentStep)) {
                this.submit();
            }
        });

    }

    next() {

        if (!this.validateStep(this.currentStep)) {
            return;
        }

        if (this.currentStep < this.steps.length - 1) {

            this.currentStep++;

            this.saveProgress();

            this.showStep(this.currentStep);
        }

    }

    previous() {

        if (this.currentStep > 0) {

            this.currentStep--;

            this.saveProgress();

            this.showStep(this.currentStep);

        }

    }

    checkLiveValidity(){
        if(wizard.validators[this.dataset.validate]?.(this))
            wizard.setAsValidInput(this);
    }

    setAsValidInput(input){
        input.setCustomValidity('');
        input.removeEventListener('input', this.checkLiveValidity)
        return true;
    }

    setAsInvalidInput(input, tooltipMessage){
        input.setCustomValidity(tooltipMessage)
        input.reportValidity();
        input.addEventListener('input', this.checkLiveValidity)
        return false;
    }

    validateEmail(input, email){
        console.log(email);
        return this.setAsValidInput(input);
    }

    validatePhone(input, phone){
        return this.setAsValidInput(input);
    }

    validateFullName(input){
        if (typeof input.value !== "string") return this.setAsInvalidInput(input, t.render("type"));
        const value = input.value.replace(/\s+/g, " ").trim();
        if (!value) return this.setAsInvalidInput(input, t.render("field required"));
        const names = value.split(' ');
        if (names.length < 2) return this.setAsInvalidInput(input, t.render("full name format"));
        let name = value.normalize("NFC");
        if (name.length < 5) return this.setAsInvalidInput(input, t.render("too_short"));
        if (name.length > 100) return this.setAsInvalidInput(input, t.render('too_long'));
        const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s'.\-]*$/u;
        if (!NAME_RE.test(name)) return this.setAsInvalidInput(input, t.render('invalid_char'));
        if (!/\p{L}/u.test(name)) return this.setAsInvalidInput(input, t.render('no_letters'));
        if (/^['.\-]|['.\-]$/.test(name) || (/['.\-]{2,}/.test(name))) 
            return this.setAsInvalidInput(input, t.render("bad_punctuation"));
        input.value = value
        return this.setAsValidInput(input)
    }

    validateEmailOrPhone(input){
        const value = input.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const phoneRegex = /^\+?[0-9\s()-]{8,20}$/;
        
        const is_email = emailRegex.test(value);
        const is_phone = phoneRegex.test(value);

        if (!is_email && !is_phone) return this.setAsInvalidInput(input, t.render('contact missing'))
        if (is_email) return this.validateEmail(input, value)
        else return this.validatePhone(input, value)
    }

    validetePassword(input){
        const COMPOSITION_RULES = [
            { test: (p) => p.length >= 8,           code: "too_short",  message: "At least 8 characters" },
            { test: (p) => /[a-z]/.test(p),         code: "no_lower",   message: "Must contain a lowercase letter" },
            { test: (p) => /[A-Z]/.test(p),         code: "no_upper",   message: "Must contain an uppercase letter" },
            { test: (p) => /\d/.test(p),            code: "no_digit",   message: "Must contain a number" },
            { test: (p) => /[^A-Za-z0-9]/.test(p),  code: "no_special", message: "Must contain a special character" },
        ];
    }

    showStep(index, animate = true) {
        const targetStep = this.steps[index];
        if (!targetStep) return;

        targetStep.classList.add("active");
        targetStep.removeAttribute("aria-hidden");
        targetStep.inert = false;

        if (animate) {
            targetStep.classList.add("entering");
            requestAnimationFrame(() => {
                targetStep.classList.remove("entering");
            });
        }

        const focusTarget = targetStep.querySelector(
            "input:not([type=hidden]), select, textarea, button"
        );

        if (focusTarget) {
            focusTarget.focus();
        } else if (document.activeElement instanceof HTMLElement) {
           
            document.activeElement.blur();
        }

        this.steps.forEach((step, i) => {
            if (i !== index) {
                step.classList.remove("active");
                step.setAttribute("aria-hidden", "true");
                step.inert = true;
            }
        });
        this.header?.scrollTo({ top: 0, behavior: "smooth" });
    }

    validateStep(index) {

        const inputs = this.steps[index].querySelectorAll("input, select, textarea");

        for (const input of inputs) {
            const validation_status = this.validators[input.dataset.validate]?.(input);
            if (validation_status == false) return false;
        }

        return true;

    }

    saveProgress() {

        const formData = {};

        const inputs = this.form.querySelectorAll(
            "input, select, textarea"
        );

        inputs.forEach(input => {
            if (
                input.type === "password" ||
                input.type === "hidden" ||
                input.dataset.noPersist !== undefined
            ) {
                return;
            }

            if (!input.name) return;

            if (input.type === "checkbox") {

                formData[input.name] = input.checked;

            } else if (input.type === "radio") {

                if (input.checked) {
                    formData[input.name] = input.value;
                }

            } else {

                formData[input.name] = input.value;

            }

        });

        const progress = {
            currentStep: this.currentStep,
            formData: formData
        };

        sessionStorage.setItem(
            this.storageKey,
            JSON.stringify(progress)
        );

    }

    restoreProgress() {

        const savedProgress = sessionStorage.getItem(
            this.storageKey
        );

        if (!savedProgress) return;

        try {

            const progress = JSON.parse(savedProgress);

            this.currentStep = Math.min(
                Math.max(
                    Number.isInteger(progress.currentStep)
                        ? progress.currentStep
                        : 0,
                    0
                ),
                this.steps.length - 1
            );

            const formData = progress.formData || {};

            Object.entries(formData).forEach(([name, value]) => {

                const inputs = this.form.querySelectorAll(
                    `[name="${CSS.escape(name)}"]`
                );

                inputs.forEach(input => {

                    if (
                        input.type === "password" ||
                        input.type === "hidden" ||
                        input.dataset.noPersist !== undefined
                    ) {
                        return;
                    }

                    if (input.type === "checkbox") {

                        input.checked = Boolean(value);

                    } else if (input.type === "radio") {

                        input.checked = input.value === value;

                    } else {

                        input.value = value;

                    }

                });

            });

        } catch (error) {

            console.error(
                "Unable to restore registration progress:",
                error
            );

            this.clearProgress();

        }

    }

    clearProgress() {

        sessionStorage.removeItem(this.storageKey);

    }

    async submit() {

        const formData = new FormData(this.form);

        const data = Object.fromEntries(formData.entries());

        try {

            const response = await fetch("/api/register", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)

            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.detail || t.render("registration failed.")
                );
            }

            this.clearProgress();

            alert(t.render("registration successful!"));

        } catch (error) {

            console.error(error);

            alert(error.message);

        }

    }

}

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#registrationForm");

    if (form) {
        wizard = new RegistrationWizard(form);
    }

});
