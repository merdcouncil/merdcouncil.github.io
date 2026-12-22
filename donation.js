(function () {
  const upiId = 'anjuman-e-tartilul@ucobank';
  const payeeName = 'Anjuman-E-Tartilul Quran';
  const donateLinks = document.querySelectorAll('[data-mobile-donate], [data-donation-trigger]');
  if (!donateLinks.length || document.querySelector('#donation-dialog')) return;

  const dialog = document.createElement('dialog');
  dialog.id = 'donation-dialog';
  dialog.className = 'donation-dialog';
  dialog.innerHTML = `
    <button class="donation-close" type="button" aria-label="Close donation popup">×</button>
    <section class="donation-step donation-amount-step">
      <span class="donation-eyebrow">Support MLRA</span>
      <h2>Make a donation</h2>
      <p>Your contribution helps support education, research and publication.</p>
      <form class="donation-form">
        <label class="donation-field">Donation amount (₹)
          <input class="donation-amount" type="number" min="1" step="0.01" inputmode="decimal" placeholder="Enter amount" aria-label="Donation amount in rupees" required>
        </label>
        <button class="donation-submit" type="submit">Generate QR code</button>
      </form>
      <p class="donation-error" role="alert" aria-live="polite"></p>
    </section>
    <section class="donation-step donation-payment-step" hidden>
      <span class="donation-eyebrow">Secure UPI payment</span>
      <h2>Scan to donate</h2>
      <p class="donation-payment-amount"></p>
      <div class="donation-qr-wrap">
        <img class="donation-qr" alt="UPI payment QR code">
        <img class="donation-qr-logo" src="DETAILS/IMG-20261112-WA0004.jpg" alt="MERD Council logo">
      </div>
      <div class="donation-upi-label">UPI ID</div>
      <code class="donation-upi-id">${upiId}</code>
      <a class="donation-upi-link" href="#">Open in UPI app</a>
      <button class="donation-back" type="button">Change amount</button>
    </section>`;
  document.body.append(dialog);

  const amountStep = dialog.querySelector('.donation-amount-step');
  const paymentStep = dialog.querySelector('.donation-payment-step');
  const amountInput = dialog.querySelector('.donation-amount');
  const amountForm = dialog.querySelector('.donation-form');
  const error = dialog.querySelector('.donation-error');
  const qr = dialog.querySelector('.donation-qr');
  const paymentAmount = dialog.querySelector('.donation-payment-amount');
  const upiLink = dialog.querySelector('.donation-upi-link');

  const resetDialog = () => {
    amountStep.hidden = false;
    paymentStep.hidden = true;
    error.textContent = '';
    amountInput.value = '';
  };
  const closeDialog = () => {
    dialog.close();
    resetDialog();
  };

  donateLinks.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    resetDialog();
    dialog.showModal();
    window.setTimeout(() => amountInput.focus(), 50);
  }));

  dialog.querySelector('.donation-close').addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
  dialog.querySelector('.donation-back').addEventListener('click', () => {
    paymentStep.hidden = true;
    amountStep.hidden = false;
    amountInput.focus();
  });
  amountForm.addEventListener('submit', event => {
    event.preventDefault();
    const amount = Number(amountInput.value);
    if (!Number.isFinite(amount) || amount < 1) {
      error.textContent = 'Please enter a valid donation amount of at least ₹1.';
      amountInput.focus();
      return;
    }
    const formattedAmount = amount.toFixed(2);
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${encodeURIComponent(formattedAmount)}&cu=INR`;
    qr.src = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&ecc=H&data=${encodeURIComponent(upiUri)}`;
    qr.alt = `UPI QR code for ₹${formattedAmount} donation`;
    upiLink.href = upiUri;
    paymentAmount.textContent = `Donation amount: ₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    amountStep.hidden = true;
    paymentStep.hidden = false;
  });
})();
