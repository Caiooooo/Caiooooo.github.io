"use strict"

function loaduser() {
    // 收起侧边栏
    var handler = document.querySelector('.handler');
    var leftBox = document.querySelector('.left-box');

    if (handler && leftBox) {
        handler.addEventListener("click", function () {
            if (!this.classList.contains('close')) {
                leftBox.style.width = 0;
                handler.style.left = "5px";
                this.classList.add('close');
            } else {
                leftBox.style.width = 210 + 'px';
                handler.style.left = "215px";
                this.classList.remove('close');
            }
        });
    }

    //设置侧边栏信息
    var usernameElem = document.getElementById("userName");
    var userPhotoElem = document.getElementById("userPhoto");
    function getUserNameFromParam() {
        const url = window.location.search;
        const params = new URLSearchParams(url);
        return params.get('userName');
    }
    var userName = getUserNameFromParam();
    if (usernameElem && userName) {
        usernameElem.innerHTML = userName;
    }
    if (userPhotoElem && userName) {
        userPhotoElem.src = '/img/userAvatar/' + userName + '.jpg';
    }
}
// 根据当前页面路径获取正确的前缀
function getPathPrefix() {
    var path = window.location.pathname;
    return path.includes('/tools/') ? "../" : "";
}

function getUserNameParam() {
    const url = window.location.search;
    const params = new URLSearchParams(url);
    const userName = params.get('userName');
    return userName ? ('?userName=' + encodeURIComponent(userName)) : '';
}

// jumpJs
function jumpToHo() {
    window.location.href = getPathPrefix() + "index.html" + getUserNameParam();
}
function jumpToDe() {
    window.location.href = getPathPrefix() + "designIdea.html" + getUserNameParam();
}
function jumpToAr() {
    window.location.href = getPathPrefix() + "projects.html" + getUserNameParam();
}
function jumpToPh() {
    window.location.href = getPathPrefix() + "photoIdea.html" + getUserNameParam();
}
function jumpToCr() {
    window.location.href = getPathPrefix() + "createIdea.html" + getUserNameParam();
}
function jumpToAb() {
    window.location.href = getPathPrefix() + "buttonwood.html" + getUserNameParam();
}

function jumpToTools() {
    window.location.href = getPathPrefix() + "tools.html" + getUserNameParam();
}

function jumpToIn() {
    window.location.href = getPathPrefix() + "index.html" + getUserNameParam();
}
