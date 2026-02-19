let selectedCoin = "";
// Function to search coin
function searchCoin() {
    const coin = document.getElementById("coinInput").value.trim().toLowerCase();
    if (coin === "") {
        alert("Please enter a cryptocurrency name.");
        return;
    }
    selectedCoin = coin;
    fetchPrice(coin);
}
// Fetch price from API
async function fetchPrice(coin) {
    try {
        const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=inr&include_24hr_change=true`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("API error");
        }
        const data = await response.json();

        if (!data[coin]) {
            document.getElementById("result").innerHTML =
                "<p>❌ Cryptocurrency not found.</p>";
            return;
        }
        const price = data[coin].inr;
        const change = data[coin].inr_24h_change;
        const changeClass = change >= 0 ? "positive" : "negative";
        document.getElementById("result").innerHTML = `
            <div class="coin-name">${coin.toUpperCase()}</div>
            <div class="price">Price: ₹${price.toLocaleString()}</div>
            <div class="${changeClass}">
                24h Change: ${change.toFixed(2)}%
            </div>
        `;
    } catch (error) {
        document.getElementById("result").innerHTML =
            "<p>⚠ Error fetching data. Try again later.</p>";
    }
}
// Auto refresh every 20 seconds
setInterval(() => {
    if (selectedCoin !== "") {
        fetchPrice(selectedCoin);
    }
}, 20000);