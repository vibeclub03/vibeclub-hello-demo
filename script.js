document.addEventListener('DOMContentLoaded', () => {
  const greetingEl = document.getElementById('greeting')
  const buttonEl = document.getElementById('changeGreetingBtn')
  if (!greetingEl || !buttonEl) return

  buttonEl.addEventListener('click', () => {
    const current = greetingEl.textContent || ''
    greetingEl.textContent = current === 'Hello, World!' ? 'Hello, Vibe!' : 'Hello, World!'
  })
})