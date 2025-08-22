//definicion de selectores

const form = document.querySelector('#coin-form');
const coin = document.querySelector('#coin');
const crypto = document.querySelector('#crypto');
const amount = document.querySelector('#amount');
const coinInfo = document.querySelector("#coin-info");

form.addEventListener('submit', async e => {
    e.preventDefault();
    // Obtener los valores seleccionados correctamente
    const coinSelected = coin.value;
    const cryptoSelected = crypto.value;
    const amountValue = amount.value;

    try {
        coinInfo.innerHTML = `<div class="loader"></div>`;
        // Llamado a la API de CryptoCompare para obtener la información de la cotización
        const response = await fetch(`https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${cryptoSelected}&tsyms=${coinSelected}`);
        const data = await response.json();

        const price = data.DISPLAY[cryptoSelected][coinSelected].PRICE;
        const princeHigh = data.DISPLAY[cryptoSelected][coinSelected].HIGH24HOUR;
        const priceLow = data.DISPLAY[cryptoSelected][coinSelected].LOW24HOUR;
        const variation = data.DISPLAY[cryptoSelected][coinSelected].CHANGEPCT24HOUR;
        const priceNumber = data.RAW[cryptoSelected][coinSelected].PRICE;

        if (amountValue !== "") {
            const result = Number(amountValue) / priceNumber;
            coinInfo.innerHTML = `
                <p class="info"> El precio es: <span class="price">${price}</span></p>
                <p class="info"> El precio más alto es: <span class="price">${princeHigh}</span></p>
                <p class="info"> El precio más bajo es: <span class="price">${priceLow}</span></p>
                <p class="info"> Variación 24 horas: <span class="price">${variation}%</span></p>
                <p class="info"> Puedes comprar: <span class="price">${result.toFixed(4)} ${cryptoSelected}</span></p>
            `;
        } else {
            coinInfo.innerHTML = `
                <p class="info"> El precio es: <span class="price">${price}</span></p>
                <p class="info"> El precio más alto es: <span class="price">${princeHigh}</span></p>
                <p class="info"> El precio más bajo es: <span class="price">${priceLow}</span></p>
                <p class="info"> Variación 24 horas: <span class="price">${variation}%</span></p>
            `;
        }
    } catch (error) {
        console.log("error");
        coinInfo.innerHTML = `<p class="info error">No se pudo obtener la cotización. Intenta de nuevo.</p>`;
    }
});