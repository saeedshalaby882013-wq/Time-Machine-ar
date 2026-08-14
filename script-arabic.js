document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       عناصر آلة الزمن
    ========================= */

    const slider = document.getElementById("yearSlider");
    const year = document.getElementById("year");
    const era = document.getElementById("era");
    const travelBtn = document.getElementById("travelBtn");


    /* =========================
       بيانات السنوات
    ========================= */

    const futureData = {

        2026: {
            era: "الحاضر",
            cities: "المدن تعتمد على الإنترنت والهواتف الذكية والأنظمة الرقمية.",
            technology: "الذكاء الاصطناعي يتطور بسرعة ويصبح جزءًا من الحياة اليومية.",
            transport: "السيارات الكهربائية تنتشر، والسيارات ذاتية القيادة ما زالت في مرحلة التطور.",
            space: "استكشاف القمر والمريخ مستمر مع تطور الصواريخ والمركبات الفضائية."
        },

        2040: {
            era: "بداية المستقبل",
            cities: "مدن ذكية تستخدم الذكاء الاصطناعي لإدارة الطاقة والمرور والخدمات.",
            technology: "الروبوتات والمساعدات الذكية تصبح أكثر انتشارًا في المنازل والعمل.",
            transport: "السيارات الكهربائية والقيادة الذاتية تصبح أكثر شيوعًا.",
            space: "تزداد الرحلات الفضائية التجارية وتستمر الاستعدادات للبعثات إلى المريخ."
        },

        2060: {
            era: "المستقبل المتقدم",
            cities: "المباني الذكية والطاقة النظيفة تصبح جزءًا أساسيًا من المدن.",
            technology: "واجهات الدماغ والحاسوب والروبوتات المتقدمة قد تغير طريقة تعامل الإنسان مع التكنولوجيا.",
            transport: "وسائل نقل فائقة السرعة ومركبات ذاتية القيادة تنتشر في المدن.",
            space: "قد تصبح القواعد البحثية على القمر أكثر تطورًا."
        },

        2080: {
            era: "المستقبل البعيد",
            cities: "مدن شديدة الذكاء تعمل بأنظمة آلية وتستخدم مصادر طاقة متطورة.",
            technology: "الذكاء الاصطناعي والروبوتات قد يشاركان في معظم الأعمال المعقدة.",
            transport: "وسائل نقل متقدمة جدًا قد تقلل وقت السفر بين المدن بشكل كبير.",
            space: "يمكن أن تتوسع البعثات البشرية إلى أجزاء مختلفة من النظام الشمسي."
        },

        2100: {
            era: "المستقبل البعيد جدًا",
            cities: "قد تظهر مدن تعتمد على أنظمة ذكية متكاملة وطاقة نظيفة بالكامل.",
            technology: "تقنيات متقدمة جدًا قد تغير مفهوم العمل والتعليم والحياة اليومية.",
            transport: "قد تصبح الرحلات الفضائية أكثر سهولة مقارنة بعصرنا الحالي.",
            space: "قد يعيش البشر في منشآت خارج الأرض ويواصلون استكشاف النظام الشمسي."
        }

    };


    /* =========================
       تحديث المعلومات
    ========================= */

    function getClosestYear(value) {

        const years = Object.keys(futureData).map(Number);

        let closest = years[0];

        years.forEach((y) => {

            if (
                Math.abs(y - value) <
                Math.abs(closest - value)
            ) {
                closest = y;
            }

        });

        return closest;
    }


    function updateTimeMachine(value) {

        const selectedYear = getClosestYear(Number(value));

        year.textContent = value;

        era.textContent =
            futureData[selectedYear].era;


        document.getElementById("cityText").textContent =
            futureData[selectedYear].cities;

        document.getElementById("techText").textContent =
            futureData[selectedYear].technology;

        document.getElementById("transportText").textContent =
            futureData[selectedYear].transport;

        document.getElementById("spaceText").textContent =
            futureData[selectedYear].space;
    }


    slider.addEventListener("input", () => {

        updateTimeMachine(slider.value);

    });


    /* =========================
       زر السفر عبر الزمن
    ========================= */

    travelBtn.addEventListener("click", () => {

        const selectedYear =
            getClosestYear(Number(slider.value));

        const target =
            document.getElementById("discover");

        document.body.classList.add("time-travel");

        setTimeout(() => {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }, 300);

        setTimeout(() => {

            document.body.classList.remove("time-travel");

        }, 1000);

        console.log(
            "🚀 تم السفر إلى سنة:",
            selectedYear
        );

    });


    /* =========================
       البطاقات التفاعلية
    ========================= */

    const cards =
        document.querySelectorAll(".future-card");

    const modal =
        document.getElementById("infoModal");

    const closeModal =
        document.getElementById("closeModal");

    const modalIcon =
        document.getElementById("modalIcon");

    const modalYear =
        document.getElementById("modalYear");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalDescription =
        document.getElementById("modalDescription");

    const modalExtra =
        document.getElementById("modalExtra");


    const cardData = {

        cities: {
            icon: "🏙️",
            title: "مدن المستقبل",
            description:
                "مدن تعتمد على الذكاء الاصطناعي لإدارة المرور والطاقة والخدمات.",
            extra:
                "قد تصبح المباني قادرة على إدارة استهلاك الطاقة تلقائيًا."
        },

        technology: {
            icon: "🤖",
            title: "تكنولوجيا المستقبل",
            description:
                "الذكاء الاصطناعي والروبوتات قد يصبحان جزءًا أساسيًا من الحياة اليومية.",
            extra:
                "قد تساعد الروبوتات البشر في التعليم والطب والصناعة والاستكشاف."
        },

        transport: {
            icon: "🚗",
            title: "مواصلات المستقبل",
            description:
                "المركبات الكهربائية والأنظمة ذاتية القيادة قد تغير طريقة التنقل.",
            extra:
                "قد تصبح وسائل النقل أكثر سرعة وأمانًا وأقل تأثيرًا على البيئة."
        },

        space: {
            icon: "🚀",
            title: "مستقبل الفضاء",
            description:
                "قد تصبح الرحلات الفضائية أكثر انتشارًا مع تطور التكنولوجيا.",
            extra:
                "يمكن أن تصبح القواعد البحثية على القمر والمريخ أكثر تطورًا."
        }

    };


    cards.forEach((card) => {

        const button =
            card.querySelector(".details-btn");

        button.addEventListener("click", () => {

            const type =
                card.getAttribute("data-type");

            const data =
                cardData[type];

            const selectedYear =
                getClosestYear(
                    Number(slider.value)
                );


            modalIcon.textContent =
                data.icon;

            modalYear.textContent =
                selectedYear;

            modalTitle.textContent =
                data.title;

            modalDescription.textContent =
                data.description;

            modalExtra.textContent =
                data.extra;


            modal.classList.add("show");

            document.body.style.overflow =
                "hidden";

        });

    });


    /* =========================
       إغلاق النافذة
    ========================= */

    closeModal.addEventListener("click", () => {

        modal.classList.remove("show");

        document.body.style.overflow =
            "";

    });


    modal.addEventListener("click", (event) => {

        if (event.target === modal) {

            modal.classList.remove("show");

            document.body.style.overflow =
                "";

        }

    });


    /* =========================
       زر ESC
    ========================= */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            modal.classList.remove("show");

            document.body.style.overflow =
                "";

        }

    });


    /* =========================
       Scroll Reveal
    ========================= */

    const revealElements =
        document.querySelectorAll(
            ".future-card, .detail-content, .about-content"
        );


    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    revealElements.forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);

    });


    /* =========================
       روابط القائمة
    ========================= */

    const navLinks =
        document.querySelectorAll(
            "nav ul li a"
        );

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.forEach((item) => {

                item.classList.remove("active");

            });

            link.classList.add("active");

        });

    });


    /* =========================
       تأثير تحريك النجوم
    ========================= */

    const stars =
        document.querySelector(".stars");

    window.addEventListener("scroll", () => {

        if (stars) {

            stars.style.transform =
                `translateY(${window.scrollY * -0.15}px)`;

        }

    });


    /* =========================
       تشغيل أولي
    ========================= */

    updateTimeMachine(slider.value);

});