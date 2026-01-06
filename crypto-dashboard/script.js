const apiURL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let coinsData = [];
const tableBody = document.querySelector("#cryptoTable tbody");

// Render Table
function renderTable(data) {
  tableBody.innerHTML = "";
  data.forEach(coin => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${coin.image}" alt="${coin.name}"></td>
      <td>${coin.name}</td>
      <td>${coin.symbol.toUpperCase()}</td>
      <td>$${coin.current_price}</td>
      <td>$${coin.total_volume}</td>
      <td>${coin.market_cap_change_percentage_24h?.toFixed(2) ?? '0'}%</td>
    `;
    tableBody.appendChild(row);
  });
}

// Fetch data using async/await
async function fetchDataAsync() {
  try {
    const response = await fetch(apiURL);
    const data = await response.json();
    coinsData = data;
    renderTable(data);
  } catch (error) {
    console.error(error);
  }
}

// Fetch data using .then (optional)
// function fetchDataThen() {
//   fetch(apiURL)
//     .then(res => res.json())
//     .then(data => {
//       coinsData = data;
//       renderTable(data);
//     })
//     .catch(err => console.error(err));
// }

// Search
document.getElementById("searchBtn").addEventListener("click", () => {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const filtered = coinsData.filter(c => c.name.toLowerCase().includes(searchValue));
  renderTable(filtered);
});

// Sort by Market Cap
document.getElementById("sortMarketBtn").addEventListener("click", () => {
  const sorted = [...coinsData].sort((a, b) => b.market_cap - a.market_cap);
  renderTable(sorted);
});

// Sort by % Change
document.getElementById("sortChangeBtn").addEventListener("click", () => {
  const sorted = [...coinsData].sort((a, b) => b.market_cap_change_percentage_24h - a.market_cap_change_percentage_24h);
  renderTable(sorted);
});

// Initialize
fetchDataAsync();
