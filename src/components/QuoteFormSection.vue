<script setup lang="ts">
import { ref, reactive, onBeforeUnmount } from 'vue'
import { submitQuoteToTelegram } from '../services/telegram'

interface QuoteForm {
  name: string
  phone: string
  carYear: string
  carMake: string
  carModel: string
  kilometrage: string
  carCondition: string
  message: string
}

interface ImagePreview {
  file: File
  url: string
}

interface FormErrors {
  name?: string
  phone?: string
  carYear?: string
  carMake?: string
  carModel?: string
  carCondition?: string
}

const form = reactive<QuoteForm>({
  name: '',
  phone: '',
  carYear: '',
  carMake: '',
  carModel: '',
  kilometrage: '',
  carCondition: '',
  message: '',
})

const errors = reactive<FormErrors>({})
const isSubmitting = ref(false)
const isSubmitted = ref(false)
const hasAttempted = ref(false)
const submitError = ref('')

const imagePreviews = ref<ImagePreview[]>([])
const fileInputRef = ref<HTMLInputElement | null>(null)

function onFilesSelected(event: Event) {
  const input = event.target as HTMLInputElement
  if (!input.files) return
  for (const file of Array.from(input.files)) {
    imagePreviews.value.push({ file, url: URL.createObjectURL(file) })
  }
  input.value = ''
}

function removeImage(index: number) {
  URL.revokeObjectURL(imagePreviews.value[index].url)
  imagePreviews.value.splice(index, 1)
}

function revokeAllPreviews() {
  imagePreviews.value.forEach(p => URL.revokeObjectURL(p.url))
  imagePreviews.value = []
}

onBeforeUnmount(revokeAllPreviews)

const conditionOptions = [
  'Excellent',
  'Good',
  'Fair',
  'Poor',
  "Doesn't Run",
]

function validatePhone(phone: string): boolean {
  return /^[\d\s\-()+ ]{7,15}$/.test(phone)
}

function validate(): boolean {
  const keys = Object.keys(errors) as (keyof FormErrors)[]
  keys.forEach(key => delete errors[key])

  let valid = true

  if (!form.name.trim()) { errors.name = 'Name is required'; valid = false }
  if (!form.phone.trim()) { errors.phone = 'Phone is required'; valid = false }
  else if (!validatePhone(form.phone)) { errors.phone = 'Invalid phone number'; valid = false }
  if (!form.carYear.trim()) { errors.carYear = 'Year is required'; valid = false }
  if (!form.carMake.trim()) { errors.carMake = 'Make is required'; valid = false }
  if (!form.carModel.trim()) { errors.carModel = 'Model is required'; valid = false }
  if (!form.carCondition) { errors.carCondition = 'Condition is required'; valid = false }

  return valid
}

async function handleSubmit() {
  hasAttempted.value = true
  if (!validate()) return

  isSubmitting.value = true
  submitError.value = ''

  try {
    const photos = imagePreviews.value.map(p => p.file)
    await submitQuoteToTelegram(form, photos)
    isSubmitted.value = true
    revokeAllPreviews()
  } catch (error) {
    console.error('Form submission failed:', error)
    submitError.value =
      'Something went wrong sending your request. Please try again or call us directly.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="quote" class="quote-section">
    <div class="container">
      <h2 class="section-title">Get A Free Offer</h2>

      <div v-if="isSubmitted" class="success-message">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <h3>Thank You!</h3>
        <p>We've received your quote request. Our team will contact you shortly with the best offer for your vehicle.</p>
      </div>

      <form v-else class="quote-form" @submit.prevent="handleSubmit" novalidate>
        <div class="form-group">
          <label for="name">Name *</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            placeholder="Your full name"
          />
          <span v-if="hasAttempted && errors.name" class="error" role="alert">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <label for="phone">Phone *</label>
          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            placeholder="(416) 000-0000"
          />
          <span v-if="hasAttempted && errors.phone" class="error" role="alert">{{ errors.phone }}</span>
        </div>

        <div class="form-group">
          <label for="carYear">Car Year *</label>
          <input
            id="carYear"
            v-model="form.carYear"
            type="text"
            placeholder="e.g. 2015"
          />
          <span v-if="hasAttempted && errors.carYear" class="error" role="alert">{{ errors.carYear }}</span>
        </div>

        <div class="form-group">
          <label for="carMake">Car Make *</label>
          <input
            id="carMake"
            v-model="form.carMake"
            type="text"
            placeholder="e.g. Toyota"
          />
          <span v-if="hasAttempted && errors.carMake" class="error" role="alert">{{ errors.carMake }}</span>
        </div>

        <div class="form-group">
          <label for="carModel">Car Model *</label>
          <input
            id="carModel"
            v-model="form.carModel"
            type="text"
            placeholder="e.g. Camry"
          />
          <span v-if="hasAttempted && errors.carModel" class="error" role="alert">{{ errors.carModel }}</span>
        </div>

        <div class="form-group">
          <label for="kilometrage">Kilometrage</label>
          <input
            id="kilometrage"
            v-model="form.kilometrage"
            type="number"
            min="0"
            placeholder="e.g. 150000"
          />
        </div>

        <div class="form-group full-width">
          <label for="carCondition">Car Condition *</label>
          <select id="carCondition" v-model="form.carCondition">
            <option value="" disabled>Select condition</option>
            <option v-for="opt in conditionOptions" :key="opt" :value="opt">
              {{ opt }}
            </option>
          </select>
          <span v-if="hasAttempted && errors.carCondition" class="error" role="alert">{{ errors.carCondition }}</span>
        </div>

        <div class="form-group full-width">
          <label for="message">Message</label>
          <textarea
            id="message"
            v-model="form.message"
            rows="4"
            placeholder="Any additional details about your vehicle..."
          />
        </div>

        <div class="form-group full-width">
          <label>Vehicle Photos <span class="optional">(optional)</span></label>
          <input
            ref="fileInputRef"
            type="file"
            multiple
            accept="image/*"
            class="file-input-hidden"
            @change="onFilesSelected"
          />
          <div class="upload-zone" @click="fileInputRef?.click()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span>Click to upload photos of your vehicle</span>
          </div>
          <div v-if="imagePreviews.length" class="preview-grid">
            <div
              v-for="(preview, index) in imagePreviews"
              :key="preview.url"
              class="preview-thumb"
            >
              <img :src="preview.url" :alt="'Vehicle photo ' + (index + 1)" />
              <button
                type="button"
                class="remove-btn"
                :aria-label="'Remove photo ' + (index + 1)"
                @click="removeImage(index)"
              >
                &times;
              </button>
            </div>
          </div>
        </div>

        <div v-if="submitError" class="form-group full-width">
          <p class="submit-error" role="alert">{{ submitError }}</p>
        </div>

        <div class="form-group full-width">
          <button type="submit" class="btn-primary submit-btn" :disabled="isSubmitting">
            {{ isSubmitting ? 'Submitting...' : 'Get My Free Offer' }}
          </button>
          <p class="form-note">Free quote. No obligation. Most quotes are answered the same day.</p>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.quote-section {
  padding: 80px 0;
  background: var(--color-bg-light);
}

.quote-form {
  max-width: 700px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.full-width {
  grid-column: 1 / -1;
}

label {
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 6px;
  color: var(--color-text);
}

input,
select,
textarea {
  width: 100%;
  padding: 12px 16px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: #fff;
  color: var(--color-text);
  transition: border-color 0.2s;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}

textarea {
  resize: vertical;
}

input[type="number"] {
  -moz-appearance: textfield;
  appearance: textfield;
}

input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.error {
  color: var(--color-error);
  font-size: 0.8rem;
  margin-top: 4px;
}

.submit-btn {
  width: 100%;
  padding: 16px;
  font-size: 1.1rem;
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.success-message {
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
  padding: 40px 20px;
}

.success-message svg {
  width: 60px;
  height: 60px;
  color: var(--color-success);
  margin-bottom: 20px;
}

.success-message h3 {
  font-family: var(--font-heading);
  font-size: 2rem;
  margin-bottom: 12px;
  color: var(--color-text);
}

.success-message p {
  font-size: 1.05rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

.optional {
  font-weight: 400;
  color: var(--color-text-light);
}

.file-input-hidden {
  display: none;
}

.upload-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 30px 20px;
  border: 2px dashed var(--color-border);
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}

.upload-zone:hover {
  border-color: var(--color-primary);
  background: rgba(255, 156, 0, 0.04);
}

.upload-zone svg {
  width: 32px;
  height: 32px;
  color: var(--color-primary);
}

.upload-zone span {
  font-size: 0.9rem;
  color: var(--color-text-light);
}

.preview-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
}

.preview-thumb {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--color-border);
}

.preview-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.remove-btn {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.remove-btn:hover {
  background: var(--color-error);
}

.submit-error {
  color: var(--color-error);
  text-align: center;
  font-size: 0.95rem;
  padding: 12px;
  background: #fdf0f0;
  border: 1px solid var(--color-error);
  border-radius: 4px;
}

.form-note {
  text-align: center;
  font-size: 0.85rem;
  color: var(--color-text-light);
  margin-top: 10px;
}

@media (max-width: 544px) {
  .quote-form {
    grid-template-columns: 1fr;
  }

  .quote-section {
    padding: 60px 0;
  }
}
</style>
