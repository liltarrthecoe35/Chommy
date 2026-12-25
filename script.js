// ===== ตั้งค่าชื่อแฟนที่ถูกต้องตรงนี้ (ใส่ได้หลายชื่อ เช่น ชื่อเล่น/ชื่อจริง) =====
const VALID_NAMES = ["Tarr", "Lil Tarr", "Piyawat Inthijak","ต้า","ตาต้า","Piyawat","Inthijak","tarr","lil tarr","ลิลต้า"]; // <-- แก้เป็นชื่อแฟนคุณได้เลย!

function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// หน้า 1: ตรวจชื่อแฟน
function checkName() {
  const input = document.getElementById('nameInput').value.trim();
  const feedback = document.getElementById('nameFeedback');

  if (VALID_NAMES.includes(input)) {
    feedback.textContent = "Great job! Why is my gf so tuff?";
    feedback.className = "feedback success";
    setTimeout(() => goToPage('page2'), 800);
  } else {
    feedback.textContent = "Really? Not even close! Try again!";
    feedback.className = "feedback error";
  }
}

// กด Enter เพื่อยืนยันชื่อได้
document.getElementById('nameInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkName();
});

// หน้า 2: ตรวจคำถาม Fun Fact 3 ข้อ
function checkFunFacts() {
  const feedback = document.getElementById('funFactFeedback');
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');

  if (!q1 || !q2 || !q3) {
    feedback.textContent = "Answer all questions before checking!";
    feedback.className = "feedback error";
    return;
  }

  let score = 0;
  if (q1.value === 'correct') score++;
  if (q2.value === 'correct') score++;
  if (q3.value === 'correct') score++;

  if (score === 3) {
    feedback.textContent = `Damn! You got ${score}/3! `;
    feedback.className = "feedback success";
    setTimeout(() => goToPage('page3'), 1000);
  } else {
    feedback.textContent = `Why u got ${score}/3 ? Hellnah! keep trying again na baby!`;
    feedback.className = "feedback error";
  }
}

// หน้า 3: ตรวจ Quiz ทายรูป
function checkPhotoQuiz() {
  const feedback = document.getElementById('photoQuizFeedback');
  const pq1 = document.querySelector('input[name="pq1"]:checked');
  const pq2 = document.querySelector('input[name="pq2"]:checked');

  if (!pq1 || !pq2) {
    feedback.textContent = "Please answer all questions before checking!";
    feedback.className = "feedback error";
    return;
  }

  if (pq1.value === 'correct' && pq2.value === 'correct') {
    feedback.textContent = "You remembered all of them! Ready to see your gift? ";
    feedback.className = "feedback success";
    setTimeout(() => {
      goToPage('page4');
      startTimer();
      initScrollReveal();
    }, 1000);
  } else {
    feedback.textContent = "There are some pictures you didn't get right. Try guessing again!";
    feedback.className = "feedback error";
  }
}

// หน้า 4: นาฬิกานับเวลาตั้งแต่วันที่ 25/12/2568 (2025) เวลา 18:03 น.
function startTimer() {
  const startDate = new Date("2025-12-25T18:03:00+07:00").getTime();

  function update() {
    const now = new Date().getTime();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// Scroll Reveal ให้แต่ละสไลด์ค่อยๆ เผยขึ้นมาตอนเลื่อน
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach(el => observer.observe(el));
}

// ฟังก์ชันเปิดกล่องของขวัญ YouTube
function openGift() {
  const box = document.getElementById('giftBox');
  const reveal = document.getElementById('giftReveal');
  box.classList.add('opened');
  setTimeout(() => {
    reveal.classList.add('show');
  }, 300);
}