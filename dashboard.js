const examsDatabase = [
    {
        id: 1,
        name: 'امتحان اللغة العربية -  الأسماء الخمسة',
        subject: 'اللغة العربية متاح الان',
        
        description: 'امتحان شامل في قواعد اللغة العربية  ',
        duration: 30,
        passingScore: 50,
        questions: [
{
    question: '«ما شاركت في المسابقة إلا أخواي». الجملة السابقة صحيحة ما عدا:',
    answers: [
        'كلمة (أخواي) إعرابها فرعي.',
        'كلمة (أخواي) مرفوعة بالواو.',
        'كلمة (أخواي) ليست من الأسماء الخمسة.',
        'كلمة (أخواي) مرفوعة بالألف.'
    ],
    correct: 1
},

{
    question: '«إن فاك ناطق بالحق». عند وضع (حرى) مكان (إن) تصبح الجملة:',
    answers: [
        'حرى فوك ينطق بالحق.',
        'حرى فاك أن ينطق بالحق.',
        'حرى فوك أن ينطق بالحق.',
        'حرى فيك أن ينطق بالحق.'
    ],
    correct: 2
},

{
    question: 'كلمتا (ذو - أخو) في قول الشاعر إعرابهما:',
    answers: [
        'أصلي - أصلي.',
        'فرعي - فرعي.',
        'مقدر - أصلي.',
        'فرعي - أصلي.'
    ],
    correct: 1
},

{
    question: '«صار فوك ينطق بالحق». عند جعل ما تحته خط معربًا بعلامة فرعية تصبح الجملة:',
    answers: [
        'صار فموك ينطق بالحق.',
        'صار فاك ينطق بالحق.',
        'صار فوك ينطق بالحق.',
        'صار فيك ينطق بالحق.'
    ],
    correct: 2
},
{
    question: 'ان أخانا لعلي خلق عظيم».اخانا ما تحته خط اسم إن منصوب:',
    answers: [
        'بالفتحة الظاهرة.',
        'بالفتحة المقدرة.',
        'بالألف.',
        'بالياء.'
    ],
    correct: 2
},

{
    question: '«رأيت في فيك الصدق». علامة جر ما تحته خط:',
    answers: [
        'الكسرة الظاهرة.',
        'الكسرة المقدرة.',
        'الياء.',
        'الألف.'
    ],
    correct: 2
},

{
    question: '«رأيت أخًا في الطريق». ما تحته خط إعرابه:',
    answers: [
        'مفعول به منصوب بالفتحة.',
        'مفعول به منصوب بالياء.',
        'مفعول به منصوب بالألف.',
        'مفعول به منصوب بالكسرة.'
    ],
    correct: 0
},

{
    question: '« ذا أصبح صديقي ذا مركز مرموق». ما تحته خط:',
    answers: [
        'اسم إشارة مبني.',
        'اسم معرب بعلامة أصلية.',
        'خبر أصبح منصوب بالفتحة المقدرة.',
        'خبر أصبح منصوب بالألف.'
    ],
    correct: 3
},
{
    question: '«لأبي فضل علي» - «لصديقي أبي بكر فضل كبير». ما تحته خط في الجملتين:',
    answers: [
        'معرب بعلامة أصلية في الجملتين.',
        'معرب بعلامة فرعية - معرب بعلامة أصلية.',
        'معرب بعلامة فرعية في الجملتين.',
        'معرب بعلامة أصلية - معرب بعلامة فرعية.'
    ],
    correct: 3
},

{
    question: '«كان أبوك ذا عقل رشيد». عند وضع (إن) مكان (كان) تصبح الجملة:',
    answers: [
        'إن أبوك ذا عقل رشيد.',
        'إن أباك ذي عقل رشيد.',
        'إن أباك ذو عقل رشيد.',
        'إن أبيك ذا عقل رشيد.'
    ],
    correct: 2
},
        ]
    },
    {
        id: 2,
        name: 'امتحان عربي - الفصل الأول غير متاح',
        subject: 'عربي',
        description: 'امتحان عربي',
        duration: 45,
        passingScore: 50,
        questions: [
  //         {
  //             question: '2 + 2 = ؟',
  //             answers: ['3', '4', '5', '6'],
  //             correct: 1
  //         },
  //         {
  //             question: '10 - 5 = ؟',
  //             answers: ['4', '5', '6', '7'],
  //             correct: 1
  //         },
  //         {
  //             question: '3 × 4 = ؟',
  //             answers: ['10', '11', '12', '13'],
  //             correct: 2
  //         },
  //         {
  //             question: '20 ÷ 4 = ؟',
  //             answers: ['4', '5', '6', '7'],
  //             correct: 1
  //         },
  //         {
  //             question: 'ما هو الجذر التربيعي للعدد 16؟',
  //             answers: ['2', '3', '4', '5'],
  //             correct: 2
  //         }
        ]
    },
    {
        id: 3,
        name: 'امتحان عربي - الفصل الأول',
        subject: 'عربي غير متاح',
        description: 'امتحان في العربي  ',
        duration: 40,
        passingScore: 50,
        questions: [
//          {
//              question: 'كم عدد كواكب النظام الشمسي؟',
//              answers: ['7', '8', '9', '10'],
//              correct: 1
//          },
//          {
//              question: 'ما هو أكبر كوكب في النظام الشمسي؟',
//              answers: ['زحل', 'المشتري', 'أورانوس', 'نبتون'],
//              correct: 1
//          },
//          {
//              question: 'كم عدد أيام السنة الميلادية؟',
//               answers: ['360', '364', '365', '366'],
//               correct: 2
//           },
//           {
//               question: 'ما هو أقرب كوكب للشمس؟',
//               answers: ['الزهرة', 'عطارد', 'الأرض', 'المريخ'],
//               correct: 1
//           },
//           {
//               question: 'كم عدد أقمار الأرض؟',
//               answers: ['0', '1', '2', '3'],
//               correct: 1
//           }
      ]
 },
  {
      id: 4,
    name: '  غير متاحامتحان عربي  ',
     subject: '',
    description: 'امتحان في العربي ',
       duration: 35,
       passingScore: 50,
      questions: [
///     {
///         question: 'متى كانت الثورة الفرنسية؟',
///         answers: ['1789', '1799', '1809', '1819'],
///         correct: 0
//     },
//     {
//         question: 'من هو أول رئيس للولايات المتحدة؟',
//         answers: ['توماس جيفرسون', 'جورج واشنطن', 'أبراهام لنكولن', 'بنجامين فرانكلين'],
//         correct: 1
//     },
//     {
//         question: 'متى بدأت الحرب العالمية الثانية؟',
//         answers: ['1935', '1939', '1943', '1945'],
//         correct: 1
//     },
//     {
//         question: 'من هو مؤسس الدولة الإسلامية؟',
//         answers: ['علي بن أبي طالب', 'محمد صلى الله عليه وسلم', 'عمر بن الخطاب', 'عثمان بن عفان'],
//         correct: 1
//     },
//     {
//         question: 'متى فتح المسلمون الأندلس؟',
//         answers: ['610', '711', '812', '913'],
//         correct: 1
//     }
        ]
    },
    {
        id: 5,
        name: 'امتحان  ',
        subject: '',
        description: '    ',
        duration: 35,
        passingScore: 50,
        questions: [
//            {
//                question: 'كم عدد قارات العالم؟',
//                answers: ['5', '6', '7', '8'],
//                correct: 2
//            },
//            {
//                question: 'ما هي أكبر دولة في العالم من حيث المساحة؟',
//                answers: ['الصين', 'كندا', 'روسيا', 'الولايات المتحدة'],
//                correct: 2
//            },
//            {
//                question: 'ما هي عاصمة فرنسا؟',
//                answers: ['مارسيليا', 'باريس', 'ليون', 'تولوز'],
 //               correct: 1
  //          },
   //         {
        //       question: 'ما هو أطول نهر في العالم؟',
//               answers: ['نهر الأمازون', 'نهر النيل', 'نهر اليانغتسي', 'نهر الفولغا'],
//               correct: 1
//           },
//           {
 //               question: 'ما هي أعلى قمة جبل في العالم؟',
 ////               answers: ['جبل إيفرست', 'جبل كليمنجارو', 'جبل مونت بلانك', 'جبل أكونكاغوا'],
    //            correct: 0
      //      }
        ]
    }
];

// ==================== Global Variables ====================
let currentStudent = null;
let selectedExam = null;

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    initializeExamsForGrade();
    updateStudentInfo();
    displayExams();
});

// ==================== Login Check ====================
function checkLoginStatus() {
    const student = localStorage.getItem('currentStudent');
    const user = localStorage.getItem('currentUser');
    
    if (student) {
        currentStudent = JSON.parse(student);
    } else if (user) {
        const userData = JSON.parse(user);
        currentStudent = userData;
    } else {
        window.location.href = 'login-advanced.html';
        return;
    }
    
    // Check if grade is selected - if not, set default
    if (!currentStudent.grade) {
        currentStudent.grade = 'grade1';
        localStorage.setItem('currentUser', JSON.stringify(currentStudent));
    }
}

// ==================== Initialize Exams For Grade ====================
function initializeExamsForGrade() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        const userData = JSON.parse(user);
        const grade = userData.grade || 'grade1';
        
        // Get exams for the selected grade
        if (typeof getExamsByGrade === 'function') {
            const gradeExams = getExamsByGrade(grade);
            if (gradeExams && gradeExams.length > 0) {
                examsDatabase = gradeExams;
                console.log(`Loaded ${examsDatabase.length} exams for ${grade}`);
            } else {
                console.log(`No exams found for ${grade}, using default exams`);
            }
        } else {
            console.log('getExamsByGrade function not found');
        }
    }
}

function updateStudentInfo() {
    if (currentStudent) {
        document.getElementById('studentName').textContent = currentStudent.name;
    }
}

function handleLogout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        localStorage.removeItem('currentStudent');
        window.location.href = 'login-advanced.html';
    }
}

// ==================== Display Exams ====================
function displayExams() {
    const grid = document.getElementById('examsGrid');
    grid.innerHTML = '';

    examsDatabase.forEach(exam => {
        const card = document.createElement('div');
        card.className = 'exam-card';
        card.innerHTML = `
            <div class="exam-card-header">
                <h3>${exam.name}</h3>
            </div>
            <div class="exam-card-body">
                <div class="exam-card-info">
                    <div class="info-item">
                        <span class="info-label">المادة:</span>
                        <span class="info-value">${exam.subject}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">عدد الأسئلة:</span>
                        <span class="info-value">${exam.questions.length}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">المدة:</span>
                        <span class="info-value">${exam.duration} دقيقة</span>
                    </div>
                </div>
                <p class="exam-description-short">${exam.description}</p>
            </div>
            <div class="exam-card-footer">
                <button class="btn btn-primary btn-large" onclick="openExamModal(${exam.id})">ابدأ الامتحان</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ==================== Modal Functions ====================
function openExamModal(examId) {
    selectedExam = examsDatabase.find(e => e.id === examId || e.id === String(examId));
    
    if (selectedExam) {
        document.getElementById('modalExamName').textContent = selectedExam.name;
        document.getElementById('modalSubject').textContent = selectedExam.subject;
        document.getElementById('modalQuestionsCount').textContent = selectedExam.questions.length;
        document.getElementById('modalDuration').textContent = selectedExam.duration + ' دقيقة';
        document.getElementById('modalPassingScore').textContent = selectedExam.passingScore + '%';
        document.getElementById('modalDescription').textContent = selectedExam.description || 'امتحان شامل';
        
        document.getElementById('examModal').style.display = 'flex';
    }
}

function closeModal() {
    document.getElementById('examModal').style.display = 'none';
    selectedExam = null;
}

function startExamFromModal() {
    if (selectedExam) {
        // Check if exam already taken
        const completedExams = JSON.parse(localStorage.getItem('completedExams') || '[]');
        if (completedExams.includes(selectedExam.id)) {
            alert('❌ عذراً! لقد أكملت هذا الامتحان بالفعل ولا يمكنك إعادته');
            closeModal();
            return;
        }
        
        // Save exam data to localStorage
        localStorage.setItem('currentExam', JSON.stringify(selectedExam));
        
        // Redirect to exam page
        window.location.href = 'exam-page.html';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('examModal');
    if (event.target === modal) {
        closeModal();
    }
}

console.log('لوحة التحكم جاهزة');