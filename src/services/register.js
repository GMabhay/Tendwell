// There is no backend yet, so this waits like a real network request would and then reports success.
// To connect a real API, replace the body with a request, for example:
//   const response = await fetch('/api/register', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(values),
//   })
//   if (!response.ok) throw new Error('Registration failed')
// The form already shows an error message when this function throws.
export async function submitRegistration(values) {
  await new Promise((resolve) => {
    setTimeout(resolve, 900)
  })
  return { ok: true, email: values.email }
}
