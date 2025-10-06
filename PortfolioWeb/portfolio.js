var tablinks = document.querySelector('.tab-links')
var tabContent = document.querySelector('.tab-contents')

function opentab(tabname) {
    // tablinks and tabcontents should be NodeLists, not single elements
    var tablinks = document.querySelectorAll('.tab-links');
    var tabcontents = document.querySelectorAll('.tab-contents');

    tablinks.forEach(function(tablink) {
        tablink.classList.remove("active-link");
    });
    tabcontents.forEach(function(tabcontent) {
        tabcontent.classList.remove('active-tab');
    });
    event.currentTarget.classList.add('active-link')
    document.getElementById(tabname).classList.add("active-tab")

    function showmenu() {
    document.getElementById('nav-menu').classList.add('active');
}
function closemenu() {
    document.getElementById('nav-menu').classList.remove('active');
}

}

