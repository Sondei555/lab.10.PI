$(document).ready(function() {
    
    // ===================================================
    // ЗАВДАННЯ 1 & 2: Модифікація тексту, Приховування/Показ, Hover
    // ===================================================
    
    // Зберігаємо посилання на елемент
    var $text = $('#hide_text'); 
    $text.hide(); // 1. Приховуємо одразу (Завдання 1)
    
    // 2.1. Модифікація тексту в абзацах (Завдання 2)
    $("p:first").text("DOM first! (Текст змінено)."); 
    jQuery("p:last").text("DOM last! (Текст змінено).");   

    // Обробник кліку на кнопку (Завдання 1)
    $('.button').click(function(e) {
        e.preventDefault();
        $text.show(200); // 1.2. Показуємо з анімацією 200мс
    }); 
    
    // 2.2. Додавання стилю при наведенні миші (hover, addClass, removeClass)
    $('#hide_text').hover(
        function() { // mouseover
            $(this).addClass("hover-style"); 
        },
        function() { // mouseout
            $(this).removeClass("hover-style"); 
        }
    );

    // ===================================================
    // ЗАВДАННЯ 3: Обробка подій та Форма
    // ===================================================

    // 3.1. Клік/Подвійний клік (bind: click, dblclick, addClass, removeClass)
    $("#target_click_div").bind("click", function() {
        $(this).addClass("special-style");
    });

    $("#target_click_div").bind("dblclick", function() {
        $(this).removeClass("special-style");
    });

    // 3.2. Кнопки з повідомленнями (bind: click, dblclick, alert)
    $("#single_click_btn").bind("click", function() {
        alert("Одинарний клік");
    });

    $("#double_click_btn").bind("dblclick", function() {
        alert("Подвійний клік");
    });

    // 3.3. Зображення (click, mouseout, mouseover)
    $("#toggle_image_link").click(function(e) {
        e.preventDefault();
        $("#image_target").show(400); // Показати
    });
    
    $("#image_target").click(function() {
        $(this).hide(400); // Приховати при кліку
    });

    $("#image_target").mouseover(function() {
        // Спливаюче вікно з підписом (alt)
        alert($(this).attr("alt"));
    });

    // 3.4. Перевірка форми (submit)
    $("#validation_form").submit(function() {
        var inputValue = $("#input_correct").val(); 

        if (inputValue === "correct") {
            // Якщо коректно, дозволяємо надсилання (спрацює alert з action)
            return true; 
        }

        // Якщо неправильно, виводимо помилку
        $(this).find("span").text("Неправильно!").show().fadeOut(1000); 
        return false; // Блокуємо надсилання
    });
});