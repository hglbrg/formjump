type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function isFormControl(target: EventTarget | null): target is FormControl {
	return (
		target instanceof HTMLInputElement ||
		target instanceof HTMLSelectElement ||
		target instanceof HTMLTextAreaElement
	);
}

function updateErrorMessage(control: FormControl) {
	const errorMessage = document.getElementById(`${control.id}-error`);
	if (errorMessage) {
		errorMessage.textContent = control.validity.valid ? '' : control.validationMessage;
	}
}

export function markInvalid(event: Event) {
	if (isFormControl(event.target)) {
		event.target.setAttribute('aria-invalid', 'true');
		updateErrorMessage(event.target);
	}
}

export function updateInvalidState(event: Event) {
	if (isFormControl(event.target) && event.target.hasAttribute('aria-invalid')) {
		event.target.setAttribute('aria-invalid', String(!event.target.validity.valid));
		updateErrorMessage(event.target);
	}
}
