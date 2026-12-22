const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Only digits and the usual phone formatting characters. The digit count is checked separately.
const PHONE_CHARACTERS = /^\+?[\d\s().-]+$/

const isBlank = (value) => !value || value.trim() === ''

// A US-style number: 10 digits, or 11 when it starts with the country code 1.
// Spaces, dashes, dots and brackets do not count as digits.
const hasValidDigitCount = (value) => {
  const digits = value.replace(/\D/g, '')
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'))
}

export const REGISTER_CONTENT = {
  eyebrow: 'Join Tendwell',
  title: 'Register with Tendwell',
  intro:
    'Tell us a little about you and how you would like to help. We will write back within two working days.',
  requiredNote: 'Fields marked * are required.',
  submit: 'Register',
  submitting: 'Registering…',
  serverError: 'Something went wrong and we could not save your registration. Please try again.',
  interests: [
    // Keep these short. The browser's option list is as wide as the longest label, and on a phone
    // a long label makes the list wider than the screen.
    { value: 'volunteer', label: 'Join a planting day' },
    { value: 'water-testing', label: 'Train as a water tester' },
    { value: 'partner', label: 'Partner with us' },
    { value: 'fundraise', label: 'Run a fundraiser' },
    { value: 'updates', label: 'Keep up with the news' },
  ],
  contactMethods: [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone' },
  ],
  defaultValues: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interest: '',
    contactMethod: 'email',
    message: '',
    updates: false,
    consent: false,
  },
  success: {
    title: (firstName) => `Thank you, ${firstName}`,
    text: 'You are registered. Watch your inbox: we will be in touch within two working days.',
    close: 'Close',
  },
}

// Validation rules for React Hook Form. Each message says what to do, not just what went wrong.
export const REGISTER_RULES = {
  firstName: {
    validate: (value) => !isBlank(value) || 'Enter your first name',
    minLength: { value: 2, message: 'Your first name needs at least 2 characters' },
    maxLength: { value: 50, message: 'Your first name can be up to 50 characters' },
    required: 'Enter your first name',
  },
  lastName: {
    required: 'Enter your last name',
    validate: (value) => !isBlank(value) || 'Enter your last name',
    maxLength: { value: 50, message: 'Your last name can be up to 50 characters' },
  },
  email: {
    required: 'Enter your email address',
    pattern: { value: EMAIL_PATTERN, message: 'Enter an email address like name@example.org' },
  },
  phone: {
    pattern: {
      value: PHONE_CHARACTERS,
      message: 'Use only digits, spaces, dashes, dots and brackets in the phone number',
    },
    validate: (value, formValues) => {
      // A phone number is only needed when the person asks us to call them.
      if (isBlank(value)) {
        return formValues.contactMethod !== 'phone' || 'Enter a phone number, because you asked us to call you'
      }
      return hasValidDigitCount(value) || 'Enter a 10-digit phone number, for example (555) 010-0142'
    },
  },
  interest: {
    required: 'Choose how you would like to help',
  },
  contactMethod: {
    required: 'Choose how we should contact you',
    // Re-check the phone field whenever this choice changes.
    deps: ['phone'],
  },
  message: {
    maxLength: { value: 300, message: 'Your message can be up to 300 characters' },
  },
  consent: {
    required: 'Agree to the privacy policy and terms before you register',
  },
}
