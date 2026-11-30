<script lang="ts">
	import { markInvalid, updateInvalidState } from '#lib/formValidation';

	let termsDialog: HTMLDialogElement;
	let submissionMessage = '';

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		submissionMessage = 'Your workshop registration is ready. Thank you!';
	}
</script>

<main class="container">
	<h1>Workshop registration</h1>
	<p>
		Use this form to register for a community workshop. Fields marked required must be completed.
	</p>

	<form
		onsubmit={handleSubmit}
		oninvalidcapture={markInvalid}
		oninput={updateInvalidState}
		onchange={updateInvalidState}
	>
		<article aria-labelledby="about-you-heading">
			<h2 id="about-you-heading">About you</h2>

			<div class="grid">
				<label for="first-name">
					First name <span>(required)</span>
					<input
						id="first-name"
						name="firstName"
						autocomplete="given-name"
						pattern="[A-Za-z0-9]+"
						title="Use letters and numbers only."
						aria-describedby="name-hint first-name-error"
						required
					/>
					<small id="first-name-error"></small>
				</label>
				<label for="last-name">
					Last name <span>(required)</span>
					<input
						id="last-name"
						name="lastName"
						autocomplete="family-name"
						pattern="[A-Za-z0-9]+"
						title="Use letters and numbers only."
						aria-describedby="name-hint last-name-error"
						required
					/>
					<small id="last-name-error"></small>
				</label>
			</div>
			<small id="name-hint">Use letters and numbers only, with no spaces or punctuation.</small>

			<div class="grid">
				<label for="email">
					Email address <span>(required)</span>
					<input
						id="email"
						name="email"
						type="email"
						autocomplete="email"
						pattern="[^@\s]+@[^@\s.]+(\.[^@\s.]+)+"
						title="Enter an email address with a domain and top-level domain, such as name@example.travel."
						aria-describedby="email-hint email-error"
						required
					/>
					<small id="email-error"></small>
					<small id="email-hint">We’ll send your registration details to this address.</small>
				</label>

				<label for="phone">
					Phone number <span>(optional)</span>
					<input id="phone" name="phone" type="tel" autocomplete="tel" />
				</label>
			</div>

			<div class="grid">
				<label for="organization">
					Organization <span>(optional)</span>
					<input id="organization" name="organization" autocomplete="organization" />
				</label>

				<label for="role">
					What best describes your role? <span>(required)</span>
					<select id="role" name="role" aria-describedby="role-error" required>
						<option value="" selected disabled>Select a role</option>
						<option value="student">Student</option>
						<option value="educator">Educator</option>
						<option value="community-member">Community member</option>
						<option value="other">Other</option>
					</select>
					<small id="role-error"></small>
				</label>
			</div>
		</article>

		<article aria-labelledby="location-heading">
			<h2 id="location-heading">Mailing address</h2>

			<div class="grid">
				<label for="address-line-1">
					Street address <span>(required)</span>
					<input
						id="address-line-1"
						name="addressLine1"
						autocomplete="address-line1"
						aria-describedby="address-line-1-error"
						required
					/>
					<small id="address-line-1-error"></small>
				</label>
				<label for="address-line-2">
					Apartment, suite, or unit <span>(optional)</span>
					<input
						id="address-line-2"
						name="addressLine2"
						autocomplete="address-line2"
					/>
				</label>
			</div>

			<div class="grid">
				<label for="city">
					City <span>(required)</span>
					<input
						id="city"
						name="city"
						autocomplete="address-level2"
						aria-describedby="city-error"
						required
					/>
					<small id="city-error"></small>
				</label>
				<label for="region">
					State, province, or region <span>(required)</span>
					<input
						id="region"
						name="region"
						autocomplete="address-level1"
						aria-describedby="region-error"
						required
					/>
					<small id="region-error"></small>
				</label>

				<label for="postal-code">
					Postal code <span>(required)</span>
					<input
						id="postal-code"
						name="postalCode"
						autocomplete="postal-code"
						aria-describedby="postal-code-error"
						required
					/>
					<small id="postal-code-error"></small>
				</label>
				<label for="country">
					Country or region <span>(required)</span>
					<input
						id="country"
						name="country"
						autocomplete="country-name"
						aria-describedby="country-error"
						required
					/>
					<small id="country-error"></small>
				</label>
			</div>
		</article>

		<article aria-labelledby="workshop-heading">
			<h2 id="workshop-heading">Workshop details</h2>

			<label for="session">
				Preferred session <span>(required)</span>
				<select id="session" name="session" aria-describedby="session-error" required>
					<option value="" selected disabled>Select a session</option>
					<option value="morning">Morning session</option>
					<option value="afternoon">Afternoon session</option>
					<option value="either">Either session works for me</option>
				</select>
				<small id="session-error"></small>
			</label>

			<div class="grid">
				<label for="dietary-needs">
					Dietary needs <span>(optional)</span>
					<textarea
						id="dietary-needs"
						name="dietaryNeeds"
						aria-describedby="dietary-hint"
						rows="3"
					></textarea>
					<small id="dietary-hint">Share any dietary requirements we should know about.</small>
				</label>

				<label for="accessibility-needs">
					Access needs or accommodations <span>(optional)</span>
					<textarea
						id="accessibility-needs"
						name="accessibilityNeeds"
						aria-describedby="accessibility-hint"
						rows="3"
					></textarea>
					<small id="accessibility-hint">Tell us how we can help you take part comfortably.</small>
				</label>
			</div>

			<fieldset>
				<legend>How may we contact you about this registration?</legend>
				<label for="contact-email">
					<input id="contact-email" type="radio" name="contactPreference" value="email" checked />
					Email
				</label>
				<label for="contact-phone">
					<input id="contact-phone" type="radio" name="contactPreference" value="phone" />
					Phone
				</label>
			</fieldset>

			<fieldset>
				<legend>Updates</legend>
				<label for="workshop-updates">
					<input id="workshop-updates" type="checkbox" name="workshopUpdates" />
					Send me occasional updates about future workshops.
				</label>
			</fieldset>
		</article>

		<article aria-labelledby="agreement-heading">
			<h2 id="agreement-heading">Agreement</h2>
			<fieldset>
				<legend>Terms and conditions</legend>
				<label for="terms">
					<input
						id="terms"
						type="checkbox"
						name="terms"
						aria-describedby="terms-error"
						required
					/>
					I agree to the workshop terms and conditions (required).
				</label>
				<small id="terms-error"></small>
				<button type="button" class="text" onclick={() => termsDialog.showModal()}>
					Read the workshop terms and conditions
				</button>
			</fieldset>
		</article>

		<button type="submit">Review registration</button>
		<p role="status" aria-live="polite">{submissionMessage}</p>
	</form>

	<dialog bind:this={termsDialog} aria-labelledby="terms-title">
		<article>
			<header>
				<button
					aria-label="Close terms and conditions"
					rel="prev"
					autofocus
					onclick={() => termsDialog.close()}
				></button>
				<h2 id="terms-title">Workshop terms and conditions</h2>
			</header>
			<p>
				Registration reserves a place at the selected workshop session. Please contact the
				organizers if your plans change so someone else can attend.
			</p>
			<p>
				Information in this form will be used to coordinate your registration and requested
				accommodations. Optional updates can be changed at any time by contacting the organizers.
			</p>
			<button type="button" class="secondary" onclick={() => termsDialog.close()}>
				Close terms and conditions
			</button>
		</article>
	</dialog>
</main>
