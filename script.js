const API_URL = "http://localhost:5000/api/expenses";
const expense_list = document.getElementById("expenseList");
const expense_form = document.getElementById("expenseForm");
const ctx = document.getElementById("chart");

let chart;

document.addEventListener("DOMContentLoaded", loadExpenses);

async function loadExpenses() {
  const res = await fetch(API_URL);
  const data = await res.json();

  expense_list.innerHTML = "";
  const category_totals = {};

  data.forEach(exp => {
    const li = document.createElement("li");
    li.innerHTML = `${exp.title}   - Rs ${exp.amount} (${exp.category})
      <button class="delete" onclick="deleteExpense(${exp.id})">X</button>`;
    expense_list.appendChild(li);

    category_totals[exp.category] = (category_totals[exp.category] || 0) + parseFloat(exp.amount);
  });

  displayChart(category_totals);
}
expense_form.addEventListener("submit", async e => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, amount, category })
  });

  expense_form.reset();
  loadExpenses();
});
async function deleteExpense(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadExpenses();
}
function displayChart(data) {
  const labels = Object.keys(data);
  const values = Object.values(data);

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels,
      datasets: [{
        label: "Expense Summary",
        data: values,
        backgroundColor: ["#ff7675","#74b9ff","#55efc4","#ffeaa7","#a29bfe","#d87698ff","#e2e055"]
      }]
    }
  });
}
