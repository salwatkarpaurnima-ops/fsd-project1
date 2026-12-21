document.getElementById("load-btn").addEventListener("click", async () => {
  const list = document.getElementById("tx-list");
  list.innerHTML = "<li class='muted'>Loading...</li>";

  try {
    const response = await fetch("fixtures/accounts.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();

    document.getElementById("holder").textContent = data.accountHolder;
    document.getElementById("acc-no").textContent = data.accountNumber;
    document.getElementById("balance").textContent = `${data.currency} ${data.balance.toFixed(2)}`;

    list.innerHTML = "";
    data.recentTransactions.forEach((tx) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${tx.merchant} (${tx.date})</span><strong>${tx.amount.toFixed(2)}</strong>`;
      list.appendChild(li);
    });
  } catch (err) {
    list.innerHTML = `<li style="color:#dc2626;">Error loading data: ${err.message}</li>`;
  }
});
