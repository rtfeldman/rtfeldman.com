document.querySelectorAll(".youtube-preview").forEach((preview) => {
    preview.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const player = document.createElement("iframe");
        player.src = "https://www.youtube-nocookie.com/embed/" + preview.dataset.videoId + "?autoplay=1";
        player.title = preview.querySelector("img").alt;
        player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        player.allowFullscreen = true;
        player.referrerPolicy = "strict-origin-when-cross-origin";
        preview.replaceWith(player);
        player.focus();
    });
});
