const amountButtons = document.querySelectorAll('.dn-amounts button');
const methodButtons = document.querySelectorAll('.dn-methods button');
const customAmount = document.getElementById('customAmount');
const payAmount = document.getElementById('payAmount');
const modal = document.getElementById('donationModal');
const paypalOptions = document.getElementById('paypalOptions');
const donateButton = document.getElementById('donateButton');
const modalAmount = document.getElementById('modalAmount');
let selectedAmount = 25000;
let selectedMethod = 'QRIS';

const formatRupiah = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
const updateAmount = () => payAmount.textContent = formatRupiah(selectedAmount);

amountButtons.forEach(button => button.addEventListener('click', () => {
  amountButtons.forEach(item => item.classList.remove('selected'));
  button.classList.add('selected');
  customAmount.value = '';
  selectedAmount = Number(button.dataset.amount);
  updateAmount();
}));

customAmount.addEventListener('input', event => {
  const digits = event.target.value.replace(/\D/g, '').slice(0, 9);
  event.target.value = digits ? Number(digits).toLocaleString('id-ID') : '';
  amountButtons.forEach(item => item.classList.remove('selected'));
  selectedAmount = Number(digits || 0);
  updateAmount();
});

methodButtons.forEach(button => button.addEventListener('click', () => {
  methodButtons.forEach(item => {
    item.classList.remove('selected');
    item.querySelector('i:last-child').className = 'far fa-circle';
  });
  button.classList.add('selected');
  button.querySelector('i:last-child').className = 'fas fa-circle-check';
  selectedMethod = button.dataset.method;
  const isPaypal = selectedMethod === 'PayPal';
  paypalOptions.hidden = !isPaypal;
  donateButton.style.display = isPaypal ? 'none' : '';
}));

donateButton.addEventListener('click', () => {
  if (selectedAmount < 1000) {
    customAmount.focus();
    customAmount.parentElement.style.borderColor = '#ef4444';
    return;
  }
  modalAmount.textContent = formatRupiah(selectedAmount);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
});

const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
document.getElementById('closeDonationModal').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
