// Загружаем данные о товарах из файла photos.json.
fetch("../kazan/photos.json")
  // Преобразуем полученный ответ сервера из JSON в JavaScript-массив.
  .then((response) => response.json())
  // После загрузки данных создаём HTML-карточки товаров.
  .then((data) => {
    // Находим список на странице photos.html, в который нужно добавить товары.
    // Это <ul id="node_for_insert">; присваивая innerHTML, мы заменяем его содержимое
    // на HTML-строку, которую соберёт цепочка методов ниже.
    document.querySelector("#node_for_insert").innerHTML = data
      // Преобразуем каждый товар в HTML-разметку (метод map() вызывает функцию для каждого элемента массива).
      .map(
        (product) => `
        <li>
          <img src="${product.img}" alt="${product.title}">
          <div> 
          <h6>${product.title}</h6>
          <p style="font-size: 1em;">${product.description}</p>
            <input type="hidden" name="vendor_code" value="${product.vendor_code}">
            <p>Оценить фотографию по 10-балльной шкале: 
              <input type="number" name="оценка" value="0" min="0" max="10">
            </p>
          </div>
        </li>
      `,
      )
      // Объединяем HTML-код всех карточек в одну строку.
      .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch((error) => console.error("Не удалось загрузить фотографии:", error));
