$(document).ready(function () {
    $('.text').textillate({
        loop: true,
        speed: 1500,
        sync: true,
        in: {
            effect: "bounceIn",
        },
        out: {
            effect: "bounceOut",
        }
    });

    $('.siri-message').textillate({
        loop: true,
        speed: 1500,
        sync: true,
        in: {
            effect: "fadeIn",
            sync: true
        },
        out: {
            effect: "fadeOutUp",
            sync: true
        }
    });

    var siriWave = new SiriWave({
        container: document.getElementById("siri-container"),
        width: 940,
        style: "ios9",
        amplitude: 1,
        speed: 1,
        height: 200,
        autostart: true,
        wavecolor: "#ff0000",
        waveOffset: 0,
        rippleEffect: true,
        rippleColor: "#ffffff",
    });

    $("#MicBtn").click(function () {
        if (typeof eel !== 'undefined' && typeof eel.playAssistantSound === 'function') {
            eel.playAssistantSound();
        }
        $("#Oval").attr("hidden", true);
        $("#SiriWave").attr("hidden", false);
    });
});