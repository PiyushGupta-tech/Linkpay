/**
 * Partner With Us page – Revenue Calculator & FAQ
 */

(function () {
  'use strict';

  var COMMISSION_PER_TXN = 100;

  // ----- Revenue Calculator -----
  var merchantsSlider = document.getElementById('calc-merchants');
  var merchantsInput = document.getElementById('calc-merchants-input');
  var transactionsSlider = document.getElementById('calc-transactions');
  var transactionsInput = document.getElementById('calc-transactions-input');
  var monthlyEl = document.getElementById('calc-monthly');
  var yearlyEl = document.getElementById('calc-yearly');

  function formatINR(num) {
    return '₹ ' + Number(num).toLocaleString('en-IN');
  }

  function updateEarnings() {
    var transactions = parseInt(transactionsInput.value, 10) || 0;
    transactions = Math.min(10000, Math.max(1, transactions));
    var monthly = transactions * COMMISSION_PER_TXN;
    var yearly = monthly * 12;
    if (monthlyEl) monthlyEl.textContent = formatINR(monthly);
    if (yearlyEl) yearlyEl.textContent = formatINR(yearly);
  }

  function syncMerchantsFromSlider() {
    var v = merchantsSlider.value;
    if (merchantsInput) merchantsInput.value = v;
    updateEarnings();
  }

  function syncMerchantsFromInput() {
    var v = Math.min(500, Math.max(1, parseInt(merchantsInput.value, 10) || 1));
    merchantsInput.value = v;
    if (merchantsSlider) merchantsSlider.value = v;
    updateEarnings();
  }

  function syncTransactionsFromSlider() {
    var v = transactionsSlider.value;
    if (transactionsInput) transactionsInput.value = v;
    updateEarnings();
  }

  function syncTransactionsFromInput() {
    var v = Math.min(10000, Math.max(1, parseInt(transactionsInput.value, 10) || 1));
    transactionsInput.value = v;
    if (transactionsSlider) transactionsSlider.value = v;
    updateEarnings();
  }

  if (merchantsSlider) {
    merchantsSlider.addEventListener('input', syncMerchantsFromSlider);
  }
  if (merchantsInput) {
    merchantsInput.addEventListener('change', syncMerchantsFromInput);
  }
  if (transactionsSlider) {
    transactionsSlider.addEventListener('input', syncTransactionsFromSlider);
  }
  if (transactionsInput) {
    transactionsInput.addEventListener('change', syncTransactionsFromInput);
  }

  updateEarnings();

  // ----- FAQ: add .partner-faq-item-open when details opens -----
  var faqItems = document.querySelectorAll('.partner-faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      faqItems.forEach(function (other) {
        other.classList.remove('partner-faq-item-open');
      });
      if (item.open) {
        item.classList.add('partner-faq-item-open');
      }
    });
  });
})();
