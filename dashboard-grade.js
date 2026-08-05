// Exams for Grade 1 (الصف الأول الثانوي)
const examsGrade1 = [
    {
        id: 'g1-exam-1',
        name: 'اللغة العربية -  الاسماء الخمسة',
        subject: 'اللغة العربية',
        grade: 'grade1',
        duration: 60,
        totalQuestions: 20,
        passingScore: 60,
        questions: [
            {
                id: 1,
                text: 'ما هو تعريف الجملة الاسمية؟',
                options: ['جملة تبدأ بفعل', 'جملة تبدأ باسم', 'جملة تبدأ بحرف', 'جملة تبدأ بظرف'],
                correct: 1
            },
            {
                id: 2,
                text: 'كم عدد حروف الهجاء العربية؟',
                options: ['26', '28', '29', '30'],
                correct: 2
            },
            {
                id: 3,
                text: 'ما هي أنواع الأسماء؟',
                options: ['معرف ونكرة', 'مذكر ومؤنث', 'مفرد وجمع', 'كل ما سبق'],
                correct: 3
            },
            {
                id: 4,
                text: 'اختر الكلمة التي تحتوي على همزة قطع:',
                options: ['إنسان', 'أكل', 'استقبل', 'اسم'],
                correct: 0
            },
            {
                id: 5,
                text: 'ما نوع الفعل في الجملة "ذهب محمد إلى المدرسة"؟',
                options: ['فعل مضارع', 'فعل ماضي', 'فعل أمر', 'فعل مجهول'],
                correct: 1
            }
        ]
    },
    {
        id: 'g1-exam-2',
        name: 'الرياضيات - الفصل الأول',
        subject: 'الرياضيات',
        grade: 'grade1',
        duration: 90,
        totalQuestions: 15,
        passingScore: 60,
        questions: [
            {
                id: 1,
                text: 'ما هو حل المعادلة: 2x + 5 = 13؟',
                options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'],
                correct: 2
            },
            {
                id: 2,
                text: 'ما مساحة المربع الذي طول ضلعه 5 سم؟',
                options: ['20', '25', '30', '35'],
                correct: 1
            },
            {
                id: 3,
                text: 'ما هو الجذر التربيعي للعدد 16؟',
                options: ['2', '3', '4', '5'],
                correct: 2
            },
            {
                id: 4,
                text: 'كم عدد أضلاع المثلث؟',
                options: ['2', '3', '4', '5'],
                correct: 1
            },
            {
                id: 5,
                text: 'ما هو الوسط الحسابي للأعداد: 2، 4، 6، 8؟',
                options: ['4', '5', '6', '7'],
                correct: 1
            }
        ]
    },
    {
        id: 'g1-exam-3',
        name: 'العلوم - الفصل الأول',
        subject: 'العلوم',
        grade: 'grade1',
        duration: 75,
        totalQuestions: 18,
        passingScore: 60,
        questions: [
            {
                id: 1,
                text: 'كم عدد كواكب المجموعة الشمسية؟',
                options: ['7', '8', '9', '10'],
                correct: 1
            },
            {
                id: 2,
                text: 'ما هي أصغر وحدة في الكائن الحي؟',
                options: ['الأنسجة', 'الخلية', 'الأعضاء', 'الأجهزة'],
                correct: 1
            },
            {
                id: 3,
                text: 'كم عدد عظام جسم الإنسان البالغ؟',
                options: ['186', '206', '226', '246'],
                correct: 1
            },
            {
                id: 4,
                text: 'ما هو أكبر كوكب في المجموعة الشمسية؟',
                options: ['زحل', 'المشتري', 'نبتون', 'أورانوس'],
                correct: 1
            },
            {
                id: 5,
                text: 'ما هي عملية البناء الضوئي؟',
                options: ['تحويل الضوء إلى طاقة', 'تحويل الماء إلى أكسجين', 'تحويل الطاقة إلى غذاء', 'كل ما سبق'],
                correct: 2
            }
        ]
    }
];

// Exams for Grade 2 (الصف الثاني الثانوي)


// ==================== Get Exams by Grade ====================
function getExamsByGrade(grade) {
    if (grade === 'grade1') {
        return examsGrade1;
    } else if (grade === 'grade2') {
        return examsGrade2;
    }
    return [];
}

// ==================== Get Current Grade ====================
function getCurrentGrade() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        return user.grade || 'grade1';
    }
    return 'grade1';
}

// ==================== Initialize Exams ====================
function initializeExamsForGrade() {
    const grade = getCurrentGrade();
    const exams = getExamsByGrade(grade);
    
    // Save exams to localStorage
    localStorage.setItem('exams', JSON.stringify(exams));
    
    console.log(`Exams initialized for ${grade}:`, exams.length, 'exams');
    return exams;
}

console.log('Dashboard grade script loaded');
