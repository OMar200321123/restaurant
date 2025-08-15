let IconMenu = document.querySelector("#openMenu");
let menu = document.querySelector(".menu");
let closeResrv = document.querySelector("#closeResrv");
let btnResrv = document.querySelectorAll(".btnresrv");
let reservation = document.querySelector("#reservation");

// تفعيل القائمة الجانبية عند الضغط على أيقونة القائمة
IconMenu.onclick = () => {
   IconMenu.classList.toggle('fa-times');
   menu.classList.toggle('active');
}

// تغيير الخلفية عند التمرير
let header = document.querySelector("#header");
window.onscroll = function () {
   if(this.scrollY >= 200){
      header.classList.add("addbg");
   }else{
      header.classList.remove("addbg");
   }
}

// إغلاق نافذة الحجز عند الضغط على زر الإغلاق
closeResrv.onclick = () => {
   reservation.classList.remove('active');
}

// فتح نافذة الحجز عند الضغط على أي زر من الأزرار التي تحمل الكلاس "btnresrv"
btnResrv.forEach(boxa => {
   boxa.onclick = () => {
      reservation.classList.add('active');
   }
});

// تفعيل سوبر سلايدر (swiper) للصفحة الرئيسية
var swiper = new Swiper(".home-slider", {
   spaceBetween: 0,
   centeredSlides: true,
   autoplay: {
     delay: 5000,
     disableOnInteraction: false,
   },
   pagination: {
     el: ".swiper-pagination",
     clickable: true,
   },
   navigation: {
     nextEl: ".swiper-button-next",
     prevEl: ".swiper-button-prev",
   },
   loop: true,
 });

// تفعيل سوبر سلايدر (swiper) لصفحة الضيوف
var swiper = new Swiper(".swiper-gst-bk", {
   slidesPerView: 3,
   spaceBetween: 30,
   autoplay: {
     delay: 5000,
     disableOnInteraction: false,
   },
   pagination: {
     el: ".swiper-pagination",
     clickable: true,
     dynamicBullets: true,
   },
   loop: true,
   grabCursor: 'true',
   breakpoints: {
      0: {
         slidesPerView: 1,
      },
      650: {
         slidesPerView: 2,
      },
      950: {
         slidesPerView: 3,
      }, 
   }
});

// إضافة وظيفة لإرسال البيانات من نموذج الحجز
let reservationForm = document.querySelector("form");

reservationForm.addEventListener('submit', (e) => {
   e.preventDefault(); // منع إرسال النموذج بالطريقة التقليدية

   const formData = new FormData(reservationForm); // جمع بيانات النموذج

   // هنا يمكن إرسال البيانات باستخدام AJAX أو Fetch API
   fetch('/submit-reservation', {
       method: 'POST',
       body: formData
   })
   .then(response => response.json())
   .then(data => {
       console.log(data);
       alert('تم الحجز بنجاح!');
       reservation.classList.remove('active'); // إغلاق نافذة الحجز بعد الحجز الناجح
   })
   .catch(error => {
       console.error('حدث خطأ:', error);
       alert('فشل في إرسال الحجز، حاول مرة أخرى.');
   });
});
