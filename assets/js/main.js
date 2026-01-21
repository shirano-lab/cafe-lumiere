// Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Swiper Initialization
if (document.querySelector('.mySwiper')) {
    const swiper = new Swiper(".mySwiper", {
        effect: "fade",
        loop: true,
        speed: 1500,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });
}

// Scroll Header Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (!header) return;

    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(251, 249, 247, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.backgroundColor = 'rgba(251, 249, 247, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
});

// Remove this because it only closes the menu but doesn't handle modal
// The modal logic will be handled below

// Reservation Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    // Inject Modal HTML
    const modalHTML = `
        <div class="modal-overlay" id="reservationModal">
            <div class="modal-container">
                <button class="modal-close" id="closeModal">&times;</button>
                <div class="modal-title">
                    <h2>Reservation</h2>
                    <p>ご予約</p>
                </div>
                <form class="reservation-form" id="reservationForm">
                    <div class="form-group">
                        <label for="resName">お名前 <span style="color:red">*</span></label>
                        <input type="text" id="resName" class="form-control" placeholder="例：山田 太郎" required>
                    </div>
                    <div class="form-group">
                        <label for="resTel">電話番号 <span style="color:red">*</span></label>
                        <input type="tel" id="resTel" class="form-control" placeholder="例：090-1234-5678" required>
                    </div>
                    <div class="form-group">
                        <label display="resDate">ご来店日時 <span style="color:red">*</span></label>
                         <div style="display:flex; gap:10px;">
                            <input type="date" id="resDate" class="form-control" required style="flex:2">
                            <input type="time" id="resTime" class="form-control" required style="flex:1">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="resCount">人数 <span style="color:red">*</span></label>
                        <select id="resCount" class="form-control" required>
                            <option value="">選択してください</option>
                            <option value="1">1名</option>
                            <option value="2">2名</option>
                            <option value="3">3名</option>
                            <option value="4">4名</option>
                            <option value="5">5名以上</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="resNote">備考</label>
                        <textarea id="resNote" class="form-control" rows="3" placeholder="アレルギーやご要望がございましたらご記入ください"></textarea>
                    </div>
                    <button type="submit" class="btn btn-submit">予約をリクエストする</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('reservationModal');
    const openBtns = document.querySelectorAll('.btn-reserve'); // Select all reserve buttons
    const closeBtn = document.getElementById('closeModal');
    const form = document.getElementById('reservationForm');

    // Open Modal
    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    // Close Modal
    const closeModalFunc = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModalFunc);

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Form Submit (Fake)
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple validation or processing simulation
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerText;
        
        submitBtn.innerText = '送信中...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert('ご予約リクエストを受け付けました。\n店舗からの折り返し連絡をお待ちください。');
            form.reset();
            closeModalFunc();
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
});
