function view(n) {
    let style = document.getElementById(n).style
    style.display = (style.display === 'block') ? 'none' : 'block'
    let arrow = document.getElementById(n).parentNode.style
    arrow.background = (style.display === 'none') ? 'url("../images/arrowright.png") no-repeat 0 3px' : 'url("../images/arrowdown.png") no-repeat 0 3px'
}

function checkTheme(){
    var elems = []
    elems.push(document.getElementById('ch1').getElementsByTagName('input'))
    elems.push(document.getElementById('ch2').getElementsByTagName('input'))
    elems.push(document.getElementById('ch3').getElementsByTagName('input'))
    elems.push(document.getElementById('ch4').getElementsByTagName('input'))
    elems.push(document.getElementById('ch5').getElementsByTagName('input'))
    var i = 0
    var count = 0
    for (i = 0; i < 5; i++) {
        if(elems[0][i].getAttributeNames().indexOf('checked') > -1){
            count++
        }

    }
    if (count === elems[0].length) {
        document.getElementsByClassName('chapters')[0].getElementsByTagName('input')[0].setAttribute('checked', 'checked')
    }
    else {
        document.getElementsByClassName('chapters')[0].getElementsByTagName('input')[0].removeAttribute('checked')
    }

    count = 0
    for (i = 0; i < 4; i++) {
        if(elems[1][i].getAttributeNames().indexOf('checked') > -1){
            count++
        }
        if (count === elems[1].length) {
            document.getElementsByClassName('chapters')[1].getElementsByTagName('input')[0].setAttribute('checked', 'checked')
        }
        else {
            document.getElementsByClassName('chapters')[1].getElementsByTagName('input')[0].removeAttribute('checked')
        }
    }

    count = 0
    for (i = 0; i < 5; i++) {
        if(elems[2][i].getAttributeNames().indexOf('checked') > -1){
            count++
        }
        if (count === elems[2].length) {
            document.getElementsByClassName('chapters')[2].getElementsByTagName('input')[0].setAttribute('checked', 'checked')
        }
        else {
            document.getElementsByClassName('chapters')[2].getElementsByTagName('input')[0].removeAttribute('checked')
        }
    }

    count = 0
    for (i = 0; i < 5; i++) {
        if(elems[3][i].getAttributeNames().indexOf('checked') > -1){
            count++
        }
        if (count === elems[3].length) {
            document.getElementsByClassName('chapters')[3].getElementsByTagName('input')[0].setAttribute('checked', 'checked')
        }
        else {
            document.getElementsByClassName('chapters')[3].getElementsByTagName('input')[0].removeAttribute('checked')
        }
    }

    count = 0
    for (i = 0; i < 4; i++) {
        if(elems[4][i].getAttributeNames().indexOf('checked') > -1){
            count++
        }
        if (count === elems[4].length) {
            document.getElementsByClassName('chapters')[4].getElementsByTagName('input')[0].setAttribute('checked', 'checked')
        }
        else {
            document.getElementsByClassName('chapters')[4].getElementsByTagName('input')[0].removeAttribute('checked')
        }
    }
}

function checkBox(id, n){
    var c = document.cookie.split('; ')
    c.sort()
    if (id === 'base') {
        var theme = document.getElementById(id)
        var cookie = c[0].substr(c[0].indexOf('=') + 1)
        if (theme.getAttributeNames().indexOf('checked') > -1) {
            cookie = 'false'
            theme.removeAttribute('checked')
        }
        else{
            cookie = 'true'
            theme.setAttribute('checked', 'checked')
        }
    }
    else {
        var theme = document.getElementById(id).getElementsByTagName('input')
        var ch = Number(id[2])
        c[ch] = c[ch].substr(c[ch].indexOf('=') + 1)
        var cookie = c[ch].split(',')
        if (theme[n].getAttributeNames().indexOf('checked') > -1) {
            cookie[n] = 'false'
            theme[n].removeAttribute('checked')
            checkTheme()
        } else {
            theme[n].setAttribute('checked', 'checked')
            cookie[n] = 'true'
            checkTheme()
        }
    }
    document.cookie = id + "=" + cookie + "; path=/PythonBook"
}

function checkLink(id, n) {
    var c = document.cookie.split('; ')
    c.sort()
    if (id === 'base') {
        var cookie = c[0].substr(c[0].indexOf('=') + 1)
        cookie = 'true'
    }
    else {
        var ch = Number(id[2])
        c[ch] = c[ch].substr(c[ch].indexOf('=') + 1)
        var cookie = c[ch].split(',')
        cookie[n] = 'true'
    }
    document.cookie = id + "=" + cookie + "; path=/PythonBook"
}