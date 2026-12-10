function updateClock() {

    let now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString();

}

setInterval(updateClock, 1000);

updateClock();


// Print functionality

function printPage() {

    window.print();

}


// jQuery effects

$(document).ready(function() {

    // Fade in animation

    $(".container, .hero-content").hide();

    $(".container, .hero-content").fadeIn(1000);


    // Navigation hover effect

    $("nav a").hover(

        function() {
            $(this).css("color", "#00e0ff");
        },

        function() {
            $(this).css("color", "white");
        }

    );


    // Table row hover effect

    $("table tr").hover(

        function() {
            $(this).css("background-color", "#d6edff");
        },

        function() {
            $(this).css("background-color", "");
        }

    );

});