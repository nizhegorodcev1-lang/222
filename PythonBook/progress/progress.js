var c = document.cookie.split('; ')
c.sort()


for (var i = 1; i < c.length; i++){
    c[i] = c[i].substr(c[i].indexOf('=')+1)
    c[i] = c[i].split(',')
    var count = 0
    for (var j = 0; j < c[i].length; j++){
        if (c[i][j] === 'true'){
            count++
        }
    }
    document.getElementById('ch' + i).setAttribute('style', 'height:' + count * 100 / c[i].length + '%')
    var elem = document.createElement('span')
    elem.innerHTML = count * 100 / c[i].length + '%'
    document.getElementById('ch' + i).parentElement.parentElement.insertBefore(elem, document.getElementsByClassName('loadbar')[i-1])
}


