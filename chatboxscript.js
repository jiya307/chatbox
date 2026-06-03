document.querySelector('.close-btn').onclick = function(){
  document.querySelector('.chatbox-container').style.display = 'none';
};

const chatMessages = document.getElementById('chat-messages');
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');

sendBtn.onclick = sendMessage;
userInput.addEventListener('keydown', function(e){
  if(e.key === 'Enter') sendMessage();
});

function sendMessage(){
  const msg = userInput.value.trim();
  if(msg === '') return;
  addMessage('user', msg);

  setTimeout(() => {
    addMessage('bot', getBotReply(msg));
  }, 650);

  userInput.value = '';
}

function addMessage(type, text){
  const li = document.createElement('li');
  li.className = `message ${type}`;
  li.textContent = text;
  chatMessages.appendChild(li);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(input){
  // Decorative replies, expand with logic/AI API as needed
  const lowercase = input.toLowerCase();
  if(lowercase.includes('hello')) return 'Hello! 👋 What can I do for you?';
  if(lowercase.includes('how are you')) return 'I\'m just code, but feeling creative!';
  if(lowercase.includes('bye')) return 'Goodbye, have a great day!';
  return 'Let me check that for you...';
}
