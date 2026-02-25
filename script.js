const video = document.getElementById('webcam');
const statusText = document.getElementById('status');
const startBtn = document.getElementById('start-btn');
let model;

// १. AI मॉडेल लोड करा
async function loadModel() {
    statusText.innerText = "AI मॉडेल लोड होत आहे, कृपया थांबा...";
    model = await cocoSsd.load();
    statusText.innerText = "AI तयार आहे! खालील बटण दाबा.";
}

// २. कॅमेरा सुरू करा
async function setupCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, // मागचा कॅमेरा वापरण्यासाठी
        audio: false,
    });
    video.srcObject = stream;
}

// ३. वस्तू ओळखून आवाज देणे (Text-to-Speech)
function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US'; // सध्या इंग्लिशमध्ये, मराठीसाठी 'mr-IN' करा
    window.speechSynthesis.speak(utterance);
}

// ४. रिअल-टाइम डिटेक्शन
async function detectObjects() {
    const predictions = await model.detect(video);
    
    if (predictions.length > 0) {
        const item = predictions[0].class; // सर्वात जवळची वस्तू
        statusText.innerText = "समोर " + item + " दिसत आहे.";
        speak("I see a " + item); // आवाज येईल
    }
    
    // दर ३ सेकंदांनी पुन्हा चेक करा (बॅटरी वाचवण्यासाठी)
    setTimeout(detectObjects, 3000);
}

// बटण दाबल्यावर सुरू करा
startBtn.addEventListener('click', () => {
    setupCamera();
    detectObjects();
    startBtn.style.display = "none";
});

loadModel();