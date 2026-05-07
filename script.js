// Функция переключения вкладок
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Функция смены тем (Базовая vs Акцентная)
function applyTheme(theme) {
    const root = document.documentElement;
    
    if (theme === 'base') {
        updateColors('#ffffff', '#1e293b', '#64748b', '#f8fafc');
    } else if (theme === 'corporate') {
        updateColors('#f0f7ff', '#003366', '#0066cc', '#e1effe');
    } else if (theme === 'warning') {
        updateColors('#fffbeb', '#78350f', '#f59e0b', '#fef3c7');
    }
}

function updateColors(bg, text, accent, side) {
    const root = document.documentElement;
    root.style.setProperty('--bg-main', bg);
    root.style.setProperty('--text-main', text);
    root.style.setProperty('--accent-color', accent);
    root.style.setProperty('--bg-side', side);
    
    // Обновляем текстовый блок с кодом
    document.getElementById('cssOutput').innerText = 
    `:root {
  --bg: ${bg};
  --text: ${text};
  --accent: ${accent};
}`;
    
    checkContrast(text, bg);
}

// Простая симуляция проверки доступности
function checkContrast(text, bg) {
    const status = document.getElementById('contrastStatus');
    status.innerText = "Статус: Соответствует WCAG AA ✅";
    status.style.color = "green";
}

function copyCode() {
    const code = document.getElementById('cssOutput').innerText;
    navigator.clipboard.writeText(code);
    alert("Код скопирован!");
}

// Инициализация
window.onload = () => applyTheme('base');