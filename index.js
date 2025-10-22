"use strict";

/**
 * Gets the current time in milliseconds and updates the specified element
 */
function updateTime() {
  const currentTime = Date.now();
  const timeElement = document.querySelector('[data-testid="test-user-time"]');

  if (timeElement) {
    timeElement.textContent = currentTime;
    timeElement.setAttribute("datetime", currentTime);
  }
}

/**
 * Gets form input and error elements by field name
 * @param {string} el - The field name (e.g., "name", "email")
 * @returns {[HTMLElement, HTMLElement] | null} Array of [input, error] elements or null if not found
 */
function getFormElements(el) {
  if (typeof el !== "string") return null;

  const input = document.querySelector(`[data-testid="test-contact-${el}"]`);
  const error = document.querySelector(
    `[data-testid="test-contact-error-${el}"]`
  );

  // Return null if either element is missing
  if (!input || !error) return null;

  return [input, error];
}

/**
 * Clears error state from an input field
 * @param {HTMLElement} inputElement - The input element to clear errors from
 * @param {HTMLElement} errorElement - The error message element to hide
 */
function clearError(inputElement, errorElement) {
  // Remove error styling
  inputElement.classList.remove("error");

  // Hide the error message text
  errorElement.classList.add("hidden");
  errorElement.textContent = "";

  // Remove accessibility markers for valid state
  inputElement.removeAttribute("aria-describedby");
  inputElement.removeAttribute("aria-invalid");
}

/**
 * Sets error state on an input field and displays error message
 * @param {HTMLElement} inputElement - The input element with the error
 * @param {HTMLElement} errorElement - The error message element to show
 * @param {string} message - The error message to display
 */
function setError(inputElement, errorElement, message) {
  const errorId = errorElement.id;

  // Add error styling
  inputElement.classList.add("error");

  // Show and set the error message text
  errorElement.textContent = message;
  errorElement.classList.remove("hidden");

  // Set accessibility markers
  // 1. Link the input to the error element via aria-describedby
  inputElement.setAttribute("aria-describedby", errorId);
  // 2. Signal that the input is in an invalid state
  inputElement.setAttribute("aria-invalid", "true");
}

const formValidators = {
  required: (message) => {
    return (value) => (value === "" ? message : null);
  },
  minLength: (min, message) => {
    return (value) => (value.length < min ? message : null);
  },
  email: (message) => {
    return (value) =>
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? message : null;
  },
};

/**
 * Validates a value against an array of validator functions
 * @param {string} value - The value to validate
 * @param {Function[]} validators - Array of validator functions that return error message or null
 * @returns {string | null} First error message found, or null if valid
 */
const validateField = (value, validators) => {
  for (const validator of validators) {
    const error = validator(value);
    if (error) return error; // Return first error
  }
  return null; // No errors
};

document.addEventListener("DOMContentLoaded", () => {
  updateTime();

  const contactForm = document.getElementById("contact-form");
  const successMessage = document.querySelector(
    "[data-testid='test-contact-success']"
  );

  // Early return if form doesn't exist
  if (!contactForm || !successMessage) {
    console.error("Contact form or success message not found");
    return;
  }

  const { required, minLength, email } = formValidators;

  const validations = {
    name: [required("Full Name is required.")],
    email: [
      required("Email Address is required."),
      email("Please enter a valid email."),
    ],
    subject: [required("Subject is required.")],
    message: [
      required("Message is required."),
      minLength(10, "Message should be at least 10 characters."),
    ],
  };

  const fields = Object.keys(validations)
    .map((name) => {
      const elements = getFormElements(name);

      if (!elements) {
        console.warn(`Form elements not found for field: ${name}`);
        return null;
      }

      const [input, error] = elements;

      input.addEventListener("input", () => {
        const errorMsg = validateField(input.value.trim(), validations[name]);
        if (!errorMsg) clearError(input, error);
      });

      return { name, input, error, validators: validations[name] };
    })
    .filter(Boolean); // Remove null entries

  // Check if we have all required fields
  if (fields.length !== Object.keys(validations).length) {
    console.error("Some form fields are missing from the DOM");
    return;
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    successMessage.classList.add("hidden");

    const errors = fields.map((field) => {
      const value = field.input.value.trim();
      const errorMsg = validateField(value, field.validators);

      clearError(field.input, field.error);
      if (errorMsg) setError(field.input, field.error, errorMsg);

      return errorMsg;
    });

    const formIsValid = errors.every((err) => !err);

    if (formIsValid) {
      const formData = Object.fromEntries(
        fields.map((f) => [f.name, f.input.value.trim()])
      );

      console.log(formData);
      successMessage.classList.remove("hidden");
      contactForm.reset();
      fields[0].input.focus();
    } else {
      document.querySelector('[aria-invalid="true"]')?.focus();
    }
  });
});
