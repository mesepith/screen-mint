document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.getElementById('startBtn');
  const stopBtn = document.getElementById('stopBtn');
  const updateBanner = document.getElementById('updateBanner');

  // Check the current recording state AND update state
  chrome.runtime.sendMessage({ action: 'getState' }, (response) => {
    if (response) {
      // Handle the button states
      if (response.isRecording) {
        startBtn.disabled = true;
        stopBtn.disabled = false;
      } else {
        startBtn.disabled = false;
        stopBtn.disabled = true;
      }

      // Show the update banner if a new version is detected
      if (response.isUpdateAvailable) {
        updateBanner.style.display = 'block';
        if (response.availableVersion) {
          updateBanner.textContent = `Version ${response.availableVersion} is ready! Click here to update.`;
        }
      }
    }
  });

  startBtn.addEventListener('click', () => {
    startBtn.disabled = true;
    stopBtn.disabled = false;
    chrome.runtime.sendMessage({ action: 'startRecording' });
  });

  stopBtn.addEventListener('click', () => {
    startBtn.disabled = false;
    stopBtn.disabled = true;
    chrome.runtime.sendMessage({ action: 'stopRecording' });
  });

  // Listen for messages from background to update UI
  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'recordingFailed' || message.action === 'recordingStopped') {
      startBtn.disabled = false;
      stopBtn.disabled = true;
    }
  });
});