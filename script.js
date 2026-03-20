(async () => {
    const res = await fetch(chrome.runtime.getURL("frases.json"));
    const frases = await res.json();
    // random frase
    const pick = frases[Math.floor(Math.random() * 1372) + 1]; // change to match json length
    // get frase info
    document.getElementById("frase").textContent = pick?.frase ?? "";
    document.getElementById("autor").textContent = pick?.autor ?? "";
})();
