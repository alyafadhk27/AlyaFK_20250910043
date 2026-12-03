$(document).ready(function() {
    // Menampilkan foto ke dalam modal
    $('.gallery img').click(function() {
        var src = $(this).attr('src');
        $('#modalImage').attr('src', src);
        $('#myModal').fadeIn();
    });
    // Menutup modal melalui tombol Close
    $('.close').click(function() {
        $('#myModal').fadeOut();
    });
    // Menutup modal ketika area luar diklik
    $('#myModal').click(function(event) {
        if (event.target === this) {
            $('#myModal').fadeOut();
        }
    });
});