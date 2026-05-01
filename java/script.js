// ملف الجافا سكريبت - فندق لوفينغ هومز

// 1. تفعيل زر الحجز الرئيسي
var myButton = document.getElementById('bookBtn');

if (myButton) {
    myButton.onclick = function() {
        alert("أهلاً بك! سيتم توجيهك الآن لصفحة الحجز.");
    };
}

// 2. تغيير بسيط في الهيدر عند التمرير
window.onscroll = function() {
    var header = document.querySelector('header');
    if (header) {
        if (window.pageYOffset > 50) {
            header.style.background = "#1a252f"; // لون أغمق
        } else {
            header.style.background = "#2c3e50"; // اللون الأصلي
        }
    }
};

// للتأكد أن الملف يعمل
console.log("Script Loaded");