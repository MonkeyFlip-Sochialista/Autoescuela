// ===== DOM Elements =====
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

// Calendar elements
const calendarGrid = document.getElementById('calendarGrid');
const calendarTitle = document.getElementById('calendarTitle');
const prevMonth = document.getElementById('prevMonth');
const nextMonth = document.getElementById('nextMonth');

// Testimonios elements
const testimoniosTrack = document.getElementById('testimoniosTrack');
const prevTestimonio = document.getElementById('prevTestimonio');
const nextTestimonio = document.getElementById('nextTestimonio');
const testimonioDots = document.getElementById('testimonioDots');

// Chatbot elements
const chatbot = document.getElementById('chatbot');
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotQuestions = document.querySelectorAll('.chatbot__question');

// Modal elements
const modal = document.getElementById('galeriaModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalInfo = document.getElementById('modalInfo');
const vehiculoCards = document.querySelectorAll('.vehiculo-card');

// Form
const contactForm = document.getElementById('contactForm');

// ===== Header Scroll Effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== Mobile Nav =====
navToggle.addEventListener('click', () => {
    navMenu.classList.add('active');
});

navClose.addEventListener('click', () => {
    navMenu.classList.remove('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== Calendar =====
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Festivos de Valencia 2026
const holidays = {
    '2026-01-01': 'Año Nuevo',
    '2026-01-06': 'Reyes Magos',
    '2026-03-19': 'San José',
    '2026-04-02': 'Jueves Santo',
    '2026-04-03': 'Viernes Santo',
    '2026-04-06': 'Lunes de Pascua',
    '2026-05-01': 'Día del Trabajo',
    '2026-06-24': 'San Juan',
    '2026-08-15': 'Asunción',
    '2026-10-09': 'Día de la Comunidad Valenciana',
    '2026-10-12': 'Fiesta Nacional',
    '2026-11-01': 'Todos los Santos',
    '2026-12-06': 'Día de la Constitución',
    '2026-12-08': 'Inmaculada Concepción',
    '2026-12-25': 'Navidad'
};

const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

function renderCalendar() {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    let startDay = firstDay.getDay() - 1;
    if (startDay < 0) startDay = 6;

    calendarTitle.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    calendarGrid.innerHTML = '';

    const today = new Date();

    // Empty cells
    for (let i = 0; i < startDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar__day calendar__day--empty';
        calendarGrid.appendChild(emptyDay);
    }

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar__day';
        dayElement.textContent = day;

        const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayOfWeek = new Date(currentYear, currentMonth, day).getDay();

        // Check if today
        if (day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
            dayElement.classList.add('calendar__day--today');
        }

        // Check if weekend
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            dayElement.classList.add('calendar__day--weekend');
        }

        // Check if holiday
        if (holidays[dateString]) {
            dayElement.classList.add('calendar__day--holiday');
            dayElement.setAttribute('data-holiday', holidays[dateString]);
        }

        calendarGrid.appendChild(dayElement);
    }
}

prevMonth.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

nextMonth.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

renderCalendar();

// ===== Testimonios Slider =====
let currentSlide = 0;
const testimonioCards = document.querySelectorAll('.testimonio-card');
const totalSlides = testimonioCards.length;

function getVisibleCards() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

function updateSlider() {
    const visibleCards = getVisibleCards();
    const maxSlide = Math.max(0, totalSlides - visibleCards);

    if (currentSlide > maxSlide) currentSlide = maxSlide;

    const cardWidth = testimonioCards[0].offsetWidth;
    const gap = 24; // var(--space-xl) = 1.5rem = 24px
    const offset = currentSlide * (cardWidth + gap);

    testimoniosTrack.style.transform = `translateX(-${offset}px)`;

    updateDots();
}

function updateDots() {
    const visibleCards = getVisibleCards();
    const numDots = Math.max(1, totalSlides - visibleCards + 1);

    testimonioDots.innerHTML = '';
    for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('div');
        dot.className = `testimonios__dot ${i === currentSlide ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            currentSlide = i;
            updateSlider();
        });
        testimonioDots.appendChild(dot);
    }
}

prevTestimonio.addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlider();
    }
});

nextTestimonio.addEventListener('click', () => {
    const visibleCards = getVisibleCards();
    const maxSlide = Math.max(0, totalSlides - visibleCards);
    if (currentSlide < maxSlide) {
        currentSlide++;
        updateSlider();
    }
});

window.addEventListener('resize', () => {
    updateSlider();
});

updateSlider();

// ===== Chatbot =====
const chatbotResponses = {

    duracion: `El tiempo para obtener el carnet depende de cada alumno:

⏱️ Teórico: Entre 1-2 meses de preparación
🚗 Práctico: Depende de tu disponibilidad y habilidades

En promedio, nuestros alumnos obtienen el carnet en **2-3 meses**. ¡Pero lo más importante es que aprendas bien, no las prisas!`,

    horarios: `¡Tenemos horarios muy flexibles!

🌅 Mañanas: 8:00 - 14:00
🌆 Tardes: 17:00 - 21:00
📆 De lunes a viernes

Las clases prácticas se pueden adaptar a tu disponibilidad. ¡Consúltanos!`,

    matricula: `Matricularte es muy fácil:

1️⃣ Ven a nuestra autoescuela en Riba-roja de Túria
2️⃣ Trae tu DNI y una foto de carnet
3️⃣ Rellenamos juntos la documentación
4️⃣ ¡Y empezamos!

También puedes llamarnos o escribirnos y te informamos sin compromiso. 📞`,

    documentos: `Para matricularte necesitas:

📄 DNI o NIE en vigor
📷 Foto de carnet actual


Si eres menor de edad, necesitarás también autorización de tus padres/tutores.`,

    examen: `El proceso de examen consta de dos partes:

📝 Examen Teórico (DGT)
- 30 preguntas tipo test
- Máximo 3 fallos
- Duración: 30 minutos

🚗 Examen Práctico
- Aproximadamente 25 minutos
- Circuito urbano
- Maniobras de aparcamiento

¡No te preocupes! Te preparamos a fondo para que vayas con total confianza. 💪`
};

chatbotToggle.addEventListener('click', () => {
    chatbot.classList.toggle('active');
});

chatbotClose.addEventListener('click', () => {
    chatbot.classList.remove('active');
});

chatbotQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const questionType = question.dataset.question;
        const questionText = question.textContent;


        // Scroll to bottom
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        // Simulate typing delay
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'chatbot__message chatbot__message--bot';
            botMessage.innerHTML = `<p>${chatbotResponses[questionType].replace(/\n/g, '<br>')}</p>`;
            chatbotMessages.appendChild(botMessage);

            // Scroll to bottom
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }, 800);
    });
});

// ===== Gallery Modal =====
const vehicleData = {
    'seat-leon-rojo': {
        title: 'Seat León FR',
        color: 'Rojo',
        description: 'Motor eficiente • Asistente de aparcamiento • Cámara trasera'
    },
    'mazda2': {
        title: 'Mazda 2',
        color: 'Compacto',
        description: 'Ideal para principiantes • Fácil manejo • Consumo reducido'
    },
    'seat-leon-azul': {
        title: 'Seat León',
        color: 'Azul',
        description: 'Amplio interior • Sensores de parking • Control de crucero'
    },
    'volkswagen-blanco': {
        title: 'Volkswagen',
        color: 'Blanco',
        description: 'Máxima seguridad • Tecnología alemana • Confort premium'
    }
};

vehiculoCards.forEach(card => {
    card.addEventListener('click', () => {
        const vehicleId = card.dataset.vehicle;
        const vehicle = vehicleData[vehicleId];
        const img = card.querySelector('img');

        modalImage.src = img.src;
        modalImage.alt = img.alt;
        modalInfo.querySelector('h3').textContent = `${vehicle.title} - ${vehicle.color}`;
        modalInfo.querySelector('p').textContent = vehicle.description;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

modalClose.addEventListener('click', closeModal);
modal.querySelector('.modal__overlay').addEventListener('click', closeModal);

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===== Contact Form =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Here you would send the data to a server
    console.log('Form data:', data);

    // Show success message
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✓ Mensaje enviado';
    btn.style.background = 'var(--success)';

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        contactForm.reset();
    }, 3000);
});

// ===== Scroll Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.querySelectorAll('.servicio-card, .vehiculo-card, .testimonio-card, .horario-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== Smooth scroll for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Test Demo =====
const testQuestions = [
    {
        question: "¿A qué distancia mínima debe estacionar de un paso de peatones?",
        options: [
            "A) 3 metros",
            "B) 5 metros",
            "C) 10 metros",
            "D) No hay distancia mínima"
        ],
        correct: 1, // B
        explanation: "Se debe estacionar a un mínimo de 5 metros de un paso de peatones para garantizar la visibilidad."
    },
    {
        question: "¿Cuál es el límite de velocidad en zona urbana donde no hay señalización?",
        options: [
            "A) 30 km/h",
            "B) 40 km/h",
            "C) 50 km/h",
            "D) 60 km/h"
        ],
        correct: 2, // C
        explanation: "El límite genérico de velocidad en vías urbanas es de 50 km/h, salvo señalización que indique otro límite."
    },
    {
        question: "¿Qué indica una línea continua en el centro de la calzada?",
        options: [
            "A) Puede adelantar si hay visibilidad",
            "B) Prohibido adelantar",
            "C) Solo prohibido a camiones",
            "D) Velocidad reducida"
        ],
        correct: 1, // B
        explanation: "Una línea continua indica la prohibición de adelantar o cambiar de carril."
    },
    {
        question: "¿Cuál es la tasa máxima de alcohol permitida para conductores noveles?",
        options: [
            "A) 0,5 g/l en sangre",
            "B) 0,3 g/l en sangre",
            "C) 0,25 g/l en sangre",
            "D) 0,0 g/l en sangre"
        ],
        correct: 1, // B
        explanation: "Los conductores noveles tienen una tasa máxima de 0,3 g/l en sangre (0,15 mg/l en aire espirado)."
    },
    {
        question: "En una rotonda, ¿quién tiene preferencia de paso?",
        options: [
            "A) El que entra en la rotonda",
            "B) El que circula dentro de la rotonda",
            "C) El que viene por la derecha",
            "D) El vehículo más grande"
        ],
        correct: 1, // B
        explanation: "Los vehículos que circulan dentro de la rotonda tienen prioridad sobre los que pretenden acceder a ella."
    }
];

// Test Demo Elements
const testQuestion = document.getElementById('testQuestion');
const testOptions = document.getElementById('testOptions');
const testFeedback = document.getElementById('testFeedback');
const testNext = document.getElementById('testNext');
const testRestart = document.getElementById('testRestart');
const testResult = document.getElementById('testResult');
const testProgressBar = document.getElementById('testProgressBar');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');

let currentTestQuestion = 0;
let score = 0;
let answered = false;

function initTest() {
    currentTestQuestion = 0;
    score = 0;
    answered = false;
    testResult.style.display = 'none';
    testQuestion.parentElement.style.display = 'block';
    testOptions.style.display = 'flex';
    testFeedback.style.display = 'block';
    testNext.style.display = 'inline-flex';
    testRestart.style.display = 'none';
    totalQuestionsSpan.textContent = testQuestions.length;
    loadQuestion();
}

function loadQuestion() {
    const q = testQuestions[currentTestQuestion];
    testQuestion.textContent = q.question;
    testOptions.innerHTML = '';
    testFeedback.textContent = '';
    testFeedback.className = 'test-demo__feedback';
    testNext.disabled = true;
    answered = false;

    // Update progress
    const progress = ((currentTestQuestion) / testQuestions.length) * 100;
    testProgressBar.style.width = `${progress}%`;
    currentQuestionSpan.textContent = currentTestQuestion + 1;

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'test-option';
        btn.textContent = option;
        btn.addEventListener('click', () => selectAnswer(index));
        testOptions.appendChild(btn);
    });
}

function selectAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const q = testQuestions[currentTestQuestion];
    const options = testOptions.querySelectorAll('.test-option');

    options.forEach((opt, idx) => {
        opt.disabled = true;
        if (idx === q.correct) {
            opt.classList.add('correct');
        }
        if (idx === selectedIndex && idx !== q.correct) {
            opt.classList.add('incorrect');
        }
    });

    if (selectedIndex === q.correct) {
        score++;
        testFeedback.textContent = '✅ ¡Correcto! ' + q.explanation;
        testFeedback.classList.add('correct');
    } else {
        testFeedback.textContent = '❌ Incorrecto. ' + q.explanation;
        testFeedback.classList.add('incorrect');
    }

    testNext.disabled = false;

    // Update progress bar to include this answer
    const progress = ((currentTestQuestion + 1) / testQuestions.length) * 100;
    testProgressBar.style.width = `${progress}%`;
}

function nextQuestion() {
    currentTestQuestion++;

    if (currentTestQuestion >= testQuestions.length) {
        showResults();
    } else {
        loadQuestion();
    }
}

function showResults() {
    testQuestion.parentElement.querySelector('.test-demo__progress').style.display = 'none';
    testQuestion.parentElement.querySelector('.test-demo__counter').style.display = 'none';
    testQuestion.style.display = 'none';
    testOptions.style.display = 'none';
    testFeedback.style.display = 'none';
    testNext.style.display = 'none';
    testResult.style.display = 'block';
    testRestart.style.display = 'inline-flex';

    const percentage = Math.round((score / testQuestions.length) * 100);
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultText = document.getElementById('resultText');
    const scoreNumber = document.getElementById('scoreNumber');

    scoreNumber.textContent = percentage + '%';
    resultText.textContent = `Has acertado ${score} de ${testQuestions.length} preguntas`;

    if (percentage >= 80) {
        resultIcon.textContent = '🎉';
        resultTitle.textContent = '¡Excelente!';
    } else if (percentage >= 60) {
        resultIcon.textContent = '👍';
        resultTitle.textContent = '¡Bien hecho!';
    } else {
        resultIcon.textContent = '📚';
        resultTitle.textContent = '¡Sigue practicando!';
    }
}

function restartTest() {
    testQuestion.parentElement.querySelector('.test-demo__progress').style.display = 'block';
    testQuestion.parentElement.querySelector('.test-demo__counter').style.display = 'block';
    testQuestion.style.display = 'block';
    initTest();
}

// Event listeners for test
if (testNext) {
    testNext.addEventListener('click', nextQuestion);
}
if (testRestart) {
    testRestart.addEventListener('click', restartTest);
}

// Initialize test when page loads
if (testQuestion) {
    initTest();
}
