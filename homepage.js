const heroBtn =
 document.getElementById('heroBtn');
const heroText = 
document.getElementById('heroText');

heroBtn.addEventListener('click',() => {
  const messages = [
    "Keep going, you got this! 🚀",
    
  ];

  const random = 
  messages[Math.floor(Math.random
    (messages.length))];
  heroText.textContent = random;
});
