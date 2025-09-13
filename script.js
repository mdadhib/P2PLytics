document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('profitForm');
    const resultsDiv = document.getElementById('results');
    const expensesContainer = document.getElementById('expenses-container');
    const addExpenseBtn = document.getElementById('add-expense');

    // Add new expense field on "+" click
    addExpenseBtn.addEventListener('click', function () {
        const expenseDiv = document.createElement('div');
        expenseDiv.className = 'expense-field';
        expenseDiv.innerHTML = `
            <label>Expenses :</label>
            <input type="number" class="expense-input" name="exp"><br><br>
        `;
        expensesContainer.appendChild(expenseDiv);
    });



    function updateUsdtSummary() {
        const usdt_inr = Number(document.getElementById('usdt_inr').value) || 0;
        const kucoin = Number(document.getElementById('kucoin').value) || 0;
        const binance = Number(document.getElementById('binance').value) || 0;
        const bitget = Number(document.getElementById('bitget').value) || 0;
        const bybit = Number(document.getElementById('bybit').value) || 0;
        const totalUsdt = kucoin + binance + bitget + bybit;
        const usdtInr = totalUsdt * usdt_inr;
        document.getElementById('usdt-summary').innerHTML =
            `Total USDT: ${totalUsdt.toFixed(2)} &nbsp; | &nbsp; Equivalent INR: ${usdtInr.toFixed(2)}`;
    }
    
    // Update summary when any USDT field or price changes
    ['usdt_inr', 'kucoin', 'binance', 'bitget', 'bybit'].forEach(id => {
        document.getElementById(id).addEventListener('input', updateUsdtSummary);
    });
    
    // Initial summary
    updateUsdtSummary();

    // Format number as per Indian system
    function formatIndianNumber(num) {
        num = num.toString().replace(/,/g, '');
        let x = num.split('.');
        let lastThree = x[0].substring(x[0].length - 3);
        let otherNumbers = x[0].substring(0, x[0].length - 3);
        if (otherNumbers !== '') lastThree = ',' + lastThree;
        let formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
        if (x.length > 1) formatted += '.' + x[1];
        return formatted;
}

    // Handle form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get all form values
        const prev_amt = Number(form.prev_amt.value) || 0;
        const usdt_inr = Number(form.usdt_inr.value) || 0;
        const kucoin = Number(form.kucoin.value) || 0;
        const binance = Number(form.binance.value) || 0;
        const bitget = Number(form.bitget.value) || 0;
        const bybit = Number(form.bybit.value) || 0;

        const sbi_sb = Number(form.sbi_sb.value) || 0;
        const sbi_ca = Number(form.sbi_ca.value) || 0;
        const cbin = Number(form.cbin.value) || 0;
        const uboi = Number(form.uboi.value) || 0;
        const maha = Number(form.maha.value) || 0;
        const csbk = Number(form.csbk.value) || 0;
        const mkm_fdrl = Number(form.mkm_fdrl.value) || 0;
        const j_fdrl = Number(form.j_fdrl.value) || 0;
        const hcsh = Number(form.hcsh.value) || 0;
        const misc = Number(form.misc.value) || 0;
        const misc_note = form.misc_note.value || '';
        const exp_dtls = form.exp_dtls.value || '';

        // Sum all expenses
        const expenseInputs = form.querySelectorAll('.expense-input');
        let totalExpenses = 0;
        expenseInputs.forEach(input => {
            totalExpenses += Number(input.value) || 0;
        });

        // USDT total and INR value
        const totalUsdt = kucoin + binance + bitget + bybit;
        const usdtInr = totalUsdt * usdt_inr;

        // Cash total
        const totalCash = sbi_sb + sbi_ca + cbin + uboi + maha + csbk + mkm_fdrl + j_fdrl + hcsh + misc;

        // Total amount
        const totalAmount = usdtInr + totalCash;

        // Profit calculation
        const profit = totalAmount - prev_amt + totalExpenses;

        const now = new Date(); 
        const dateTime = now.toLocaleString('en-GB'); // Format: dd/mm/yyyy, HH:mm:ss


        // Results output
        resultsDiv.innerHTML = `
          <p><strong>Date & Time &nbsp</strong> ${dateTime}</p>
          <p><strong>Total USDT &nbsp</strong> ${totalUsdt.toFixed(2)} (${usdtInr.toFixed(2)} INR)</p>
          <p><strong>Total Cash &nbsp</strong> ${totalCash.toFixed(2)}</p>
          <p><strong>Hand Cash &nbsp</strong> ${hcsh.toFixed(2)}</p>
          <p><strong>Total Amount &nbsp</strong> ${totalAmount.toFixed(2)}</p>
          <p><strong>Expenses &nbsp</strong> ${totalExpenses.toFixed(2)}</p>
          <p id="profit"><strong>Profit &nbsp</strong> ${profit.toFixed(2)}</p>
          `;

        // Enable copy button
        document.getElementById('copyBtn').disabled = false;

        const scriptURL = "https://script.google.com/macros/s/AKfycby86Kz7a2y3hVej-rQy-uWdCUazfRVdd_0Ab2CauUPd1w-4srj4qAEHpn4b60DwIJ3jfg/exec"; // replace with your script URL
        const data = {
          timestamp: dateTime,
          prev_amt: prev_amt,
          usdt_inr: usdt_inr,
          kucoin: kucoin,
          binance: binance,
          bitget: bitget,
          bybit: bybit,
          sbi_sb: sbi_sb,
          sbi_ca: sbi_ca,
          cbin: cbin,
          uboi: uboi,
          maha: maha,
          csbk: csbk,
          mkm_fdrl: mkm_fdrl,
          j_fdrl: j_fdrl,
          hcsh: hcsh,
          misc: misc,
          misc_note: misc_note,
          exp: totalExpenses.toFixed(2),
          exp_dtls: exp_dtls,
          totalUsdt: totalUsdt.toFixed(2),
          totalCash: totalCash.toFixed(2),
          totalAmount: totalAmount.toFixed(2),
          profit: profit.toFixed(2)
      };

      fetch(scriptURL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
      })
      .then(() => {
          console.log("Data sent to Google Sheets:", data);
      })
      .catch((err) => console.error("Error saving data:", err));

    });

    // Copy results to clipboard
    document.getElementById('copyBtn').addEventListener('click', function () {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = resultsDiv.innerHTML;
        // Remove HTML tags for plain text copy
        const text = tempDiv.textContent || tempDiv.innerText || "";
        navigator.clipboard.writeText(text).then(() => {
            Swal.fire('Copied!', 'Results copied to clipboard.', 'success');
        });
    });
});

