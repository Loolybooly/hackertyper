let charsPerKeypress = parseInt(localStorage.getItem('charsPerKeypress')) || 5;

const fullCode = `// I'm in. Accessing the main system firewall...
function bypassFirewall(protocol) {
  const securityLayer = protocol.getSecurityLayer('L7');
  if (securityLayer.status === 'active') {
    securityLayer.disable();
    console.log('Firewall layer L7 disabled. They won't see us coming.');
  }
}

// Hacking into the mainframe!
const mainFrame = connect('10.0.0.1:8080');
if (mainFrame.isConnected()) {
  bypassFirewall(mainFrame.protocol);
}

// Encrypting my tracks... they'll never know I was here.
function coverTracks(system) {
  const logs = system.getLogs();
  logs.forEach(log => {
    log.scramble();
  });
  console.log('System logs scrambled. Ghost protocol initiated.');
}

// Accessing the neural network... time to plant the virus.
let neuralNetwork = new NeuralNetwork('v.1.2.5');
neuralNetwork.upload('trojan.exe');

// They're trying to trace me! Time to reroute my connection.
function reroute(ip) {
  let newIp = ip.split('.').reverse().join('.');
  console.log(\`Rerouting through a new proxy: \${newIp}\`);
  return newIp;
}

// The core is exposed. I'm taking control.
const core = mainFrame.getCore();
core.takeControl('admin');

// Uploading the payload. This is it.
function uploadPayload(data) {
  const buffer = new Buffer(data);
  core.write(buffer);
  console.log('Payload delivered. It is done.');
}

// I'm in. Accessing the main system firewall...
function bypassFirewall(protocol) {
  const securityLayer = protocol.getSecurityLayer('L7');
  if (securityLayer.status === 'active') {
    securityLayer.disable();
    console.log('Firewall layer L7 disabled. They won't see us coming.');
  }
}

// Hacking into the mainframe!
const mainFrame = connect('10.0.0.1:8080');
if (mainFrame.isConnected()) {
  bypassFirewall(mainFrame.protocol);
}

// Encrypting my tracks... they'll never know I was here.
function coverTracks(system) {
  const logs = system.getLogs();
  logs.forEach(log => {
    log.scramble();
  });
  console.log('System logs scrambled. Ghost protocol initiated.');
}

// Accessing the neural network... time to plant the virus.
let neuralNetwork = new NeuralNetwork('v.1.2.5');
neuralNetwork.upload('trojan.exe');

// They're trying to trace me! Time to reroute my connection.
function reroute(ip) {
  let newIp = ip.split('.').reverse().join('.');
  console.log(\`Rerouting through a new proxy: \${newIp}\`);
  return newIp;
}

// The core is exposed. I'm taking control.
const core = mainFrame.getCore();
core.takeControl('admin');

// Uploading the payload. This is it.
function uploadPayload(data) {
  const buffer = new Buffer(data);
  core.write(buffer);
  console.log('Payload delivered. It is done.');
}`.trim();

const trimmedCode = fullCode.slice(0, -1);

let currentIndex = 0;
let screen = document.getElementById('screen');
let cursor = document.querySelector('.cursor');
let accessGranted = document.getElementById('access-granted');

function typeCode() {
    if (currentIndex >= trimmedCode.length) {
        currentIndex = 0;
    }

    let chunk = trimmedCode.substr(currentIndex, charsPerKeypress);
    let textNode = document.createTextNode(chunk);
    screen.insertBefore(textNode, cursor);
    currentIndex += charsPerKeypress;

    screen.scrollTop = screen.scrollHeight;
}

function showAccessGranted() {
    accessGranted.style.display = 'block';
    setTimeout(() => {
        accessGranted.style.display = 'none';
    }, 500);
}

function executeCode() {
    currentIndex = 0;
    let cursorElement = cursor;
    screen.innerHTML = '';
    screen.appendChild(cursorElement);
    showAccessGranted();
}

document.addEventListener('DOMContentLoaded', function() {
    const speedSlider = document.getElementById('charsPerSecond');
    const speedValue = document.getElementById('speedValue');
    const executeButton = document.getElementById('executeCode');

    speedSlider.value = charsPerKeypress;
    speedValue.textContent = charsPerKeypress;

    speedSlider.addEventListener('input', function() {
        charsPerKeypress = parseInt(this.value);
        speedValue.textContent = charsPerKeypress;
        localStorage.setItem('charsPerKeypress', charsPerKeypress);
    });

    executeButton.addEventListener('click', executeCode);
});

document.addEventListener('keydown', (e) => {
    e.preventDefault();
    if (e.key === 'F11') return;
    typeCode();
});
