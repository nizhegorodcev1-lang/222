var cooks = document.cookie
var c = document.cookie.split('; ')
c.sort()

var i = 0

for (i = 0; i < c.length; i++){
    c[i] = c[i].substr(c[i].indexOf('=')+1)
}

if (cooks.indexOf('base') > -1) {
    if (c[0] === 'true') {
        document.getElementById('base').setAttribute('checked', 'checked')
    }
}
else {
    document.cookie = "base=false; path=/PythonBook"
}

if (cooks.indexOf('ch1') > -1){
    var elems = document.getElementById('ch1').getElementsByTagName('input')
    var cookie = c[1].split(',')
    for (i = 0; i < cookie.length; i++){
        if(cookie[i] === 'true'){
            elems.item(i).setAttribute('checked','checked')
        }
    }
}
else {
    var ch1 = [false, false, false, false, false]
    document.cookie = "ch1=" + ch1 + "; path=/PythonBook"
}

if (cooks.indexOf('ch2') > -1){
    var elems = document.getElementById('ch2').getElementsByTagName('input')
    var cookie = c[2].split(',')
    for (i = 0; i < cookie.length; i++){
        if(cookie[i] === 'true'){
            elems.item(i).setAttribute('checked','checked')
        }
    }
}
else {
    var ch2 = [false, false, false, false]
    document.cookie = "ch2=" + ch2 + "; path=/PythonBook"
}

if (cooks.indexOf('ch3') > -1){
    var elems = document.getElementById('ch3').getElementsByTagName('input')
    var cookie = c[3].split(',')
    for (i = 0; i < cookie.length; i++){
        if(cookie[i] === 'true'){
            elems.item(i).setAttribute('checked','checked')
        }
    }
}
else {
    var ch3 = [false, false, false, false, false]
    document.cookie = "ch3=" + ch3 + "; path=/PythonBook"
}

if (cooks.indexOf('ch4') > -1){
    var elems = document.getElementById('ch4').getElementsByTagName('input')
    var cookie = c[4].split(',')
    for (i = 0; i < cookie.length; i++){
        if(cookie[i] === 'true'){
            elems.item(i).setAttribute('checked','checked')
        }
    }
}
else {
    var ch4 = [false, false, false, false, false]
    document.cookie = "ch4=" + ch4 + "; path=/PythonBook"
}

if (cooks.indexOf('ch5') > -1){
    var elems = document.getElementById('ch5').getElementsByTagName('input')
    var cookie = c[5].split(',')
    for (i = 0; i < cookie.length; i++){
        if(cookie[i] === 'true'){
            elems.item(i).setAttribute('checked','checked')
        }
    }

}
else {
    var ch5 = [false, false, false, false]
    document.cookie = "ch5=" + ch5 + "; path=/PythonBook"
}