function readData() {
    let data = JSON.parse(localStorage.getItem('myData'));
    // вартість обраних репетиторських послуг 
    var sumElement = document.getElementById('totalСost');
    sumElement.textContent = data.priceBook + " грн";
    // кількість обраних репетиторів
    var countElement = document.getElementById('selectedBooks');
    countElement.textContent = data.countBook;
}

function endCustom() {
    var Element = document.getElementById('container');
    Element.innerHTML = "<h1>ЗАМОВЛЕННЯ ПІДТВЕРДЖЕНО</h1> <h1>ДЯКУЄМО ЗА СПІВПРАЦЮ</h1>"

}