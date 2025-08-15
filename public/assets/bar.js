document.addEventListener('DOMContentLoaded', function () {
  const playPauseButton = document.getElementById('playpause');
  const playedBar = document.querySelector('.played');
  const timecodeBox = document.querySelector('.timecode .box');
  const pointer = document.querySelector('.progress-line i');
  const graduations = document.querySelector('.graduations');
  const hoverTime = document.querySelector('.hover-time');
  const progressLine = document.querySelector('.progress-line');

  let isPlaying = false;
  let progress = 0;
  const step = 100 / (24 * 7); // Each step represents 1 hour out of 24 hours in 7 days
  const interval = 1000; // 1 second
  let hoursPassed = 0;
  let intervalId;

  playPauseButton.addEventListener('click', function () {
    isPlaying = !isPlaying;
    playPauseButton.classList.toggle('checkbox--off');
    if (isPlaying) {
      startProgress();
    } else {
      clearInterval(intervalId);
    }
  });

  progressLine.addEventListener('click', function (e) {
    const rect = progressLine.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element
    const percentage = (x / rect.width) * 100;
    progress = percentage;
    hoursPassed = percentage / step; // Calculate hours passed based on the step
    updateProgress();
    if (isPlaying) {
      clearInterval(intervalId);
      startProgress();
    }
  });

  progressLine.addEventListener('mousemove', function (e) {
    const rect = progressLine.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element
    const percentage = (x / rect.width) * 100;
    const hoverHoursPassed = percentage / step; // Calculate hover hours passed based on the step
    const hoverTimeDate = new Date();
    hoverTimeDate.setMinutes(0, 0, 0); // Remove minutes and seconds
    hoverTimeDate.setHours(hoverTimeDate.getHours() + hoverHoursPassed); // Add hover hours
    const hoverTimeText = hoverTimeDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    hoverTime.style.left = `${x}px`;
    hoverTime.innerHTML = hoverTimeText;
    hoverTime.style.display = 'block';
  });

  progressLine.addEventListener('mouseleave', function () {
    hoverTime.style.display = 'none';
  });

  function startProgress() {
    intervalId = setInterval(() => {
      if (progress >= 100) {
        progress = 0;
        hoursPassed = 0;
        clearInterval(intervalId);
        return;
      }
      progress += step;
      hoursPassed++;
      updateProgress();
      if (hoursPassed % 3 === 0) {
        logTime();
      }
    }, interval);
  }

  function updateProgress() {
    playedBar.style.transition = 'width 0.6s linear';
    pointer.style.transition = 'left 0.6s linear';

    playedBar.style.width = progress + '%';
    pointer.style.left = progress + '%';

    const targetTime = new Date();
    targetTime.setMinutes(0, 0, 0); // Remove minutes and seconds
    targetTime.setHours(targetTime.getHours() + hoursPassed); // Add hours passed
    const day = targetTime.toLocaleString('en-US', { weekday: 'long' });
    const time = targetTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    timecodeBox.innerHTML = `${day} - ${time}`;
    timecodeBox.parentElement.style.left = `${progress}%`;
    timecodeBox.parentElement.style.display = 'block';
    document.title = `${day} - ${time}`;
  }

  function logTime() {
    const targetTime = new Date();
    targetTime.setMinutes(0, 0, 0); // Remove minutes and seconds
    targetTime.setHours(targetTime.getHours() + hoursPassed); // Add hours passed
    const day = targetTime.toLocaleString('en-US', { weekday: 'long' });
    const time = targetTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    console.log(`${day} - ${time}`);
  }

  function generateGraduations() {
    const today = new Date();
    today.setMinutes(0, 0, 0); // Remove minutes and seconds
    for (let i = 0; i <= 7; i++) {
      const date = new Date(today.getTime() + i * 24 * 60 * 60 * 1000);
      const day = date.toLocaleString('en-US', { weekday: 'long' });
      const dateNum = date.getDate();
      const graduation = document.createElement('div');
      graduation.className = 'graduation';
      graduation.innerHTML = `${day} ${dateNum}`;
      graduation.style.left = `${(i * 100) / 7}%`; // Position graduation evenly
      graduations.appendChild(graduation);
    }
  }

  generateGraduations();
  const today = new Date();
  const startHour = today.getHours();
  hoursPassed = startHour;
  progress = (startHour / (24 * 7)) * 100; // Start based on the current hour
  updateProgress();
});
