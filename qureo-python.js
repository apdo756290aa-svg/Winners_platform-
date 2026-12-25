/* محتوى بايثون من منصة QUREO (الفصول 1-25).
   بيتضاف لصفحة البرمجة كدروس 17 لحد 25، وبيفتح لكل درس اختبار قصير في نفس نظام المنصة.
   كل الأسئلة متوسطة أو صعبة، ومفيش اختيار مستوى صعوبة. */
(function(){
  var DATA = [
 {
  "n": 17,
  "title": "الدرس 17: أول أمر في بايثون: الطباعة والحسابات والنصوص",
  "cb": "بايثون QUREO - الفصل 1 و2: الطباعة والحسابات",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 17: أول أمر في بايثون: الطباعة والحسابات والنصوص</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">البرمجة هي إنك تكتب تعليمات مرتبة، والحاسوب ينفذها بالترتيب من أول سطر لآخر سطر. أول أمر هتتعلمه هو دالة الطباعة print()، وهي اللي بتطلع اللي جواها على الشاشة. لو كتبت نص، لازم تحطه بين علامتي تنصيص \"...\"، ولو كتبت رقم، تكتبه من غير علامات تنصيص عشان الحاسوب يعرفه كرقم ويقدر يحسب بيه.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(\"Hello, World!\")</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Hello, World!</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(10 + 5)\nprint(10 - 5)\nprint(10 * 5)\nprint(10 / 2)\nprint(10 % 3)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>15 ثم 5 ثم 50 ثم 5.0 ثم 1</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(\"Hi \" + \"Ali\")</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Hi Ali</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(\"5 + 5\")\nprint(5 + 5)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>5 + 5 ثم 10</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>دالة الطباعة print():</strong> الأمر اللي بيظهر القيمة أو النص على الشاشة.</li>\n<li><strong>النص (String):</strong> قيمة مكتوبة بين علامتي تنصيص، وبتتعامل كحروف وكلمات.</li>\n<li><strong>العدد الصحيح (int):</strong> رقم من غير فاصلة عشرية، زي 10.</li>\n<li><strong>العدد العشري (float):</strong> رقم بفاصلة عشرية، زي 5.0.</li>\n<li><strong>عامل حسابي:</strong> + للجمع، - للطرح، * للضرب، / للقسمة، % لباقي القسمة.</li>\n<li><strong>دمج النصوص:</strong> استخدام + بين نصين عشان يبقوا نص واحد.</li>\n<li><strong>الأولوية:</strong> الضرب والقسمة بيتنفذوا قبل الجمع والطرح.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(17)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• print(\"5 + 5\") بتطبع النص 5 + 5 زي ما هو، لأن اللي بين علامات التنصيص نص مش عملية حسابية.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• print(5 + 5) بتطبع 10، لأن 5 هنا رقم مش نص.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• القسمة / بترجع رقم عشري دايمًا، عشان كده print(10 / 2) بتطلع 5.0 مش 5.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• % بترجع باقي القسمة مش ناتجها: print(10 % 3) = 1، لأن 10 = 3 × 3 + 1.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو جمعت نص مع رقم من غير تحويل، بيحصل خطأ. الحل إنك تحول الرقم لنص بـ str(الرقم)، أو تفصل بينهم بفاصلة جوه print.</p>\n</div></details>",
  "bank": [
   {
    "q": "إيه اللي هيطلع من print(10 % 3)؟",
    "options": [
     "1",
     "3",
     "3.33",
     "0"
    ],
    "answer": 0,
    "explanation": "باقي القسمة: 10 ÷ 3 = 3 والباقي 1، فالناتج 1."
   },
   {
    "q": "إيه اللي هيطلع من print(10 / 2)؟",
    "options": [
     "5.0",
     "5",
     "2",
     "0"
    ],
    "answer": 0,
    "explanation": "القسمة / في بايثون بترجع float دايمًا، فالناتج 5.0 مش 5."
   },
   {
    "q": "إيه الفرق بين print(\"5 + 5\") و print(5 + 5)؟",
    "options": [
     "الأولى تطبع النص 5 + 5، والتانية تطبع 10",
     "الاتنين بيطبعوا 10",
     "الأولى فيها خطأ والتانية تطبع 5 + 5",
     "الاتنين بيطبعوا 5 + 5"
    ],
    "answer": 0,
    "explanation": "اللي بين علامات التنصيص نص بيتطبع زي ما هو، أما 5 + 5 من غير تنصيص فدي عملية حسابية ناتجها 10."
   },
   {
    "q": "إيه ناتج print(\"Hi \" + \"Ali\")؟",
    "options": [
     "Hi Ali",
     "HiAli",
     "Hi + Ali",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "علامة + بين نصين بتدمجهم، والمسافة اللي جوه النص الأول بتفضل موجودة."
   },
   {
    "q": "أنهي قيمة من دول نص (String)؟",
    "options": [
     "\"10\"",
     "10",
     "10.5",
     "-3"
    ],
    "answer": 0,
    "explanation": "أي قيمة بين علامتي تنصيص تعتبر نص، حتى لو شكلها رقم."
   },
   {
    "q": "إيه اللي هيطلع من print(2 + 3 * 4)؟",
    "options": [
     "14",
     "20",
     "24",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "الضرب بيتنفذ قبل الجمع: 3 × 4 = 12، وبعدها 2 + 12 = 14."
   }
  ]
 },
 {
  "n": 18,
  "title": "الدرس 18: المتغيرات وتخزين القيم",
  "cb": "بايثون QUREO - الفصل 3: المتغيرات",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 18: المتغيرات وتخزين القيم</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">المتغير هو مساحة في الذاكرة بنديها اسم، ونخزن فيها قيمة (رقم أو نص)، ونرجع لها بعدين أو نغيرها. بنستخدم علامة = عشان نخزن القيمة في المتغير، ومعناها هنا «خزّن»، مش «يساوي» زي الرياضيات. ولو خزنت قيمة جديدة في نفس المتغير، القيمة القديمة بتتبدل.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">name = \"Omar\"\nscore = 10\nscore = score + 5\nprint(name)\nprint(score)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Omar ثم 15</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(\"Score: \" + str(score))</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Score: 15</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(\"Age:\", 18)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Age: 18</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>متغير:</strong> اسم لمساحة في الذاكرة بنخزن فيها قيمة ونرجع لها بالاسم.</li>\n<li><strong>الإسناد (=):</strong> تخزين قيمة في متغير، مش مقارنة رياضية.</li>\n<li><strong>تحديث القيمة:</strong> إنك تحسب قيمة جديدة من القيمة القديمة وتخزنها في نفس المتغير، زي score = score + 5.</li>\n<li><strong>str():</strong> دالة بتحول الرقم لنص عشان تقدر تدمجه مع نص تاني.</li>\n<li><strong>الفاصلة في print:</strong> لو حطيت فاصلة بين قيمتين، print بتطبعهم ورا بعض بمسافة بينهم.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(18)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• score = score + 5 معناها: هات القيمة القديمة في score، زوّد عليها 5، وخزّن الناتج في score من جديد.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• ترتيب السطور مهم: لو طبعت المتغير قبل ما تخزن فيه قيمة، هيحصل خطأ لأن الاسم لسه مش موجود.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• أسماء المتغيرات بتبدأ بحرف أو شرطة سفلية، ومينفعش تبدأ برقم، ومينفعش يكون فيها مسافة.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• print(\"Age:\", 18) بتطبع Age: 18، والفاصلة بتضيف مسافة لوحدها بين القيمتين.</p>\n</div></details>",
  "bank": [
   {
    "q": "لو كتبت score = 10 وبعدها score = score + 5، إيه اللي هيطلع من print(score)؟",
    "options": [
     "15",
     "10",
     "5",
     "105"
    ],
    "answer": 0,
    "explanation": "السطر التاني بياخد القيمة القديمة 10 ويزود عليها 5 ويخزن 15 في نفس المتغير."
   },
   {
    "q": "إيه معنى علامة = في بايثون؟",
    "options": [
     "تخزين قيمة في متغير",
     "مساواة رياضية بين طرفين",
     "مقارنة بين قيمتين",
     "طباعة القيمة على الشاشة"
    ],
    "answer": 0,
    "explanation": "= هي الإسناد: بتخزن القيمة اللي على اليمين في المتغير اللي على الشمال. المقارنة بتتكتب ==."
   },
   {
    "q": "لو كتبت x = 5 وبعدها x = 7، إيه اللي هيطلع من print(x)؟",
    "options": [
     "7",
     "5",
     "12",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "كل إسناد جديد بيبدل القيمة القديمة، فالقيمة الأخيرة هي 7."
   },
   {
    "q": "ليه print(\"Score: \" + score) بتعمل خطأ لو score رقم؟",
    "options": [
     "لأنك بتجمع نص مع رقم، ولازم تحول الرقم لنص بـ str(score)",
     "لأن print مبتقبلش أكتر من قيمة واحدة",
     "لأن score مش متغير صحيح",
     "لأن النص لازم يكون في الآخر"
    ],
    "answer": 0,
    "explanation": "علامة + بين نص ورقم مش مسموحة، فبنحول الرقم لنص بـ str(score) قبل الدمج."
   },
   {
    "q": "لو كتبت a = 3 ثم b = a ثم a = 10، إيه اللي هيطلع من print(b)؟",
    "options": [
     "3",
     "10",
     "13",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "b خد القيمة اللي كانت في a وقت الإسناد، وهي 3. تغيير a بعد كده مش بيأثر على b."
   },
   {
    "q": "إيه اللي هيطلع من print(\"Age:\", 18)؟",
    "options": [
     "Age: 18",
     "Age:18",
     "Age18",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "الفاصلة جوه print بتفصل بين القيم وتضيف مسافة بينهم، فالناتج Age: 18."
   }
  ]
 },
 {
  "n": 19,
  "title": "الدرس 19: الشروط: if و if-else و elif",
  "cb": "بايثون QUREO - الفصل 5 و6 و7: الشروط",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 19: الشروط: if و if-else و elif</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">جملة if بتخلي البرنامج ياخد قرار: الكود اللي جواها بيتنفذ بس لو الشرط صح. بعد الشرط بنكتب نقطتين (:)، والأسطر التابعة للشرط لازم تكون مزاحة لليمين (Indentation)، وإلا بايثون مش هيفهم إنها جوه الشرط. لو عايز بديل لما الشرط يطلع غلط بنستخدم else، ولو عندك أكتر من شرط بنستخدم elif.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">score = 80\nif score &gt;= 50:\n    print(\"Passed\")</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Passed</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">score = 40\nif score &gt;= 50:\n    print(\"Passed\")\nelse:\n    print(\"Try again\")</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Try again</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">score = 85\nif score &gt;= 90:\n    print(\"Excellent\")\nelif score &gt;= 75:\n    print(\"Very Good\")\nelse:\n    print(\"Good\")</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Very Good</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>if:</strong> جملة شرطية: بتنفذ الكود اللي جواها لو الشرط اتحقق.</li>\n<li><strong>else:</strong> البديل: بيتنفذ لو شرط if طلع غلط.</li>\n<li><strong>elif:</strong> اختصار else if، بيفحص شرط إضافي بعد ما اللي قبله يطلع غلط.</li>\n<li><strong>عوامل المقارنة:</strong> == يساوي، != لا يساوي، > أكبر، < أصغر، >= أكبر أو يساوي، <= أصغر أو يساوي.</li>\n<li><strong>النقطتان (:):</strong> بتتحطوا في آخر سطر الشرط، وبدونهم بيحصل خطأ في الصيغة.</li>\n<li><strong>المسافة البادئة (Indentation):</strong> إزاحة الأسطر التابعة للشرط، وهي اللي بتحدد إيه اللي جوه الشرط.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(19)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• المقارنة بتتكتب == (علامتين)، أما = فدي تخزين قيمة، والخلط بينهم أشهر خطأ للمبتدئين.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• في سلسلة if و elif و else، بايثون بيفحص الشروط بالترتيب من فوق لتحت، وأول شرط يتحقق بينفذ أوامره ويتجاهل الباقي.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• else مش بياخد شرط، وبيتكتب لوحده في آخر السلسلة، وبيتنفذ بس لو كل اللي قبله طلع غلط.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• كل الأسطر اللي بنفس المسافة البادئة بتعتبر مع بعض جوه نفس البلوك.</p>\n</div></details>",
  "bank": [
   {
    "q": "بالمثال: score = 85 وبعده سلسلة if score >= 90 و elif score >= 75 و else، إيه اللي هيتطبع؟",
    "options": [
     "Very Good",
     "Excellent",
     "Good",
     "مفيش حاجة"
    ],
    "answer": 0,
    "explanation": "الشرط الأول غلط (85 أصغر من 90)، والشرط التاني صح (85 أكبر من 75)، فبيطبع Very Good ويتجاهل else."
   },
   {
    "q": "إيه الفرق بين = و ==؟",
    "options": [
     "= لتخزين قيمة، و == للمقارنة بين قيمتين",
     "الاتنين للمقارنة",
     "= للمقارنة، و == للتخزين",
     "مفيش فرق، الاتنين شغلهم واحد"
    ],
    "answer": 0,
    "explanation": "= إسناد بيخزن قيمة في متغير، و == مقارنة بترجع True أو False."
   },
   {
    "q": "إيه اللي بيحصل لو نسيت النقطتين (:) في آخر سطر الشرط؟",
    "options": [
     "خطأ في الصيغة (SyntaxError) والبرنامج مش هيشتغل",
     "البرنامج هيشتغل عادي",
     "الشرط هيتحول لمقارنة",
     "هيطبع رسالة تحذير ويكمل"
    ],
    "answer": 0,
    "explanation": "النقطتين جزء أساسي من صيغة جملة الشرط، وبدونهم بايثون بيرفض الكود."
   },
   {
    "q": "score = 40، وبعده if score >= 50 بيطبع Passed و else بيطبع Try again. إيه اللي هيطلع؟",
    "options": [
     "Try again",
     "Passed",
     "Passed ثم Try again",
     "مفيش حاجة"
    ],
    "answer": 0,
    "explanation": "الشرط غلط لأن 40 أصغر من 50، فبيتنفذ else."
   },
   {
    "q": "لو score = 90، إيه اللي هيتطبع من نفس سلسلة الشروط (90 ثم 75 ثم else)؟",
    "options": [
     "Excellent",
     "Very Good",
     "Good",
     "Excellent ثم Very Good"
    ],
    "answer": 0,
    "explanation": "الشرط الأول اتحقق (90 أكبر أو يساوي 90)، فأول شرط ينفذ أوامره وباقي السلسلة بتتجاهل."
   },
   {
    "q": "إيه الغلط في الكود ده: if score = 50: print(\"ok\")؟",
    "options": [
     "استخدام = بدل == في المقارنة",
     "النقطتين الزيادة",
     "اسم المتغير score",
     "استخدام print جوه الشرط"
    ],
    "answer": 0,
    "explanation": "جوه الشرط لازم مقارنة بـ ==، أما = فبتخزن قيمة وبتعمل خطأ في الصيغة هنا."
   }
  ]
 },
 {
  "n": 20,
  "title": "الدرس 20: العوامل المنطقية and و or و not",
  "cb": "بايثون QUREO - الفصل 9: العوامل المنطقية",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 20: العوامل المنطقية and و or و not</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">العوامل المنطقية بتخليك تدمج أكتر من شرط في جملة واحدة. and بتحتاج الطرفين صح مع بعض، or بتكفي إن طرف واحد على الأقل صح، و not بتعكس نتيجة الشرط: الصح يبقى غلط والغلط يبقى صح.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">age = 16\nhas_ticket = True\nif age &gt;= 12 and has_ticket:\n    print(\"Welcome\")</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Welcome</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">age = 10\nhas_ticket = True\nif age &gt;= 12 and has_ticket:\n    print(\"Welcome\")\nelse:\n    print(\"No entry\")</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>No entry</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(10 &gt; 5 and 3 &gt; 7)\nprint(10 &gt; 5 or 3 &gt; 7)\nprint(not True)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>False ثم True ثم False</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>and:</strong> بيتحقق الشرط لو الطرفين صح مع بعض. لو طرف واحد غلط، النتيجة كلها غلط.</li>\n<li><strong>or:</strong> بيتحقق الشرط لو طرف واحد على الأقل صح. النتيجة غلط بس لو الطرفين غلط.</li>\n<li><strong>not:</strong> بيعكس النتيجة: True تبقى False، و False تبقى True.</li>\n<li><strong>الشرط المركب:</strong> أكتر من مقارنة متوصلة بعامل منطقي في نفس جملة if.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(20)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• في and لو أول طرف غلط، النتيجة غلط مهما كان الطرف التاني، لأن الشرط محتاج الاتنين.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• في or لو أول طرف صح، النتيجة صح مهما كان الطرف التاني.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• not بتتحط قبل الشرط مباشرة، زي not has_ticket، ومعناها «معندوش تذكرة».</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• العوامل المنطقية بتشتغل على قيم True و False اللي بترجعها المقارنات.</p>\n</div></details>",
  "bank": [
   {
    "q": "إمتى شرط فيه and يتحقق؟",
    "options": [
     "لما الطرفين يكونوا صح مع بعض",
     "لما طرف واحد على الأقل صح",
     "لما الطرفين غلط",
     "لما الطرف الأول صح بس"
    ],
    "answer": 0,
    "explanation": "and محتاج الطرفين صح مع بعض، ولو طرف واحد غلط النتيجة كلها غلط."
   },
   {
    "q": "age = 10 و has_ticket = True، والشرط age >= 12 and has_ticket. إيه اللي هيحصل؟",
    "options": [
     "هيتنفذ else لأن الشرط غلط",
     "هيطبع Welcome لأن عنده تذكرة",
     "هيحصل خطأ لأن age رقم صغير",
     "هيشتغل الشرطين مع بعض"
    ],
    "answer": 0,
    "explanation": "الطرف الأول غلط (10 أصغر من 12)، و and محتاج الطرفين صح، فالشرط كله غلط."
   },
   {
    "q": "إيه اللي هيطلع من print(10 > 5 or 3 > 7)؟",
    "options": [
     "True",
     "False",
     "10",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "الطرف الأول صح (10 أكبر من 5)، و or بيكفيه طرف واحد صح، فالنتيجة True."
   },
   {
    "q": "إيه اللي هيطلع من print(not True)؟",
    "options": [
     "False",
     "True",
     "None",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "not بتعكس القيمة، فـ not True بتساوي False."
   },
   {
    "q": "إيه اللي هيطلع من print(10 > 5 and 3 > 7)؟",
    "options": [
     "False",
     "True",
     "3",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "الطرف الأول صح لكن التاني غلط، و and محتاج الاتنين صح، فالنتيجة False."
   },
   {
    "q": "عايز تتأكد إن الطالب عنده 12 سنة أو أكتر وعنده تذكرة. أنهي شرط صح؟",
    "options": [
     "age >= 12 and has_ticket",
     "age >= 12 or has_ticket",
     "age >= 12 not has_ticket",
     "age and 12 and has_ticket"
    ],
    "answer": 0,
    "explanation": "المطلوب الشرطين مع بعض، فبنستخدم and: السن مناسب وعنده تذكرة."
   }
  ]
 },
 {
  "n": 21,
  "title": "الدرس 21: التكرار: for و range",
  "cb": "بايثون QUREO - الفصل 10 و11: التكرار",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 21: التكرار: for و range</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">حلقة for بتخليك تكرر مجموعة أوامر عدد محدد من المرات بدل ما تكتبها بإيدك. مع دالة range بتحدد عدد المرات: range(5) بتدي الأرقام من 0 لـ 4، أي خمس مرات. ولو كتبت range(1, 6) بيبدأ من 1 ويقف قبل 6، يعني 1 و2 و3 و4 و5.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">for i in range(5):\n    print(\"Hello\", i)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Hello 0 ثم Hello 1 ثم Hello 2 ثم Hello 3 ثم Hello 4</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">for i in range(1, 6):\n    print(i)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>1 ثم 2 ثم 3 ثم 4 ثم 5</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>6</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>for:</strong> حلقة تكرار بتمر على مجموعة قيم وتنفذ الكود لكل قيمة.</li>\n<li><strong>range(n):</strong> بتدي الأرقام من 0 لحد n-1، يعني n مرة.</li>\n<li><strong>range(start, stop):</strong> بتبدأ من start وتقف قبل stop، فالرقم الأخير مش داخل.</li>\n<li><strong>متغير العداد:</strong> المتغير اللي بياخد قيمة جديدة في كل دورة، زي i.</li>\n<li><strong>المسافة البادئة:</strong> الأوامر اللي جوه الحلقة لازم تكون مزاحة، وبتتكرر كلها في كل دورة.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(21)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• range(5) مش بتشمل 5، بتبدأ من 0، وعدد المرات هو 5 بالظبط.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• range(1, 6) بتشمل 1 وتستبعد 6، فبتطبع 1 لحد 5.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو حطيت if جوه for، الشرط بيتفحص في كل دورة على حدة، وده بيساعدك تعد أو تفلتر قيم.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• الكود اللي بعد الحلقة (من غير مسافة بادئة) بيتنفذ مرة واحدة بعد ما الحلقة تخلص.</p>\n</div></details>",
  "bank": [
   {
    "q": "range(5) بتدي أنهي أرقام؟",
    "options": [
     "0 و1 و2 و3 و4",
     "1 و2 و3 و4 و5",
     "0 و1 و2 و3 و4 و5",
     "5 بس"
    ],
    "answer": 0,
    "explanation": "range(5) بتبدأ من 0 وتقف قبل 5، فبتدي 5 قيم من 0 لـ 4."
   },
   {
    "q": "كم مرة هتتنفذ الحلقة for i in range(3):؟",
    "options": [
     "3 مرات",
     "4 مرات",
     "2 مرتين",
     "مرة واحدة"
    ],
    "answer": 0,
    "explanation": "range(3) بتدي 0 و1 و2، يعني 3 دورات."
   },
   {
    "q": "إيه اللي هيطبعه for i in range(1, 6): print(i)؟",
    "options": [
     "1 و2 و3 و4 و5",
     "1 و2 و3 و4 و5 و6",
     "0 و1 و2 و3 و4 و5",
     "2 و3 و4 و5"
    ],
    "answer": 0,
    "explanation": "range(1, 6) بتبدأ من 1 وتقف قبل 6، فالرقم 6 مش داخل."
   },
   {
    "q": "total = 0 ثم for i in range(1, 4): total = total + i. إيه قيمة total بعد الحلقة؟",
    "options": [
     "6",
     "10",
     "3",
     "4"
    ],
    "answer": 0,
    "explanation": "الحلقة بتجمع 1 + 2 + 3 = 6."
   },
   {
    "q": "عايز تعد الأرقام الزوجية من 1 لـ 5. أنهي طريقة صح؟",
    "options": [
     "حلقة for على range(1, 6) وجواها if i % 2 == 0 تعد",
     "حلقة for على range(5) وجواها print بس",
     "شرط if واحد من غير حلقة",
     "حلقة while من غير شرط"
    ],
    "answer": 0,
    "explanation": "العد محتاج مرور على كل قيمة (for) وفحص الشرط لكل قيمة (if) وزيادة العداد لما الشرط يتحقق."
   },
   {
    "q": "range(5) فيها الرقم 5؟",
    "options": [
     "لأ، آخر رقم فيها 4",
     "أيوه، 5 آخر رقم",
     "أيوه، 5 أول رقم",
     "لأ، آخر رقم فيها 3"
    ],
    "answer": 0,
    "explanation": "range بتقف قبل الرقم اللي بتاخده، فـ range(5) آخر قيمة فيها 4."
   }
  ]
 },
 {
  "n": 22,
  "title": "الدرس 22: الدوال: تعريفها واستدعاؤها",
  "cb": "بايثون QUREO - الفصل 12 و13: الدوال",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 22: الدوال: تعريفها واستدعاؤها</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">الدالة هي كتلة كود بنكتبها مرة واحدة ونديها اسم باستخدام def، وبعدها نستدعيها باسمها وقت ما نحتاجها. الدالة مش بتشتغل غير لما تستدعيها. وبتقدر تستقبل بيانات اسمها معاملات، وبتقدر ترجع نتيجة بـ return عشان تستخدمها بعدين في البرنامج.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">def greet():\n    print(\"Welcome to Python\")\n\ngreet()</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Welcome to Python</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">def add_numbers(a, b):\n    return a + b\n\nresult = add_numbers(4, 6)\nprint(result)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>10</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>الدالة (Function):</strong> كتلة كود ليها اسم، بتتنفذ لما تستدعيها.</li>\n<li><strong>def:</strong> الكلمة المفتاحية اللي بنعرّف بيها دالة جديدة.</li>\n<li><strong>الاستدعاء:</strong> إنك تكتب اسم الدالة مع أقواس عشان تشغلها.</li>\n<li><strong>المعاملات (Parameters):</strong> القيم اللي الدالة بتستقبلها جوه الأقواس عشان تشتغل عليها.</li>\n<li><strong>return:</strong> بترجع قيمة من الدالة لمكان الاستدعاء عشان تستخدمها أو تخزنها.</li>\n<li><strong>print جوه الدالة:</strong> بتعرض النتيجة على الشاشة بس، لكن مش بترجعها للبرنامج.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(22)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• تعريف الدالة بـ def مش بينفذها. لو عرّفت greet من غير ما تستدعيها، مش هيطبع حاجة.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• return بترجع القيمة للبرنامج، فتقدر تخزنها في متغير أو تحسب عليها. print بس بتعرض.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو دالة مش بترجع حاجة بـ return، فقيمتها None.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• الدالة اللي بتستقبل معاملين لازم تتنادى بقيمتين، وإلا هيحصل خطأ.</p>\n</div></details>",
  "bank": [
   {
    "q": "إمتى الكود اللي جوه الدالة بيتنفذ؟",
    "options": [
     "لما تستدعي الدالة باسمها",
     "بمجرد تعريفها بـ def",
     "لما تحطها جوه متغير",
     "لما تكتبها في آخر الملف"
    ],
    "answer": 0,
    "explanation": "التعريف بـ def بيسجل الدالة بس، والتنفيذ بيحصل وقت الاستدعاء."
   },
   {
    "q": "إيه ناتج add_numbers(4, 6) في دالة بترجع a + b؟",
    "options": [
     "10",
     "46",
     "4 و6",
     "None"
    ],
    "answer": 0,
    "explanation": "الدالة بتجمع المعاملين: 4 + 6 = 10، وبترجع الناتج."
   },
   {
    "q": "إيه الفرق بين print و return جوه الدالة؟",
    "options": [
     "print بتعرض القيمة على الشاشة، و return بترجعها للبرنامج تستخدمها بعدين",
     "مفيش فرق، الاتنين شغلهم واحد",
     "return بتعرض على الشاشة، و print بترجع القيمة",
     "print بتوقف الدالة"
    ],
    "answer": 0,
    "explanation": "print للعرض بس، أما return فبترجع القيمة لمكان الاستدعاء فتقدر تخزنها أو تحسب عليها."
   },
   {
    "q": "لو عرّفت def greet(): print(\"Hi\") وكتبت بعده سطر فاضي بس، إيه اللي هيظهر؟",
    "options": [
     "مفيش حاجة، لأن الدالة ما اتستدعتش",
     "Hi",
     "خطأ في الصيغة",
     "None"
    ],
    "answer": 0,
    "explanation": "تعريف الدالة مش بينفذها، والتنفيذ بيحصل بس عند الاستدعاء greet()."
   },
   {
    "q": "إيه اسم a و b في def add_numbers(a, b):؟",
    "options": [
     "معاملات (Parameters)",
     "متغيرات عامة",
     "نتائج الدالة",
     "أسماء الدالة"
    ],
    "answer": 0,
    "explanation": "القيم اللي الدالة بتستقبلها جوه الأقواس اسمها معاملات، وبتستخدمها جوه جسم الدالة."
   },
   {
    "q": "إيه الغلط في السطر ده: def add_numbers(a, b)؟",
    "options": [
     "ناقصة النقطتين (:) في آخر السطر",
     "مينفعش دالة تاخد معاملين",
     "لازم return في نفس السطر",
     "لازم print قبل def"
    ],
    "answer": 0,
    "explanation": "سطر تعريف الدالة لازم ينتهي بنقطتين (:)، وبدونهم بيحصل خطأ في الصيغة."
   }
  ]
 },
 {
  "n": 23,
  "title": "الدرس 23: القوائم (المصفوفات) والفهرسة",
  "cb": "بايثون QUREO - الفصل 15 و16: القوائم",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 23: القوائم (المصفوفات) والفهرسة</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">القائمة (List) بتخزن عدة قيم في متغير واحد، وبتتكتب بين قوسين مربعين [ ] والقيم مفصولة بفواصل. كل عنصر ليه رقم اسمه الفهرس (Index)، والفهرس بيبدأ من صفر، يعني أول عنصر فهرسه 0. وتقدر تعدل عنصر أو تضيف عنصر جديد بـ append أو تعرف عدد العناصر بـ len.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">fruits = [\"Apple\", \"Banana\", \"Orange\"]\nprint(fruits[0])\nprint(fruits[2])</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Apple ثم Orange</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">fruits = [\"Apple\", \"Banana\"]\nfruits.append(\"Mango\")\nfruits[0] = \"Grape\"\nprint(len(fruits))</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>3</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">print(fruits[-1])</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Mango</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>القائمة (List):</strong> متغير بيحمل أكتر من قيمة، بين قوسين مربعين ومفصولة بفواصل.</li>\n<li><strong>الفهرس (Index):</strong> رقم مكان العنصر جوه القائمة، وبيبدأ من 0.</li>\n<li><strong>التعديل:</strong> تغيير قيمة عنصر بكتابة list[index] = قيمة جديدة.</li>\n<li><strong>append:</strong> إضافة عنصر جديد في آخر القائمة.</li>\n<li><strong>len:</strong> دالة بترجع عدد العناصر اللي جوه القائمة.</li>\n<li><strong>الفهرس السالب:</strong> فهرس -1 بيشاور على آخر عنصر، و -2 على اللي قبله.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(23)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• مينفعش تخلط بين ترتيب العنصر (الأول، التاني) وبين رقم الفهرس (0، 1). أول عنصر فهرسه 0.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو طلبت فهرس مش موجود، زي fruits[3] في قائمة فيها 3 عناصر، بيحصل خطأ IndexError.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• append بتضيف في الآخر دايمًا، وبتزود طول القائمة بمقدار 1.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• الفهرس السالب بيعد من آخر القائمة، فـ fruits[-1] هي آخر عنصر.</p>\n</div></details>",
  "bank": [
   {
    "q": "fruits = [\"Apple\", \"Banana\", \"Orange\"]، إيه ناتج fruits[0]؟",
    "options": [
     "Apple",
     "Banana",
     "Orange",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "الفهرس بيبدأ من 0، فأول عنصر فهرسه 0 وقيمته Apple."
   },
   {
    "q": "إيه ناتج fruits[2] في نفس القائمة؟",
    "options": [
     "Orange",
     "Banana",
     "Apple",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "الفهرس 2 هو العنصر التالت، وقيمته Orange."
   },
   {
    "q": "قائمة فيها [\"Apple\", \"Banana\"] وبعدها append(\"Mango\")، إيه ناتج len(fruits)؟",
    "options": [
     "3",
     "2",
     "1",
     "4"
    ],
    "answer": 0,
    "explanation": "append ضافت عنصر جديد، فبقى في القائمة 3 عناصر."
   },
   {
    "q": "إيه وظيفة append؟",
    "options": [
     "بتضيف عنصر جديد في آخر القائمة",
     "بتشيل آخر عنصر",
     "بترتب القائمة",
     "بتعدل أول عنصر"
    ],
    "answer": 0,
    "explanation": "append بتزود عنصر في نهاية القائمة وبتطولها بمقدار 1."
   },
   {
    "q": "لو عايز تجيب آخر عنصر في قائمة من غير ما تعرف عدد عناصرها، تكتب إيه؟",
    "options": [
     "fruits[-1]",
     "fruits[0]",
     "fruits[len]",
     "fruits[last]"
    ],
    "answer": 0,
    "explanation": "الفهرس -1 بيشاور على آخر عنصر مهما كان طول القائمة."
   },
   {
    "q": "قائمة فيها 3 عناصر، إيه اللي بيحصل لو طلبت fruits[3]؟",
    "options": [
     "خطأ IndexError لأن الفهرس 3 مش موجود",
     "بيرجع آخر عنصر",
     "بيرجع None",
     "بيضيف عنصر جديد"
    ],
    "answer": 0,
    "explanation": "الفهارس المتاحة 0 و1 و2، وطلب فهرس أكبر من كده بيعمل خطأ IndexError."
   }
  ]
 },
 {
  "n": 24,
  "title": "الدرس 24: القيم المنطقية bool والدوال مع الشروط",
  "cb": "بايثون QUREO - الفصل 18 و19: القيم المنطقية والدوال",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 24: القيم المنطقية bool والدوال مع الشروط</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">النوع bool ليه قيمتين بس: True (صح) و False (خطأ)، وبيتكتبوا بحرف كبير في الأول. كل عمليات المقارنة بترجع قيمة منطقية. وتقدر تدمج الدوال مع الشروط: دالة تفحص شرط وترجع True أو False، وتقدر كمان تستدعي دالة من جوه دالة تانية لتنظيم البرنامج.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">is_active = True\nprint(10 &gt; 5)\nprint(10 == 5)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>True ثم False</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">def is_even(number):\n    if number % 2 == 0:\n        return True\n    else:\n        return False\n\nprint(is_even(8))\nprint(is_even(7))</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>True ثم False</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>bool:</strong> نوع بيانات ليه قيمتين بس: True أو False.</li>\n<li><strong>True و False:</strong> بيتكتبوا بحرف كبير في الأول، ومن غير علامات تنصيص.</li>\n<li><strong>القيمة المنطقية:</strong> نتيجة أي مقارنة، زي 10 > 5 اللي نتيجتها True.</li>\n<li><strong>الدالة اللي بترجع bool:</strong> دالة بتستخدم if و return عشان ترجع True أو False حسب الشرط.</li>\n<li><strong>استدعاء دالة من دالة:</strong> إن دالة تنادي دالة تانية جواها، وده بينظم البرامج الكبيرة.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(24)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• True و False قيم منطقية مش نصوص، فمينفعش تحطهم بين علامات تنصيص وإلا يبقوا نص.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• المقارنة == بترجع True لو الطرفين متساويين، و False لو مختلفين.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• دالة is_even بترجع True لو الرقم يقبل القسمة على 2 من غير باقي، وغير كده False.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• دمج الدوال مع الشروط بيمنع تكرار الكود، وتقدر تستخدم الدالة أكتر من مرة في أماكن مختلفة.</p>\n</div></details>",
  "bank": [
   {
    "q": "إزاي بتتكتب القيم المنطقية في بايثون؟",
    "options": [
     "True و False بحرف كبير",
     "true و false بحرف صغير",
     "\"True\" و \"False\" بين علامات تنصيص",
     "1 و 0 بس"
    ],
    "answer": 0,
    "explanation": "بايثون بيفرق بين الحروف الكبيرة والصغيرة، والقيم المنطقية بتتكتب True و False بحرف كبير."
   },
   {
    "q": "إيه ناتج print(10 > 5)؟",
    "options": [
     "True",
     "False",
     "10",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "المقارنة صحيحة (10 أكبر من 5)، فبترجع True."
   },
   {
    "q": "إيه ناتج print(10 == 5)؟",
    "options": [
     "False",
     "True",
     "5",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "الطرفين مش متساويين، فالمقارنة بترجع False."
   },
   {
    "q": "دالة is_even بترجع True لو الرقم زوجي. إيه ناتج is_even(7)؟",
    "options": [
     "False",
     "True",
     "7",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "7 مش بيقبل القسمة على 2 من غير باقي (الباقي 1)، فالدالة بترجع False."
   },
   {
    "q": "كل عمليات المقارنة في بايثون بترجع أنهي نوع؟",
    "options": [
     "bool (True أو False)",
     "نص",
     "رقم صحيح",
     "قائمة"
    ],
    "answer": 0,
    "explanation": "أي مقارنة نتيجتها قيمة منطقية، True أو False."
   },
   {
    "q": "إيه اللي بيميز الدالة اللي بترجع قيمة منطقية؟",
    "options": [
     "بتستخدم شرط if وترجع True أو False بـ return",
     "بتستخدم print بس",
     "لازم تكون اسمها bool",
     "لازم تاخد قائمة كمعامل"
    ],
    "answer": 0,
    "explanation": "الدالة بتفحص الشرط بـ if وبترجع True أو False، والنتيجة دي تقدر تستخدمها في شرط تاني."
   }
  ]
 },
 {
  "n": 25,
  "title": "الدرس 25: for على القوائم ومراجعة شاملة",
  "cb": "بايثون QUREO - الفصل 23 و24 و25: for على القوائم",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 25: for على القوائم ومراجعة شاملة</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">من أقوى استخدامات حلقة for إنها تمر على كل عناصر القائمة واحد ورا التاني، من غير ما تحتاج تعرف عدد العناصر مقدمًا. وتقدر جوه الحلقة تحط شرط if عشان تعد قيم معينة أو تفلترها، وده بيجمع كل اللي اتعلمته: المتغيرات، والشروط، والعوامل المنطقية، والدوال، والقوائم، والقيم المنطقية.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">scores = [80, 90, 75, 100]\ntotal = 0\nfor s in scores:\n    total = total + s\nprint(\"Total:\", total)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Total: 345</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">count = 0\nfor s in scores:\n    if s &gt;= 90:\n        count = count + 1\nprint(count)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>2</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">for s in scores:\n    print(s)</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>80 ثم 90 ثم 75 ثم 100</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>المرور على القائمة:</strong> حلقة for بتاخد كل عنصر في القائمة بالترتيب من غير فهرسة يدوية.</li>\n<li><strong>المجموع التراكمي:</strong> متغير بيبدأ من صفر وبيتزود جواه مجموع العناصر في كل دورة.</li>\n<li><strong>العد:</strong> متغير بيزيد بواحد كل مرة يتحقق فيها شرط جوه الحلقة.</li>\n<li><strong>التصفية:</strong> استخدام if جوه for لاختيار عناصر معينة بس.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(25)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• في for s in scores، المتغير s بياخد قيمة العنصر نفسه مش فهرسه.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• المجموع التراكمي محتاج متغير يبدأ من 0 قبل الحلقة، وإلا هيحصل خطأ.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو الشرط جوه الحلقة اتحقق مع عنصرين، العداد بيزيد اتنين بس.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• المراجعة النهائية بتجمع كل حاجة: قائمة، بعدها for، بعدها if جوه الحلقة للعد أو التصفية.</p>\n</div></details>",
  "bank": [
   {
    "q": "scores = [80, 90, 75, 100] مع حلقة تجمع كل عنصر في total. إيه قيمة total؟",
    "options": [
     "345",
     "340",
     "245",
     "100"
    ],
    "answer": 0,
    "explanation": "المجموع: 80 + 90 + 75 + 100 = 345."
   },
   {
    "q": "بنفس القائمة، عايز تعد العناصر اللي 90 أو أكتر. النتيجة كام؟",
    "options": [
     "2",
     "3",
     "1",
     "4"
    ],
    "answer": 0,
    "explanation": "العناصر اللي تحقق الشرط هي 90 و100، يعني 2."
   },
   {
    "q": "في for s in scores، المتغير s بياخد إيه في كل دورة؟",
    "options": [
     "قيمة العنصر نفسه",
     "فهرس العنصر",
     "طول القائمة",
     "مجموع العناصر"
    ],
    "answer": 0,
    "explanation": "المرور المباشر على القائمة بيدي قيمة العنصر، أما الفهرسة فبتحتاج range(len(scores)) أو enumerate."
   },
   {
    "q": "إيه اللي بيحصل في for s in scores: print(s) لقائمة فيها 4 عناصر؟",
    "options": [
     "بتطبع كل عنصر في سطر لوحده، 4 سطور",
     "بتطبع مجموع العناصر مرة واحدة",
     "بتطبع طول القائمة",
     "بتطبع أول عنصر بس"
    ],
    "answer": 0,
    "explanation": "الحلقة بتتنفذ مرة لكل عنصر، والطباعة جوه الحلقة بتتكرر مع كل عنصر."
   },
   {
    "q": "عايز تعرف أعلى درجة في القائمة. أنهي أسلوب صح؟",
    "options": [
     "تبدأ بأول عنصر وتقارن كل عنصر بيه وتحدث القيمة لو العنصر أكبر",
     "تجمع كل العناصر وتقسم على عددها",
     "تطبع القائمة كلها",
     "تستخدم len على القائمة"
    ],
    "answer": 0,
    "explanation": "تتبع أعلى قيمة بيحتاج متغير بيحمل أعلى قيمة لحد دلوقتي، ومقارنة كل عنصر بيه وتحديثه لو أكبر."
   },
   {
    "q": "لو نسيت تحط total = 0 قبل الحلقة اللي بتجمع، إيه اللي هيحصل؟",
    "options": [
     "خطأ لأن المتغير مش متعرّف قبل استخدامه",
     "المجموع هيطلع صح زي العادي",
     "المجموع هيبقى صفر",
     "الحلقة هتتخطى"
    ],
    "answer": 0,
    "explanation": "لازم المتغير يتعرّف بقيمة ابتدائية قبل ما تستخدمه جوه الحلقة، وإلا بيحصل خطأ."
   }
  ]
 }
];

  function build(){
    var anchor = document.getElementById('unit-content-16');
    var grid = document.querySelector('#curriculumPage .units-grid');
    if (!anchor || !grid || document.getElementById('ucard-17')) return;
    var parent = anchor.parentNode;
    var cbBox = document.getElementById('unitsCheckboxContainer');

    var h = document.createElement('div');
    h.className = 'term-heading';
    h.style.cssText = 'grid-column: 1 / -1; text-align: right; color: var(--accent-cyan); font-weight: 800; font-size: 1.02rem; padding: 18px 2px 2px; border-bottom: 1px solid rgba(194,163,107,.25); margin-bottom: 4px;';
    h.textContent = 'بايثون - منصة QUREO (الفصول 1-25)';
    grid.appendChild(h);

    DATA.forEach(function (L) {
      var card = document.createElement('div');
      card.className = 'unit-card';
      card.id = 'ucard-' + L.n;
      card.setAttribute('onclick', 'switchUnit(' + L.n + ')');
      card.innerHTML = '<h4>' + L.title + '</h4>';
      grid.appendChild(card);

      var panel = document.createElement('div');
      panel.id = 'unit-content-' + L.n;
      panel.className = 'unit-content-section';
      panel.innerHTML = L.html;
      parent.appendChild(panel);

      if (cbBox) {
        var label = document.createElement('label');
        label.className = 'checkbox-item';
        label.innerHTML = '<input type="checkbox" value="' + L.n + '" onchange="updateSelectedQCount(\'prog\')"><span>' + L.cb + '</span>';
        cbBox.appendChild(label);
      }
      try {
        if (typeof fullProgBank !== 'undefined') {
          fullProgBank[L.n] = L.bank.map(function (it) {
            return { question: it.q, options: it.options, answer: it.answer, explanation: it.explanation };
          });
        }
      } catch (e) {}
    });
  }

  function ready(tries){
    if (document.getElementById('unit-content-16')) { build(); return; }
    if (tries <= 0) return;
    setTimeout(function () { ready(tries - 1); }, 400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { ready(40); });
  else ready(40);
})();
