const greetingEl = document.getElementById('greeting')
const clockEl = document.getElementById('clock')
const messageEl = document.getElementById('message')
const funBtn = document.getElementById('funBtn')

// Greeting changes based on time of day
function updateGreeting () {
  const hour = new Date().getHours()
  if (hour < 12) greetingEl.textContent = 'Good morning ☀️ Have a great day!'
  else if (hour < 17) greetingEl.textContent = 'Good afternoon 🌤️ Keep going!'
  else if (hour < 21) greetingEl.textContent = 'Good evening 🌆 Nice work today!'
  else greetingEl.textContent = 'Good night 🌙 Time to relax!'
}

// Live clock
function updateClock () {
  clockEl.textContent = '⏰ ' + new Date().toLocaleTimeString()
}

const messages = [
  'You built this with GitHub Actions! 🚀',
  'Your CI/CD pipeline is working! ✅',
  'Meghana, you are doing amazing! 💪',
  'From code to .exe automatically! 🎯',
  'Keep learning, keep building! 📚',
  'Electron + GitHub = Magic ✨'
]

const emojis = ['🎉', '⭐', '💜', '🚀', '✨', '🔥', '🎈', '😄']

// Button click: random message + flying emojis
funBtn.addEventListener('click', () => {
  messageEl.textContent = messages[Math.floor(Math.random() * messages.length)]

  for (let i = 0; i < 15; i++) {
    const emoji = document.createElement('span')
    emoji.className = 'floating'
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)]
    emoji.style.left = Math.random() * 100 + 'vw'
    emoji.style.bottom = '-40px'
    emoji.style.animationDuration = (2 + Math.random() * 2) + 's'
    document.body.appendChild(emoji)
    setTimeout(() => emoji.remove(), 4000)
  }
})

updateGreeting()
updateClock()
setInterval(updateClock, 1000)
setInterval(updateGreeting, 60000)
