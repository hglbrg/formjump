<script lang="ts">
	import { markInvalid, updateInvalidState } from '#lib/formValidation';

	let submissionMessage = '';

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		submissionMessage = 'Your message is ready to send. Thank you!';
	}
</script>

<main class="container">
	<h1>Quick inquiry</h1>
	<p>Send a short message to the workshop team. All five fields are required.</p>

	<form
		onsubmit={handleSubmit}
		oninvalidcapture={markInvalid}
		oninput={updateInvalidState}
		onchange={updateInvalidState}
	>
		<div class="grid">
			<label for="quick-name">
				Name <span>(required)</span>
				<input
					id="quick-name"
					name="name"
					autocomplete="name"
					pattern="[A-Za-z0-9]+"
					title="Use letters and numbers only."
					aria-describedby="quick-name-hint quick-name-error"
					required
				/>
				<small id="quick-name-error"></small>
				<small id="quick-name-hint">Use letters and numbers only, with no spaces or punctuation.</small>
			</label>

			<label for="quick-email">
				Email address <span>(required)</span>
				<input
					id="quick-email"
					name="email"
					type="email"
					autocomplete="email"
					pattern="[^@\s]+@[^@\s.]+(\.[^@\s.]+)+"
					title="Enter an email address with a domain and top-level domain, such as name@example.travel."
					aria-describedby="quick-email-hint quick-email-error"
					required
				/>
				<small id="quick-email-error"></small>
				<small id="quick-email-hint">Any valid top-level domain is accepted.</small>
			</label>
		</div>

		<label for="quick-topic">
			Topic <span>(required)</span>
			<select id="quick-topic" name="topic" aria-describedby="quick-topic-error" required>
				<option value="" selected disabled>Select a topic</option>
				<option value="registration">Registration</option>
				<option value="access">Access needs</option>
				<option value="other">Something else</option>
			</select>
			<small id="quick-topic-error"></small>
		</label>

		<label for="quick-message">
			Message <span>(required)</span>
			<textarea
				id="quick-message"
				name="message"
				aria-describedby="quick-message-error"
				rows="4"
				required
			></textarea>
			<small id="quick-message-error"></small>
		</label>

		<label for="quick-contact-consent">
			<input
				id="quick-contact-consent"
				type="checkbox"
				name="contactConsent"
				aria-describedby="quick-contact-consent-error"
				required
			/>
			I agree to be contacted about this message. <span>(required)</span>
			<small id="quick-contact-consent-error"></small>
		</label>

		<button type="submit">Send message</button>
		<p role="status" aria-live="polite">{submissionMessage}</p>
	</form>
</main>
