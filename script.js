/* ==================== ระบบเปลี่ยนหน้า (Navigation) ==================== */
function goToPage(pageId) {
    // ซ่อนทุกหน้าโดยเอาคลาส active ออก
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    // แสดงหน้าที่ต้องการ
    document.getElementById(pageId).classList.add('active');
}

/* ==================== หน้า 1: ระบบรหัสผ่าน ==================== */
const correctPin = "0504"; // รหัสผ่านที่ถูกต้อง
let currentPin = ""; // เก็บค่าที่กำลังกด

function pressKey(num) {
    if (currentPin.length < 4) {
        currentPin += num;
        updateDots();
    }
    
    // ถ้ารหัสครบ 4 ตัว ให้ทำการเช็ค
    if (currentPin.length === 4) {
        setTimeout(checkPin, 200); // ดีเลย์นิดนึงให้เห็นจุดครบ 4 จุดก่อน
    }
}

function clearPin() {
    currentPin = "";
    updateDots();
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index < currentPin.length) {
            dot.classList.add('filled'); // เติมสีให้จุดที่กดแล้ว
        } else {
            dot.classList.remove('filled');
        }
    });
}

function checkPin() {
    if (currentPin === correctPin) {
        // ถ้ารหัสถูก ไปหน้า 2
        goToPage('page2');
    } else {
        // ถ้ารหัสผิด ทำให้สั่นและรีเซ็ต
        const dotsContainer = document.querySelector('.dots-container');
        dotsContainer.classList.add('shake');
        
        setTimeout(() => {
            dotsContainer.classList.remove('shake');
            clearPin(); // รีเซ็ตรหัสอัตโนมัติ
        }, 400); // ระยะเวลาที่สั่น
    }
}

/* ==================== หน้า 2: ระบบซองจดหมาย ==================== */
const envelope = document.getElementById('envelope');
const page2 = document.getElementById('page2');
const tapText = document.getElementById('tapText');
let isEnvelopeOpen = false;

envelope.addEventListener('click', () => {
    if (!isEnvelopeOpen) {
        // ครั้งแรกที่กด เปิดซองจดหมาย
        envelope.classList.add('open');
        tapText.innerText = "tap anywhere to continue"; // เปลี่ยนข้อความ
        isEnvelopeOpen = true;
        
        // หลังจากจดหมายเด้งขึ้นมา (รอ 1.5 วินาที) ให้เตรียมเปลี่ยนหน้า
        setTimeout(() => {
            // เมื่อเตะหน้าจอ (หรือคลิกที่ไหนก็ได้ในหน้า 2) จะไปหน้า 3
            page2.addEventListener('click', () => {
                goToPage('page3');
                startTimer(); // เริ่มนับเวลาเมื่อเปิดหน้า 3
            }, { once: true }); // { once: true } คือให้คลิกทำงานแค่ครั้งเดียว
        }, 1500);
    }
});

/* ==================== หน้า 3: ระบบจับเวลา ==================== */
// กำหนดวันที่เริ่มคบ (ปี-เดือน-วันTเวลา) -> 5 เมษายน 2569 (ค.ศ. 2026)
const startDate = new Date("2026-04-05T00:00:00").getTime();

function startTimer() {
    // ให้ทำงานซ้ำทุกๆ 1 วินาที (1000 มิลลิวินาที)
    setInterval(() => {
        const now = new Date().getTime();
        const distance = now - startDate;

        // คำนวณวัน ชั่วโมง นาที วินาที
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // นำค่าไปแสดงผล (ถ้าตัวเลขหลักเดียวให้เติม 0 ข้างหน้าด้วย padStart)
        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("mins").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("secs").innerText = seconds.toString().padStart(2, '0');
    }, 1000);
}