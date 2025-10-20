document.addEventListener('DOMContentLoaded', function() {
    const envelope = document.getElementById('envelope');
    const btnOpen = document.getElementById('open');
    const btnReset = document.getElementById('reset');

    envelope.addEventListener('click', function() {
        open();
    });

    btnOpen.addEventListener('click', function() {
        open();
    });

    btnReset.addEventListener('click', function() {
        close();
    });

    function open() {
        envelope.classList.add('open');
        envelope.classList.remove('close');
    }

    function close() {
        envelope.classList.add('close');
        envelope.classList.remove('open');
    }
});