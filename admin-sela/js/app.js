import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

console.log("APP JS LOADED");

// Маска телефона
const phoneInput = document.querySelector("input[name='phone']");

if (phoneInput) {
    phoneInput.addEventListener("input", () => {
        let value = phoneInput.value.replace(/\D/g, "");

        if (value.startsWith("8")) value = "7" + value.slice(1);

        let formatted = "+7 (";

        if (value.length > 1) formatted += value.substring(1, 4);
        if (value.length >= 4) formatted += ") " + value.substring(4, 7);
        if (value.length >= 7) formatted += "-" + value.substring(7, 9);
        if (value.length >= 9) formatted += "-" + value.substring(9, 11);

        phoneInput.value = formatted;
    });
}

// Отправка формы
const form = document.querySelector(".appeal-form");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const fio = form.querySelector("input[name='fio']").value;
        const phone = form.querySelector("input[name='phone']").value;
        const category = form.querySelector("select[name='category']").value;
        const text = form.querySelector("textarea[name='text']").value;

        try {
            await addDoc(collection(db, "appeals"), {
                fio,
                phone,
                category,
                text,
                date: new Date().toISOString(),
                status: "new"
            });

            alert("Обращение отправлено!");
            form.reset();

        } catch (error) {
            console.error("FIREBASE ERROR:", error);
            alert("Ошибка отправки. Смотри консоль.");
        }
    });
}
