function showInputError(form, input, message, config) {
  const error = form.querySelector(`.${input.id}-error`);
  input.classList.add(config.inputErrorClass);
  error.textContent = message;
  error.classList.add(config.errorClass);
}

function hideInputError(form, input, config) {
  const error = form.querySelector(`.${input.id}-error`);
  input.classList.remove(config.inputErrorClass);
  error.classList.remove(config.errorClass);
  error.textContent = '';
}

function checkInputValidity(form, input, config) {
  input.setCustomValidity('');
  if (input.validity.patternMismatch) {
    input.setCustomValidity(input.dataset.errorMessage);
  }
  if (!input.validity.valid) showInputError(form, input, input.validationMessage, config);
  else hideInputError(form, input, config);
}

function hasInvalidInput(inputs) {
  return inputs.some((input) => !input.validity.valid);
}

function disableSubmitButton(button, config) {
  button.disabled = true;
  button.classList.add(...config.inactiveButtonClasses);
}

function enableSubmitButton(button, config) {
  button.disabled = false;
  button.classList.remove(...config.inactiveButtonClasses);
}

function toggleButtonState(form, inputs, button, config) {
  if (hasInvalidInput(inputs) || !config.canSubmit(form)) disableSubmitButton(button, config);
  else enableSubmitButton(button, config);
}

function setEventListeners(form, config) {
  const inputs = Array.from(form.querySelectorAll(config.inputSelector));
  const button = form.querySelector(config.submitButtonSelector);
  if (!inputs.length || !button) return;
  toggleButtonState(form, inputs, button, config);
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      checkInputValidity(form, input, config);
      toggleButtonState(form, inputs, button, config);
    });
  });
}

export function clearValidation(form, config) {
  form.querySelectorAll(config.inputSelector).forEach((input) => {
    input.setCustomValidity('');
    hideInputError(form, input, config);
  });
  disableSubmitButton(form.querySelector(config.submitButtonSelector), config);
}

export function enableValidation(config) {
  document.querySelectorAll(config.formSelector).forEach((form) => setEventListeners(form, config));
}