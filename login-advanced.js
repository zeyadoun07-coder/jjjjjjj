// ==================== Student Database ====================
const studentsDatabase = {

    '12365': {
        name: 'BNHKG',
        realName: ' رحمة محمود',
        id: '23569'
    

    }, '15896': {
        name: 'GHJKL',
        realName: ' مروة النشار',
        id: '15896'
    }, '45698': {
        name: 'MMNBJ',
        realName: ' مريم نبيل',
        id: '45698'
    }, '14789': {
        name: 'DFGTY',
        realName: 'سلمى اسلام ',
        id: '14789'
    }, '36987': {
        name: 'LKIOP',
        realName: ' رؤى ابراهيم',
        id: '36987'
    }, '55665': {
        name: 'LLKKI',
        realName: ' مريم هاشم',
        id: '55665'
    },
     '11223': {
        name: 'GGHHJ',
        realName: 'ملك زين ',
        id: '11223'
    }, 
    '65656': {
        name: 'JJHHJ',
        realName: ' ابراهيم غندور',
        id: '65656'
    }, 
    '55548': {
        name: 'HHYYU',
        realName: ' يوسف وليد',
        id: '55548'
    },
     '23569': {
        name: 'KLJIO',
        realName: ' حبيبة شريف',
        id: '25252'
    },
    
};
// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
});

function setupEventListeners() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

// ==================== Login Function ====================
function handleLogin(e) {
    e.preventDefault();

    const studentCode = document.getElementById('studentCode').value.toUpperCase();
    const studentName = document.getElementById('studentName').value.trim();

    // Clear previous errors
    document.getElementById('codeError').textContent = '';
    document.getElementById('nameError').textContent = '';
    document.getElementById('codeError').classList.remove('show');
    document.getElementById('nameError').classList.remove('show');

    // Validation
    let isValid = true;

    if (!studentCode) {
        document.getElementById('codeError').textContent = 'كود الطالب مطلوب';
        document.getElementById('codeError').classList.add('show');
        isValid = false;
    }

    if (!studentName) {
        document.getElementById('nameError').textContent = 'اسم الطالب مطلوب';
        document.getElementById('nameError').classList.add('show');
        isValid = false;
    }

    if (!isValid) return;

    // Check if student exists in database
    if (studentsDatabase[studentCode]) {
        const student = studentsDatabase[studentCode];
        
        // Verify name matches
        if (student.name.toLowerCase() === studentName.toLowerCase()) {
            // Login successful
           const studentData = {
    code: studentCode,
    name: student.realName || student.name,
    id: student.id,
    loginTime: new Date().toLocaleString('ar-SA')
};
            localStorage.setItem('currentStudent', JSON.stringify(studentData));
            showNotification('تم تسجيل الدخول بنجاح!', 'success');
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            showNotification('الكود واسم الطالب غير متطابقين', 'error');
        }
    } else {
        showNotification('كود الطالب غير صحيح', 'error');
    }
}

// ==================== Notification System ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 6px;
        background-color: ${getNotificationColor(type)};
        color: white;
        font-weight: 600;
        z-index: 9999;
        animation: slideInDown 0.3s ease;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInUp 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function getNotificationColor(type) {
    switch(type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        case 'info': return '#3b82f6';
        default: return '#6366f1';
    }
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-30px);
        }
    }
`;
document.head.appendChild(style);

console.log('نظام تسجيل الدخول المتقدم جاهز');