// Масив об'єктів з інформацією про зображення
const images = [
    {
        fileName: 'image/book/book1.png',
        title: 'Репетитор з математики',
        author: 'КАТЕРИНА-студентка вузу',
        tip: '«послуги репетитора математики для учнів 5-7 класів»',
        price: '250' 
    },
     {
        fileName: 'image/book/book2.png',
     title: 'Репетитор з математики, інформатики',
      author: 'МИКОЛА-викладач університету,кандидат наук',
    tip: '«послуги репетитора математики, інформатики для студентів»',
      price: '500'
    },
    {
        fileName: 'image/book/book3.png',
        title: 'Репетитор з математики, фізики',
        author: 'ЮРІЙ -кандидат фізико-математичних наук',
        tip: '«послуги репетитора математики, інформатики для студентів»',
        price: '400'
    },
    {
        fileName: 'image/book/book4.png',
       title: 'Репетитор з хімії',
        author: 'ОЛЕКСАНДР-вчитель',
        tip: '«послуги репетитора хімії для старших класів»',
        price: '350'
    },
    {
        fileName: 'image/book/book5.png',
        title: 'Репетитор з біології',
        author: 'АЛЛА-вчитель',
        tip: '«послуги репетитора біології для старших класів»',
        price: '250'
    },
    {
        fileName: 'image/book/book6.png',
        title: 'Репетитор з хімії',
        author: 'ОКСАНА-вчитель',
        tip: '«послуги репетитора хімії для старших класів»',
        price: '450'
    },
    {
        fileName: 'image/book/book7.png',
        title: 'Репетитор з хімії',
        author: 'ОЛЕКСАНДРА-вчитель',
        tip: '«послуги репетитора хімії для старших класів»',
        price: '350'
    },
    {
        fileName: 'image/book/book8.png',
        title: 'Репетитор з інформатики',
        author: 'ВІКТОРІЯ-вчитель',
        tip: '«послуги репетитора інформатики для старших класів»',
        price: '250'
    },
    {
        fileName: 'image/book/book9.png',
        title: 'Репетитор з історії',
        author: 'ДАРИНА-викладачка',
        tip: '«послуги репетитора історії для старших класів»',
        price: '350'
    },
    {
        fileName: 'image/book/book10.png',
        title: 'Репетитор з фізики',
        author: 'ОЛЕКСАНДР-вчитель',
        tip: '«послуги репетитора фізики для старших класів»',
        price: '250'
    },
    {
        fileName: 'image/book/book11.png',
        title: 'Репетитор з психології',
        author: 'ОЛЕСЯ-вчитель',
        tip: '«послуги репетитора психології для вузів»',
        price: '400'
    },
    {
        fileName: 'image/book/book12.png',
        title: 'Репетитор з біології',
        author: 'НІНА-домогосподарка',
        tip: '«послуги репетитора біології, хімії для старших класів»',
        price: '250'
    },
    {
        fileName: 'image/book/book13.png',
       title: 'Репетитор з хімії',
        author: 'ОКСАНА-вчитель молодших класів',
        tip: '«послуги репетитора хімії для старших класів»',
        price: '250'
    },
    {
        fileName: 'image/book/book14.png',
       title: 'Репетитор з хімії',
        author: 'ОЛЕКСАНДРА-вчитель',
        tip: '«послуги репетитора хімії для вузів»',
        price: '350'
    },
    {
        fileName: 'image/book/book15.png',
        title: 'Репетитор з хімії',
        author: 'ОЛЕКСАНДР-вчитель',
        tip: '«послуги репетитора хімії для старших класів»',
        price: '250'
    },
     {
        fileName: 'image/book/book16.png',
        title: 'Репетитор з фізики',
        author: 'МИКОЛА-вчитель',
        tip: '«послуги репетитора фізики для вузів»',
        price: '350'
    },
     {
        fileName: 'image/book/book17.png',
        title: 'Репетитор з правознавства',
        author: 'ОЛЕКСАНДР-підприємець, юрист',
        tip: '«послуги репетитора правознавства для старших класів»',
        price: '400'
    },
     {
        fileName: 'image/book/book18.png',
        title: 'Репетитор з хімії',
        author: 'КСЕНІЯ -вихователь',
        tip: '«послуги репетитора хімії для старших класів»',
        price: '250'
    },
     {
        fileName: 'image/book/book19.png',
        title: 'Репетитор з української літератури',
        author: 'ОЛЕКСАНДР-аспірант',
        tip: '«послуги репетитора української літератури для старших класів»',
        price: '450'
    },
     {
        fileName: 'image/book/book20.png',
        title: 'Репетитор з англійської мови',
        author: 'ІВАН-фрілансер',
        tip: '«послуги репетитора англійської мови для старших класів»',
        price: '350'
    }
    
]; // поки що 20 репетиторів

var checkBooks = new Array(images.length).fill(0);

function viewBooks(allBooks) {
    // Всього книг
    var countAllElement = document.getElementById('allBooks');
    countAllElement.textContent = images.length;
    // Отримуємо контейнер для зображень з HTML
    const imageContainer = document.getElementById('content');
    imageContainer.innerHTML = "";

    // Циклічно додаємо кожне зображення до сторінки
    var nBook = 0;
    images.forEach(image => {
        nBook++;
        if (allBooks || (!allBooks && checkBooks[nBook - 1] == 1)) {
            // Створюємо новий елемент <div> divTmp
            const divTmp = document.createElement('div');
            divTmp.id = 'book';

            // Створюємо новий елемент <img>
            const img = document.createElement('img');
            // Встановлюємо властивості для зображення
            img.id = 'pic' + nBook;
            img.src = image.fileName;
            img.alt = image.title;
            img.height = '200';
            img.width = '140'
            // Додаємо зображення img до контейнера divTmp
            divTmp.appendChild(img);

            // Створюємо новий елемент <p> pText
            const pText = document.createElement('p');
            // Встановлюємо властивості для pText
            pText.id = 'text';
            pText.innerHTML = image.title + "<br>" + image.author;
            pText.setAttribute('data-tooltip', image.tip);
            // Додаємо pText до контейнера divTmp
            divTmp.appendChild(pText);

            // Створюємо новий елемент <checkbox> checkBox

            const checkBox = document.createElement('input');
            checkBox.type = 'checkbox';
            checkBox.id = 'num' + nBook;
            checkBox.setAttribute('value', image.price);
            //if (checkBooks[idBook - 1] == 1) checkBox.checked = true; else checkBox.checked = false; 
            checkBox.checked = checkBooks[nBook - 1] == 1 ? true : false;
            checkBox.setAttribute('onchange', "updateSum(this)");
            // Додаємо checkBox  до контейнера divTmp
            divTmp.appendChild(checkBox);

            // Створюємо новий елемент <label> labelPrice
            const labelPrice = document.createElement('label');
            labelPrice.setAttribute('for', 'num' + nBook);
            labelPrice.innerHTML = ' ' + image.price + ' грн';
            // Додаємо checkBox  до контейнера divTmp
            divTmp.appendChild(labelPrice);
            //divTmp.appendChild(br);

            // Додаємо div із зображенням до контейнера imageContainer
            imageContainer.appendChild(divTmp);
        }

    });
}


function updateSum(checkbox) {
    // вартість обраних репетитоів
    var sumElement = document.getElementById('totalСost');
    var grn = sumElement.textContent;
    grn = grn.substring(0, grn.length - 4);
    var currentSum = parseFloat(grn);
    var value = parseFloat(checkbox.value);
    var idBook = parseInt(checkbox.id.substring(3));


    // кількість обраних репетитоів
    var countElement = document.getElementById('selectedBooks');
    var currentCount = parseInt(countElement.textContent);


    if (checkbox.checked) {
        currentSum += value;
        currentCount++;
        checkBooks[idBook - 1] = 1;
        if (currentCount == 1) {
            addFrame();
        }

    } else {
        currentSum -= value;
        currentCount--;
        checkBooks[idBook - 1] = 0;
        if (currentCount == 0) {
            removeFrame();
        }

    }

    sumElement.textContent = currentSum.toFixed(2) + ' грн';
    countElement.textContent = currentCount;

}

// прокрутити сторінку так, щоб знайдений елемент був видимим у вікні браузера.
function viewText() {
    var inputText = document.getElementById("searchField").value.toLowerCase();
    var i;
    var f = false;
    var t;
    var a;
    for (i = 0; i < images.length; i++) {
        t = images[i].title.toLowerCase();
        a = images[i].author.toLowerCase();
        if (t.includes(inputText) || a.includes(inputText)) {
            {
                f = true;
                break; // Вийти з циклу
            }
        }
    }

    if (f) {
        // Пошук елемента, що містить знайдений текст
        let foundElement = document.getElementById("pic" + (i + 1));

        // Прокрутити сторінку так, щоб елемент був видимим
        foundElement.scrollIntoView();
    }
}

function noCheck() {
    var sumElement = document.getElementById('totalСost');
    var countElement = document.getElementById('selectedBooks');

    sumElement.textContent = '0 грн';
    countElement.textContent = '0';

    // Отримання усіх чекбоксів на сторінці
    let checkboxes = document.querySelectorAll('input[type="checkbox"]');

    // Перевірка кожного чекбокса та зняття позначки
    checkboxes.forEach(function (checkbox) {
        checkbox.checked = false; // Зняття позначки з кожного чекбокса
    });
    checkBooks.fill(0);
    removeFrame();
}

function customBooks() {
    // кількість обраних репетитоів
    var countElement = document.getElementById('selectedBooks');
    var currentCount = parseInt(countElement.textContent);
    if (currentCount == 0) {
        alert("Жодного репетитора не обрано!!!");
    }
    else {
        // вартість обраних репетитоів
        var sumElement = document.getElementById('totalСost');
        var grn = sumElement.textContent;
        grn = grn.substring(0, grn.length - 4);

        // кількість обраних репетитоів
        var countElement = document.getElementById('selectedBooks');
        var currentCount = parseInt(countElement.textContent);

        let data = { priceBook: grn, countBook: currentCount };
        localStorage.setItem('myData', JSON.stringify(data));
        let url = 'form.html';
        window.open(url, '_blank');
    }

}

function addFrame() {
    var imageshop = document.getElementById("shopcart");
    imageshop.classList.add("image-frame");
}

function removeFrame() {
    var imageshop = document.getElementById("shopcart");
    imageshop.classList.remove("image-frame");

}
