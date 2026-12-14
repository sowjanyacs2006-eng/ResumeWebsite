// JavaScript function to print resume

function printPage() {
    window.print();
}

// jQuery function to show and hide details

$(document).ready(function() {

    $("#toggleInfo").click(function() {

        $("#extraInfo").toggle();

    });

});