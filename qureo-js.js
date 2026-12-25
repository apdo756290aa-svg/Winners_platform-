/* محتوى جافاسكريبت وتطوير الويب من منصة QUREO (الفصول 37-55).
   بيتضاف لصفحة البرمجة كقسم منفصل بعد دروس بايثون (الدروس 26 لحد 33)،
   وبيفتح لكل درس اختبار قصير في نفس نظام المنصة. */
(function(){
  var DATA = [
 {
  "n": 26,
  "title": "الدرس 26: جملة switch و break و default",
  "cb": "جافاسكريبت QUREO - الفصل 37 و39 و47: switch",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 26: جملة switch و break و default</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">جملة switch بديل منظم لسلسلة if و else if لما تكون بتقارن متغير واحد بعدة قيم ثابتة. كل قيمة بنكتبها في case، ولما القيمة تطابق، الكود اللي بعدها بيتنفذ. بنستخدم break عشان نوقف التنفيذ ونطلع من الـswitch، و default بيتنفذ لو مفيش أي حالة طابقت.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let day = 2;\n\nswitch (day) {\n  case 1:\n    console.log(\"Saturday\");\n    break;\n  case 2:\n    console.log(\"Sunday\");\n    break;\n  default:\n    console.log(\"Other day\");\n}</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Sunday</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let fruit = \"Apple\";\n\nswitch (fruit) {\n  case \"Apple\":\n  case \"Pear\":\n    console.log(\"Green or red fruit\");\n    break;\n  default:\n    console.log(\"Other fruit\");\n}</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Green or red fruit</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>switch:</strong> جملة بتقارن قيمة متغير واحدة بعدة حالات ثابتة.</li>\n<li><strong>case:</strong> حالة واحدة من القيم اللي بنقارن بيها.</li>\n<li><strong>break:</strong> بتوقف التنفيذ وتطلع من الـswitch، وبدونها البرنامج بيكمل على الحالات اللي بعدها.</li>\n<li><strong>default:</strong> الحالة البديلة اللي بتتنفذ لو مفيش case طابق.</li>\n<li><strong>تجميع الحالات:</strong> كتابة أكتر من case ورا بعض من غير break عشان ينفذوا نفس الكود.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(26)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو نسيت break، البرنامج بيكمل ينفذ كود الحالات اللي بعدها لحد ما يلاقي break أو يخلص الـswitch. الظاهرة دي اسمها fall-through.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• default مش لازم يكون في الآخر، لكنه بيتنفذ بس لو مفيش حالة طابقت.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• switch بيقارن القيم بالمطابقة (===)، فالنص \"1\" مش بيساوي الرقم 1.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• switch أنسب من if/else if لما تقارن متغير واحد بقيم ثابتة، لكن لو الشروط فيها مدى زي score >= 50 فـ if أنسب.</p>\n</div></details>",
  "bank": [
   {
    "q": "day = 2، والـswitch فيه case 1 و case 2 و default. إيه اللي هيتطبع؟",
    "options": [
     "Sunday",
     "Saturday",
     "Other day",
     "مفيش حاجة"
    ],
    "answer": 0,
    "explanation": "القيمة 2 طابقت case 2، فبيتنفذ كودها ويطبع Sunday، وبعد break بيطلع من الـswitch."
   },
   {
    "q": "إيه وظيفة break جوه switch؟",
    "options": [
     "بتوقف التنفيذ وتطلع من الـswitch",
     "بتطبع القيمة",
     "بتعيد الحالة من الأول",
     "بتنفذ default"
    ],
    "answer": 0,
    "explanation": "break بتقفل الحالة الحالية وتطلع من الـswitch، وبدونها البرنامج بيكمل للحالات اللي بعدها."
   },
   {
    "q": "لو نسيت break بعد case 1 وكان day = 1، إيه اللي هيحصل؟",
    "options": [
     "هينفذ كود case 1 وبعده كود case 2 كمان",
     "هيطبع Saturday بس",
     "هيحصل خطأ في الصيغة",
     "هيتنفذ default بس"
    ],
    "answer": 0,
    "explanation": "من غير break البرنامج بيكمل على الحالات اللي بعدها، وده اسمه fall-through."
   },
   {
    "q": "default بيتنفذ إمتى؟",
    "options": [
     "لما مفيش أي case طابق القيمة",
     "دايمًا قبل أي case",
     "لما القيمة تطابق case 1",
     "لما تنسى break"
    ],
    "answer": 0,
    "explanation": "default هو الحالة البديلة اللي بتشتغل بس لو مفيش حالة طابقت."
   },
   {
    "q": "إيه فايدة كتابة case \"Apple\": وبعدها case \"Pear\": من غير break بينهم؟",
    "options": [
     "إن الحالتين ينفذوا نفس الكود",
     "إن الكود يتنفذ مرتين",
     "إن البرنامج يختار عشوائي",
     "إن default يتشال"
    ],
    "answer": 0,
    "explanation": "تجميع الحالات معناه إن أي حالة منهم تطابق، الكود اللي بعدهم بيتنفذ مرة واحدة."
   },
   {
    "q": "إمتى switch أنسب من if و else if؟",
    "options": [
     "لما تقارن متغير واحد بقيم ثابتة محددة",
     "لما الشرط فيه مدى زي score >= 50",
     "لما تحتاج تعمل تكرار",
     "لما تقارن نصين بس"
    ],
    "answer": 0,
    "explanation": "switch مصمم للمقارنة بقيم ثابتة (حالات)، أما الشروط اللي فيها مدى أو أكتر من متغير فـ if أنسب."
   }
  ]
 },
 {
  "n": 27,
  "title": "الدرس 27: المتبقي % والزوجي والفردي",
  "cb": "جافاسكريبت QUREO - الفصل 38: المتبقي Modulo",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 27: المتبقي % والزوجي والفردي</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">المعامل % بيحسب باقي القسمة بين رقمين، مش ناتج القسمة. وأشهر استخدام ليه إنك تعرف إذا كان الرقم زوجي ولا فردي: لو باقي القسمة على 2 يساوي 0 فالرقم زوجي، ولو الباقي 1 فالرقم فردي.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">console.log(10 % 3);\nconsole.log(8 % 2);\nconsole.log(7 % 2);</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>1 ثم 0 (زوجي) ثم 1 (فردي)</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let num = 8;\nif (num % 2 === 0) {\n  console.log(\"Even\");\n} else {\n  console.log(\"Odd\");\n}</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Even</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>المعامل %:</strong> بيرجع باقي القسمة، مش ناتجها.</li>\n<li><strong>زوجي:</strong> رقم باقي قسمته على 2 يساوي 0.</li>\n<li><strong>فردي:</strong> رقم باقي قسمته على 2 يساوي 1.</li>\n<li><strong>===:</strong> مقارنة صارمة بين قيمة وقيمة، وبترجع true أو false.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(27)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• 10 % 3 = 1 لأن 10 = 3 × 3 + 1.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• 8 % 2 = 0 لأن 8 بتتقسم على 2 من غير باقي، فالرقم زوجي.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• 7 % 2 = 1 فالناتج فردي.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• % مفيد كمان في تحديد تكرار دوري، زي كل 3 خطوات أو كل ثانية.</p>\n</div></details>",
  "bank": [
   {
    "q": "إيه ناتج 10 % 3؟",
    "options": [
     "1",
     "3",
     "3.33",
     "0"
    ],
    "answer": 0,
    "explanation": "10 = 3 × 3 + 1، فالباقي 1."
   },
   {
    "q": "إيه ناتج 8 % 2؟",
    "options": [
     "0",
     "4",
     "2",
     "1"
    ],
    "answer": 0,
    "explanation": "8 بتتقسم على 2 من غير باقي، فالناتج 0 وده معناه إن الرقم زوجي."
   },
   {
    "q": "إيه ناتج 7 % 2؟",
    "options": [
     "1",
     "3",
     "2",
     "0"
    ],
    "answer": 0,
    "explanation": "7 = 2 × 3 + 1، فالباقي 1 وده معناه إن الرقم فردي."
   },
   {
    "q": "إزاي تتأكد إن المتغير num زوجي؟",
    "options": [
     "num % 2 === 0",
     "num % 2 === 1",
     "num / 2 === 0",
     "num === 2"
    ],
    "answer": 0,
    "explanation": "الزوجي باقي قسمته على 2 يساوي 0، فبنقارن num % 2 بـ 0."
   },
   {
    "q": "لو num % 2 بيرجع 1، يبقى الرقم إيه؟",
    "options": [
     "فردي",
     "زوجي",
     "صفر",
     "عشري"
    ],
    "answer": 0,
    "explanation": "الباقي 1 معناه إن الرقم مش بيتقسم على 2 بالتمام، يعني فردي."
   },
   {
    "q": "إيه ناتج 9 % 3؟",
    "options": [
     "0",
     "3",
     "1",
     "9"
    ],
    "answer": 0,
    "explanation": "9 بتتقسم على 3 بالتمام من غير باقي، فالناتج 0."
   }
  ]
 },
 {
  "n": 28,
  "title": "الدرس 28: const وعدم المساواة الصارمة",
  "cb": "جافاسكريبت QUREO - الفصل 40: const و !==",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 28: const وعدم المساواة الصارمة</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">بنستخدم const لتعريف ثابت، يعني قيمة مينفعش تتغير بعد تعريفها، بعكس let اللي بتسمح بالتغيير. ورمز عدم المساواة الصارمة في جافاسكريبت هو !==، وبيتحقق لو القيمتين مختلفين.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">const pi = 3.14;\nlet score = 50;\n\nif (score !== 100) {\n  console.log(\"Not full mark\");\n}</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Not full mark</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">const pi = 3.14;\npi = 3.15;</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>خطأ: Assignment to constant variable</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>const:</strong> تعريف ثابت: القيمة بتتحدد مرة واحدة ومينفعش تتغير بعدها.</li>\n<li><strong>let:</strong> تعريف متغير عادي، بيسمح بتغيير القيمة بعدين.</li>\n<li><strong>!==:</strong> عدم المساواة الصارمة: بترجع true لو القيمتين مختلفين.</li>\n<li><strong>===:</strong> المساواة الصارمة: بترجع true لو القيمتين متطابقتين.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(28)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو حاولت تعين قيمة جديدة لثابت معرّف بـ const، بيحصل خطأ Assignment to constant variable.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• score !== 100 معناها «القيمة مش 100»، فلو score = 50 الشرط صحيح.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو score = 100 بالظبط، شرط score !== 100 بيبقى غلط والكود جوه if مش بيتنفذ.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• استخدم const لأي قيمة مش هتتغير، و let للقيم اللي بتتحدث.</p>\n</div></details>",
  "bank": [
   {
    "q": "إيه اللي بيحصل لو عرّفت const pi = 3.14 وبعدها كتبت pi = 3.15؟",
    "options": [
     "خطأ لأن الثابت مينفعش تتغير قيمته",
     "pi بتبقى 3.15",
     "pi بتبقى 3.14 و3.15",
     "البرنامج بيطنش السطر"
    ],
    "answer": 0,
    "explanation": "const بيمنع إعادة التعيين، فالسطر التاني بيعمل خطأ."
   },
   {
    "q": "إيه الفرق بين let و const؟",
    "options": [
     "let بتسمح بتغيير القيمة، و const لأ",
     "مفيش فرق بينهم",
     "const بتسمح بالتغيير، و let لأ",
     "الاتنين ثوابت"
    ],
    "answer": 0,
    "explanation": "let متغير بيسمح بالتحديث، أما const فقيمة ثابتة مينفعش تتغير."
   },
   {
    "q": "إيه معنى !== في جافاسكريبت؟",
    "options": [
     "عدم المساواة الصارمة",
     "المساواة الصارمة",
     "أكبر من أو يساوي",
     "زيادة القيمة بواحد"
    ],
    "answer": 0,
    "explanation": "!== بترجع true لما القيمتين مختلفين، ودي عدم المساواة الصارمة."
   },
   {
    "q": "score = 50، والشرط if (score !== 100). إيه اللي هيتطبع؟",
    "options": [
     "Not full mark",
     "مفيش حاجة",
     "خطأ",
     "Full mark"
    ],
    "answer": 0,
    "explanation": "50 مش 100، فالشرط صحيح والكود جوه if بيتنفذ."
   },
   {
    "q": "لو score = 100 بالظبط، إيه اللي هيحصل مع نفس الشرط؟",
    "options": [
     "الكود جوه if مش هيتنفذ",
     "هيطبع Not full mark",
     "هيحصل خطأ",
     "هيشتغل default"
    ],
    "answer": 0,
    "explanation": "الشرط score !== 100 بيبقى غلط لأن القيمتين متساويتين، فالكود جوه if بيتخطى."
   },
   {
    "q": "إمتى تستخدم const؟",
    "options": [
     "لقيمة مش هتتغير بعد تعريفها",
     "لقيمة هتتغير كل دورة في حلقة",
     "لما تحتاج تعيد التعيين كذا مرة",
     "لما تعرّف متغير فاضي"
    ],
    "answer": 0,
    "explanation": "const للثوابت: القيم اللي بتتحدد مرة واحدة وبتفضل زي ما هي."
   }
  ]
 },
 {
  "n": 29,
  "title": "الدرس 29: حلقة while و break و continue",
  "cb": "جافاسكريبت QUREO - الفصل 41 و42 و49: while",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 29: حلقة while و break و continue</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">حلقة while بتكرر مجموعة أوامر طول ما الشرط صحيح. ولازم تحدّث المتغير جوه الحلقة عشان الشرط يبقى غلط في وقت ما وتتوقف، وإلا هتفضل شغالة للأبد. وتقدر تخرج منها بدري بـ break، أو تتخطى دورة معينة بـ continue.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let count = 1;\nwhile (count &lt;= 3) {\n  console.log(\"Step:\", count);\n  count++;\n}</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Step: 1 ثم Step: 2 ثم Step: 3</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let i = 0;\nwhile (i &lt; 5) {\n  i++;\n  if (i === 3) continue;\n  console.log(i);\n}</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>1 ثم 2 ثم 4 ثم 5</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>while:</strong> حلقة بتكرر الكود طول ما الشرط صحيح.</li>\n<li><strong>break:</strong> بتخرج من الحلقة فورًا وبتوقف التكرار.</li>\n<li><strong>continue:</strong> بتتخطى باقي الدورة الحالية وبتنتقل للدورة اللي بعدها.</li>\n<li><strong>حلقة لا نهائية:</strong> حلقة الشرط فيها بيفضل صحيح للأبد، وسببها الشائع إن المتغير مش بيتحدث.</li>\n<li><strong>count++:</strong> زيادة قيمة المتغير بواحد.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(29)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو نسيت count++ في حلقة while، الشرط بيفضل صحيح والحلقة مش بتخلص (حلقة لا نهائية).</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• استخدم for لما تعرف عدد المرات مقدمًا، و while لما التوقف يعتمد على شرط مش عدد ثابت.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• continue مش بتوقف الحلقة، هي بس بتتخطى باقي أوامر الدورة الحالية.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• break بتوقف الحلقة كلها وبتكمل الكود اللي بعدها.</p>\n</div></details>",
  "bank": [
   {
    "q": "count = 1 مع while (count <= 3) وجواها console.log(count) و count++. إيه اللي هيتطبع؟",
    "options": [
     "1 ثم 2 ثم 3",
     "1 ثم 2 ثم 3 ثم 4",
     "3 سطور كلها 1",
     "مفيش حاجة"
    ],
    "answer": 0,
    "explanation": "الحلقة بتشتغل طول ما count أصغر أو يساوي 3، فبتطبع 1 و2 و3 وبعدها بتتوقف."
   },
   {
    "q": "لو نسيت count++ جوه حلقة while، إيه اللي هيحصل؟",
    "options": [
     "حلقة لا نهائية لأن الشرط بيفضل صحيح",
     "الحلقة بتتوقف لوحدها",
     "خطأ في الصيغة",
     "الحلقة بتشتغل مرة واحدة"
    ],
    "answer": 0,
    "explanation": "من غير تحديث المتغير الشرط بيفضل صحيح، فالحلقة مش بتخلص."
   },
   {
    "q": "إيه وظيفة continue؟",
    "options": [
     "بتتخطى باقي الدورة الحالية وتكمل اللي بعدها",
     "بتخرج من الحلقة نهائيًا",
     "بتوقف البرنامج",
     "بتعيد الحلقة من الأول"
    ],
    "answer": 0,
    "explanation": "continue بتتخطى الأوامر الباقية في الدورة الحالية وبتنتقل للدورة التالية."
   },
   {
    "q": "إيه الفرق بين break و continue؟",
    "options": [
     "break بتخرج من الحلقة كلها، و continue بتتخطى دورة واحدة بس",
     "الاتنين بيعملوا نفس الحاجة",
     "break بتتخطى دورة، و continue بتخرج من الحلقة",
     "continue بتوقف البرنامج"
    ],
    "answer": 0,
    "explanation": "break بتقفل الحلقة نهائي، أما continue فبتكمل الحلقة بعد تخطي الدورة الحالية."
   },
   {
    "q": "i = 0، while (i < 5) { i++; if (i === 3) continue; console.log(i); } إيه اللي هيتطبع؟",
    "options": [
     "1 ثم 2 ثم 4 ثم 5",
     "1 ثم 2 ثم 3 ثم 4 ثم 5",
     "1 ثم 2 ثم 4",
     "0 ثم 1 ثم 2"
    ],
    "answer": 0,
    "explanation": "لما i تبقى 3، continue بتتخطى الطباعة، فبتطبع 1 و2 وبعدها 4 و5."
   },
   {
    "q": "إمتى تستخدم while بدل for؟",
    "options": [
     "لما التوقف يعتمد على شرط مش عدد مرات معروف",
     "لما تعرف عدد المرات بالظبط",
     "لما تحتاج مصفوفة",
     "لما تحتاج دالة"
    ],
    "answer": 0,
    "explanation": "for مناسبة لعدد مرات معروف، و while مناسبة لما التوقف يعتمد على تحقق شرط."
   }
  ]
 },
 {
  "n": 30,
  "title": "الدرس 30: المصفوفات: الفهرسة و length",
  "cb": "جافاسكريبت QUREO - الفصل 50 و51: المصفوفات",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 30: المصفوفات: الفهرسة و length</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">المصفوفة (Array) بتخزن قائمة قيم في متغير واحد، والفهرس بيبدأ من 0. بتقدر تعرف عدد العناصر بخاصية length، وتوصل لأي عنصر بفهرسه، وآخر فهرس في أي مصفوفة بيساوي length - 1.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let colors = [\"Red\", \"Green\", \"Blue\"];\nconsole.log(colors.length);\nconsole.log(colors[colors.length - 1]);</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>3 ثم Blue</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let colors = [\"Red\", \"Green\", \"Blue\"];\nconsole.log(colors[0]);\ncolors[1] = \"Yellow\";\nconsole.log(colors);</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>Red ثم [\"Red\", \"Yellow\", \"Blue\"]</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>المصفوفة (Array):</strong> متغير بيحمل قائمة قيم بين قوسين مربعين.</li>\n<li><strong>الفهرس (Index):</strong> رقم مكان العنصر، وبيبدأ من 0.</li>\n<li><strong>length:</strong> خاصية بترجع عدد عناصر المصفوفة.</li>\n<li><strong>آخر فهرس:</strong> بيساوي length - 1 دايمًا.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(30)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• مصفوفة فيها 3 عناصر فهارسها 0 و1 و2، وآخر فهرس 2 = length - 1.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• colors[colors.length - 1] طريقة مضمونة لجلب آخر عنصر مهما كان طول المصفوفة.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو طلبت فهرس مش موجود، بترجع undefined مش خطأ.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• التعديل بيكون بكتابة colors[1] = \"Yellow\" وبكده بتتغير القيمة القديمة.</p>\n</div></details>",
  "bank": [
   {
    "q": "colors = [\"Red\", \"Green\", \"Blue\"]، إيه ناتج colors.length؟",
    "options": [
     "3",
     "2",
     "4",
     "1"
    ],
    "answer": 0,
    "explanation": "المصفوفة فيها 3 عناصر، فـ length بترجع 3."
   },
   {
    "q": "إيه ناتج colors[colors.length - 1] في نفس المصفوفة؟",
    "options": [
     "Blue",
     "Red",
     "Green",
     "undefined"
    ],
    "answer": 0,
    "explanation": "length - 1 = 2، والعنصر اللي فهرسه 2 هو Blue، يعني آخر عنصر."
   },
   {
    "q": "آخر فهرس في أي مصفوفة بيساوي إيه؟",
    "options": [
     "length - 1",
     "length",
     "length + 1",
     "0"
    ],
    "answer": 0,
    "explanation": "الفهرس بيبدأ من 0، فآخر عنصر فهرسه length - 1."
   },
   {
    "q": "إيه ناتج colors[0]؟",
    "options": [
     "Red",
     "Green",
     "Blue",
     "undefined"
    ],
    "answer": 0,
    "explanation": "الفهرس 0 هو أول عنصر، وقيمته Red."
   },
   {
    "q": "مصفوفة فيها 5 عناصر، إيه آخر فهرس فيها؟",
    "options": [
     "4",
     "5",
     "3",
     "6"
    ],
    "answer": 0,
    "explanation": "آخر فهرس = length - 1 = 5 - 1 = 4."
   },
   {
    "q": "إزاي تعدل العنصر التاني في مصفوفة colors؟",
    "options": [
     "colors[1] = \"Yellow\"",
     "colors[2] = \"Yellow\"",
     "colors.push(1)",
     "colors = \"Yellow\""
    ],
    "answer": 0,
    "explanation": "العنصر التاني فهرسه 1 (لأن العد بيبدأ من 0)، فبتعدله بـ colors[1]."
   }
  ]
 },
 {
  "n": 31,
  "title": "الدرس 31: دوال المصفوفات: push و pop و slice وغيرها",
  "cb": "جافاسكريبت QUREO - الفصل 52 و53 و54: عمليات المصفوفات",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 31: دوال المصفوفات: push و pop و slice وغيرها</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">جافاسكريبت فيها دوال جاهزة بتضيف عناصر للمصفوفة أو تحذفها أو تدور عليها. push بتضيف في الآخر، pop بتحذف من الآخر، unshift بتضيف في الأول، shift بتحذف من الأول، includes بتقولك القيمة موجودة ولا لأ، indexOf بترجع فهرس العنصر أو -1، و slice بتاخد نسخة من جزء من المصفوفة.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let items = [\"Pen\", \"Book\"];\nitems.push(\"Bag\");\nconsole.log(items);\nconsole.log(items.includes(\"Book\"));</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>[\"Pen\",\"Book\",\"Bag\"] ثم true</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">let items = [\"Pen\", \"Book\", \"Bag\"];\nconsole.log(items.indexOf(\"Pen\"));\nconsole.log(items.indexOf(\"Ruler\"));\nconsole.log(items.slice(0, 2));</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>0 ثم -1 ثم [\"Pen\",\"Book\"]</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>push:</strong> بتضيف عنصر في آخر المصفوفة، وبتعدل المصفوفة الأصلية.</li>\n<li><strong>pop:</strong> بتحذف آخر عنصر من المصفوفة.</li>\n<li><strong>unshift:</strong> بتضيف عنصر في بداية المصفوفة.</li>\n<li><strong>shift:</strong> بتحذف أول عنصر من المصفوفة.</li>\n<li><strong>includes:</strong> بترجع true أو false حسب وجود القيمة.</li>\n<li><strong>indexOf:</strong> بترجع فهرس العنصر، أو -1 لو مش موجود.</li>\n<li><strong>slice(start, end):</strong> بترجع نسخة من جزء من المصفوفة، والعنصر اللي فهرسه end مش داخل.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(31)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• push و pop و unshift و shift بيعدلوا المصفوفة الأصلية، أما includes و indexOf و slice فبترجع قيمة أو نسخة من غير تعديل الأصل.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• slice(0, 2) بترجع أول عنصرين (فهرسي 0 و1)، لأن الفهرس 2 مش داخل.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• indexOf لو مالقاش القيمة بترجع -1، وده مش خطأ.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• includes أسهل من indexOf لو عايز تعرف موجودة ولا لأ بس.</p>\n</div></details>",
  "bank": [
   {
    "q": "items = [\"Pen\", \"Book\"] وبعدها items.push(\"Bag\"). إيه محتوى items؟",
    "options": [
     "[\"Pen\", \"Book\", \"Bag\"]",
     "[\"Bag\", \"Pen\", \"Book\"]",
     "[\"Pen\", \"Bag\"]",
     "[\"Bag\"]"
    ],
    "answer": 0,
    "explanation": "push بتضيف في نهاية المصفوفة، فـ Bag بتيجي بعد Book."
   },
   {
    "q": "إيه وظيفة pop؟",
    "options": [
     "بتحذف آخر عنصر من المصفوفة",
     "بتحذف أول عنصر",
     "بتضيف عنصر في الآخر",
     "بترجع طول المصفوفة"
    ],
    "answer": 0,
    "explanation": "pop بتحذف العنصر الأخير وبتعدل المصفوفة الأصلية."
   },
   {
    "q": "إيه وظيفة unshift؟",
    "options": [
     "بتضيف عنصر في بداية المصفوفة",
     "بتضيف في الآخر",
     "بتحذف من الأول",
     "بترتب المصفوفة"
    ],
    "answer": 0,
    "explanation": "unshift بتضيف عنصر في أول المصفوفة، وباقي العناصر بتتحرك لفهرس أكبر."
   },
   {
    "q": "items = [\"Pen\", \"Book\"]، إيه ناتج items.includes(\"Book\")؟",
    "options": [
     "true",
     "false",
     "1",
     "0"
    ],
    "answer": 0,
    "explanation": "includes بترجع true لأن Book موجودة في المصفوفة."
   },
   {
    "q": "إيه ناتج items.indexOf(\"Ruler\") لو Ruler مش في المصفوفة؟",
    "options": [
     "-1",
     "0",
     "undefined",
     "خطأ"
    ],
    "answer": 0,
    "explanation": "indexOf بترجع -1 لما القيمة مش موجودة."
   },
   {
    "q": "items = [\"Pen\", \"Book\", \"Bag\"]، إيه ناتج items.slice(0, 2)؟",
    "options": [
     "[\"Pen\", \"Book\"]",
     "[\"Pen\", \"Book\", \"Bag\"]",
     "[\"Book\", \"Bag\"]",
     "[\"Pen\"]"
    ],
    "answer": 0,
    "explanation": "slice(0, 2) بتاخد من الفهرس 0 وتقف قبل 2، فبترجع أول عنصرين."
   },
   {
    "q": "إيه الفرق بين push و slice؟",
    "options": [
     "push بتعدل المصفوفة الأصلية، و slice بترجع نسخة من جزء منها",
     "الاتنين بيضيفوا عناصر",
     "push بترجع نسخة، و slice بتعدل الأصل",
     "مفيش فرق بينهم"
    ],
    "answer": 0,
    "explanation": "push من العمليات اللي بتعدل الأصل، أما slice فبترجع نسخة من غير ما تغير المصفوفة."
   }
  ]
 },
 {
  "n": 32,
  "title": "الدرس 32: for...of والدوال مع المصفوفات",
  "cb": "جافاسكريبت QUREO - الفصل 46: for of والدوال",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 32: for...of والدوال مع المصفوفات</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">حلقة for...of بتمر على عناصر المصفوفة واحد ورا التاني من غير ما تكتب عداد أو فهرس. وتقدر تحطها جوه دالة، ومعاها شرط أو باقي القسمة، عشان تعالج البيانات: تطبع قيم معينة أو تعدها.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">function printEven(numbers) {\n  for (let num of numbers) {\n    if (num % 2 === 0) {\n      console.log(num);\n    }\n  }\n}\n\nprintEven([1, 2, 3, 4, 6]);</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>2 ثم 4 ثم 6</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">function countBig(numbers) {\n  let c = 0;\n  for (let n of numbers) {\n    if (n &gt; 5) c++;\n  }\n  return c;\n}\nconsole.log(countBig([3, 7, 9]));</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>2</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>for...of:</strong> حلقة بتمر على قيم عناصر المصفوفة بالترتيب.</li>\n<li><strong>الدالة:</strong> كتلة كود ليها اسم، بتستقبل مدخلات وبترجع نتيجة.</li>\n<li><strong>العد:</strong> متغير بيزيد بواحد كل مرة يتحقق شرط، لمعرفة عدد العناصر المطابقة.</li>\n<li><strong>return:</strong> بترجع النتيجة من الدالة عشان تستخدمها برة.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(32)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• for...of بتديك قيمة العنصر نفسه، مش فهرسه.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• الدالة اللي بتستقبل مصفوفة لازم تتنادى بمصفوفة، زي printEven([1,2,3]).</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو الدالة مش بترجع حاجة بـ return، قيمتها undefined.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• دمج for...of مع if جوه دالة من أنضف الطرق لمعالجة البيانات وعدها.</p>\n</div></details>",
  "bank": [
   {
    "q": "for (let num of numbers) بتمر على إيه؟",
    "options": [
     "قيم عناصر المصفوفة",
     "فهارس المصفوفة",
     "طول المصفوفة",
     "أول عنصر بس"
    ],
    "answer": 0,
    "explanation": "for...of بتاخد قيمة كل عنصر في كل دورة، من غير ما تحتاج فهرس."
   },
   {
    "q": "printEven([1, 2, 3, 4, 6]) مع شرط num % 2 === 0، إيه اللي هيتطبع؟",
    "options": [
     "2 ثم 4 ثم 6",
     "1 ثم 3",
     "كل العناصر",
     "مفيش حاجة"
    ],
    "answer": 0,
    "explanation": "الدالة بتطبع الأرقام الزوجية بس، وهي 2 و4 و6."
   },
   {
    "q": "إزاي تتأكد جوه الحلقة إن الرقم زوجي؟",
    "options": [
     "num % 2 === 0",
     "num % 2 === 1",
     "num / 2 === 0",
     "num === 2"
    ],
    "answer": 0,
    "explanation": "الزوجي باقي قسمته على 2 يساوي 0."
   },
   {
    "q": "إيه الفرق بين for...of و for العادية بعداد؟",
    "options": [
     "for...of مش محتاجة عداد ولا فهرس، بتمشي على القيم مباشرة",
     "for...of بتشتغل على الأرقام بس",
     "for...of أسرع دايمًا",
     "for...of مبتشتغلش مع المصفوفات"
    ],
    "answer": 0,
    "explanation": "for...of بتديك القيم مباشرة، أما الحلقة بعداد فبتحتاج فهرس وشرط."
   },
   {
    "q": "لو ناديت دالة بتستقبل مصفوفة من غير ما تبعت لها مصفوفة، إيه اللي هيحصل؟",
    "options": [
     "هيحصل خطأ لأن الدالة مش هتلاقي حاجة تمر عليها",
     "هتشتغل عادي",
     "هترجع 0 دايمًا",
     "هتطبع undefined"
    ],
    "answer": 0,
    "explanation": "الدالة محتاجة المصفوفة عشان تمر على عناصرها، ومن غيرها هيحصل خطأ."
   },
   {
    "q": "function countBig(numbers) بتعد العناصر الأكبر من 5. إيه ناتج countBig([3, 7, 9])؟",
    "options": [
     "2",
     "3",
     "1",
     "0"
    ],
    "answer": 0,
    "explanation": "العناصر الأكبر من 5 هي 7 و9، يعني 2."
   }
  ]
 },
 {
  "n": 33,
  "title": "الدرس 33: أساسيات الويب: HTML و CSS و JavaScript",
  "cb": "جافاسكريبت QUREO - الفصل 43 و44 و45: بناء موقع",
  "html": "<h3 style=\"color: var(--accent-cyan); margin-bottom: 16px;\">الدرس 33: أساسيات الويب: HTML و CSS و JavaScript</h3>\n<div style=\"background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; padding: 16px 18px; margin-bottom: 18px;\"><strong style=\"color: var(--accent-cyan); display: block; margin-bottom: 8px;\"><i class=\"fa-solid fa-lightbulb\"></i> شرح بسيط</strong><p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.95rem; margin: 0;\">أي موقع ويب بيتبني من ثلاث تقنيات بتكمل بعض: HTML لبناء الهيكل والمحتوى (العناوين والفقرات والأزرار والصور)، و CSS للتصميم والألوان والتخطيط والمسافات، و JavaScript للتفاعل والمنطق. ورابط ملف الـCSS بيتحط جوه الـhead في HTML بوسم link.</p></div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-code\"></i> أمثلة بالكود</h4>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n&lt;head&gt;\n  &lt;link rel=\"stylesheet\" href=\"style.css\"&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1 class=\"title\"&gt;Hello&lt;/h1&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>صفحة فيها عنوان مربوط بملف التنسيق</bdi></p>\n<div style=\"height:10px;\"></div>\n<pre dir=\"ltr\" style=\"background:#0b1220;border:1px solid rgba(194,163,107,.28);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;font-size:.88rem;line-height:1.75;overflow-x:auto;text-align:left;direction:ltr;margin:0;\">.title {\n  color: #1e1b4b;\n  background-color: #f1f5f9;\n  padding: 16px;\n  border: 2px solid #db2777;\n}</pre>\n<p style=\"color:#93c5fd; font-size:.88rem; margin:6px 0 14px;\">الناتج: <bdi>عنوان بلون نص وخلفية وحشو داخلي وحدود</bdi></p>\n</div>\n<div class=\"topic-box\"><h4><i class=\"fa-solid fa-bookmark\"></i> المصطلحات اللي لازم تعرفها</h4><ul style=\"line-height: 2; color: #cbd5e1; font-size: 0.93rem; margin: 0; padding-right: 20px;\">\n<li><strong>HTML:</strong> لغة بناء هيكل الصفحة ومحتواها.</li>\n<li><strong>CSS:</strong> لغة التنسيق: الألوان والخطوط والمسافات والتخطيط.</li>\n<li><strong>JavaScript:</strong> لغة التفاعل والمنطق داخل الصفحة.</li>\n<li><strong>وسم link:</strong> الوسم اللي بيربط ملف CSS بالصفحة، وبيتكتب جوه head.</li>\n<li><strong>padding:</strong> الحشو الداخلي: المسافة بين المحتوى والحدود.</li>\n<li><strong>margin:</strong> الهامش الخارجي: المسافة بين العنصر والعناصر اللي حواليه.</li>\n<li><strong>border:</strong> الإطار اللي بيحيط بالعنصر.</li>\n</ul></div>\n<div style=\"text-align: center; margin: 18px 0;\"><button class=\"btn-action\" onclick=\"startProgLessonQuiz(33)\"><i class=\"fa-solid fa-pen-to-square\"></i> اختبر نفسك على الدرس</button><p style=\"color: var(--text-sub); font-size: 0.85rem; margin-top: 8px;\">اختبار قصير على الدرس ده بس، ودرجتك بتتحفظ في حسابك.</p></div>\n<details style=\"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 16px;\"><summary style=\"cursor: pointer; color: var(--accent-cyan); font-weight: 700;\">تفاصيل أكتر (الشرح الموسّع)</summary><div style=\"padding-top: 12px;\">\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• لو اسم الكلاس في CSS مش مطابق للكلاس اللي في HTML بالحرف، التنسيق مش هيتطبق.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• padding جوه العنصر، و margin بره العنصر، والاتنين مش نفس الحاجة.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• خاصية color بتحدد لون النص، و background-color بتحدد لون الخلفية.</p>\n<p style=\"line-height: 1.9; color: #cbd5e1; font-size: 0.92rem; margin: 0 0 8px;\">• JavaScript بتحتاج ترتبط بالصفحة عشان تشتغل، وهي اللي بتخلي الأزرار تتفاعل مع المستخدم.</p>\n</div></details>",
  "bank": [
   {
    "q": "إيه وظيفة HTML في الموقع؟",
    "options": [
     "بناء الهيكل والمحتوى",
     "تنسيق الألوان",
     "إضافة التفاعل",
     "الاتصال بقاعدة البيانات"
    ],
    "answer": 0,
    "explanation": "HTML بتبني الهيكل: العناوين والفقرات والأزرار والصور."
   },
   {
    "q": "إيه وظيفة CSS؟",
    "options": [
     "التنسيق: الألوان والخطوط والمسافات والتخطيط",
     "بناء الهيكل",
     "التفاعل مع المستخدم",
     "تخزين البيانات"
    ],
    "answer": 0,
    "explanation": "CSS مسؤولة عن الشكل: الألوان والخطوط والمسافات وترتيب العناصر."
   },
   {
    "q": "إيه وظيفة JavaScript في الموقع؟",
    "options": [
     "إضافة التفاعل والمنطق البرمجي",
     "بناء الهيكل",
     "تنسيق الصفحة",
     "تحديد ألوان النص"
    ],
    "answer": 0,
    "explanation": "JavaScript بتضيف التفاعل والمنطق، زي التفاعل مع الضغط على الأزرار."
   },
   {
    "q": "فين بيتحط رابط ملف CSS جوه HTML؟",
    "options": [
     "جوه head بوسم link",
     "في آخر body بنص عادي",
     "جوه عنوان الصفحة",
     "في ملف JavaScript"
    ],
    "answer": 0,
    "explanation": "رابط التنسيق بيتكتب جوه head بوسم link عشان الصفحة تحمّله قبل العرض."
   },
   {
    "q": "لو اسم الكلاس في CSS مختلف عن اللي في HTML، إيه اللي هيحصل؟",
    "options": [
     "التنسيق مش هيتطبق على العنصر",
     "الصفحة مش هتفتح",
     "التنسيق هيتطبق عشوائي",
     "JavaScript هتصلحه لوحدها"
    ],
    "answer": 0,
    "explanation": "الربط بين HTML و CSS بيحصل باسم الكلاس بالظبط، وأي اختلاف بيمنع التنسيق."
   },
   {
    "q": "إيه الفرق بين padding و margin؟",
    "options": [
     "padding حشو داخلي، و margin هامش خارجي",
     "الاتنين نفس الحاجة",
     "padding بره العنصر، و margin جواه",
     "padding للصور بس"
    ],
    "answer": 0,
    "explanation": "padding المسافة بين المحتوى والحدود، و margin المسافة بين العنصر واللي حواليه."
   },
   {
    "q": "أنهي خاصية بتحدد لون النص في CSS؟",
    "options": [
     "color",
     "background-color",
     "border",
     "margin"
    ],
    "answer": 0,
    "explanation": "color للون النص، أما background-color فلون الخلفية."
   }
  ]
 }
];

  function build(){
    var anchor = document.getElementById('unit-content-25');
    var grid = document.querySelector('#curriculumPage .units-grid');
    if (!anchor || !grid || document.getElementById('ucard-26')) return;
    var parent = anchor.parentNode;
    var cbBox = document.getElementById('unitsCheckboxContainer');

    var h = document.createElement('div');
    h.className = 'term-heading';
    h.style.cssText = 'grid-column: 1 / -1; text-align: right; color: var(--accent-cyan); font-weight: 800; font-size: 1.02rem; padding: 18px 2px 2px; border-bottom: 1px solid rgba(194,163,107,.25); margin-bottom: 4px;';
    h.textContent = 'جافاسكريبت - منصة QUREO (الفصول 37-55)';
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
    if (document.getElementById('unit-content-25')) { build(); return; }
    if (tries <= 0) return;
    setTimeout(function () { ready(tries - 1); }, 400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { ready(60); });
  else ready(60);
})();
