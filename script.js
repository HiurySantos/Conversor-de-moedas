const convertButton = document.querySelector('.convert-button');
const currencySelectToConvert = document.querySelector('.currency-select-to-convert');
const currencySelectToConverted = document.querySelector('.currency-select-to-converted');

function convertCurrency() {
    const inputCurrencyvalue = document.querySelector('.input-currency').value
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert')
    const currencyvalueConverted = document.querySelector('.currency-value')

    const dolarToday = 5.25
    const euroToday = 6.30
    const bitcoinToday = 250000.00
    const libraToday = 7.20


    if (currencySelectToConverted.value == "dolar") {
        currencyvalueConverted.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(inputCurrencyvalue / dolarToday)
    }

    if (currencySelectToConverted.value == "euro") {
        currencyvalueConverted.innerHTML = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(inputCurrencyvalue / euroToday)
    }

    if (currencySelectToConverted.value == "bitcoin") {
        currencyvalueConverted.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BTC' }).format(inputCurrencyvalue / bitcoinToday)
    }

    if (currencySelectToConverted.value == "libra") {
        currencyvalueConverted.innerHTML = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(inputCurrencyvalue / libraToday)
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(inputCurrencyvalue)

    console.log(currencyvalueConverted)
}


function changeCurrency() {
    const currencyName = document.getElementById('currency-name')
    const currencyImage = document.querySelector('.currency-img')

    if (currencySelectToConverted.value == "dolar") {
        currencyName.innerHTML = "Dólar"
        currencyImage.src = "assets/dolar.png"
    }
    if (currencySelectToConverted.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "assets/euro.png"
    }
    if (currencySelectToConverted.value == "libra") {
        currencyName.innerHTML = "Libra"
        currencyImage.src = "assets/libra.png"
    }
    if (currencySelectToConverted.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "assets/bitcoin.png"
    }
}


currencySelectToConverted.addEventListener('change', changeCurrency)

convertButton.addEventListener('click', convertCurrency);