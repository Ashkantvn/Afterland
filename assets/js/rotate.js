async function loadRotateWarning() {
    const response = await fetch('/pages/components/rotate-warning.html');
    const html = await response.text();

    document.body.insertAdjacentHTML('afterbegin', html);
}

loadRotateWarning();