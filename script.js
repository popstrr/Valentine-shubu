function moveButton() {
    const x = Math.random() * (window.innerWidth - document.getElementById('noButton').offsetWidth);
    const y = Math.random() * (window.innerHeight - document.getElementById('noButton').offsetHeight);
    document.getElementById('noButton').style.left = `${x}px`;
    document.getElementById('noButton').style.top = `${y}px`;
}

function handleYes() {
    // Replace the URL below with your Formspree URL
    fetch("https://formspree.io/f/mzdardje", {
        method: "POST",
        body: JSON.stringify({ message: "She said YES!" }),
        headers: { 'Accept': 'application/json' }
    }).finally(() => {
        window.location.href = "yes.html";
    });
}