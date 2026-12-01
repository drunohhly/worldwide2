// Загружаем данные о программе и её участниках.
fetch("../programm/programm.json")
  .then((response) => response.json())
  .then(({ program, people }) => {
    // Название программы — в заголовок вкладки браузера и в заголовок страницы.
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    // textContent вставляет именно текст, а не HTML — это безопасно.
    document.querySelector("#program-description").textContent =
      program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;

    // Для каждого участника строим HTML-карточку, склеиваем и вставляем в контейнер.
    document.querySelector("#people-list").innerHTML = people
      .map(
        (person) => `
        <div class="card">
          <div style="width: min-content; margin-left: 60px; height: 100%; flex-wrap: wrap">
            <img src="${person.photo}" alt="${person.alt}" style="width: 150px; height: 150px">
            <div>
              <p>${person.role}</p>
              <h4>${person.name}</h4>
              <p>${person.note}</p>
              <a href="mailto:${person.email}">${person.email}</a>
              ${person.role === "Студент программы"
            ? `
              <a href="${person.kr1Url}" target="_blank"><br>Контрольная 1</a>
              <a href="${person.kr2Url}" target="_blank"><br>Контрольная 2</a>
              `
            : `
              <a href="${person.siteUrl}" target="_blank"><br>Ссылка на сайт</a>`
          }
              
            </div>
          </div>
        </div>
      `,
      )
      .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch((error) =>
    console.error("Не удалось загрузить данные программы:", error),
  );
