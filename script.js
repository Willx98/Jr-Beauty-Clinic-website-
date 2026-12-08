// Mobile Navigation Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Auto-select treatment on booking.html when coming from a treatment page
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const treatmentParam = params.get('treatment');
  const treatmentSelect = document.getElementById('treatment');

  if (treatmentParam && treatmentSelect) {
    treatmentSelect.value = treatmentParam;
  }
});

// Direct Booking Form Handler
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const treatment = document.getElementById('treatment').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value;

    const confirmation = document.getElementById('bookingConfirmation');
    confirmation.style.display = 'block';
    confirmation.innerHTML = `
      <strong>Thank you, ${name}!</strong><br>
      Your appointment request for <strong>${treatment}</strong> on <strong>${date}</strong> (${time}) is ready. 
      Our Boulet Rouge, Central Flacq clinic will confirm with you at <strong>${phone}</strong>.
    `;

    // Pre-filled WhatsApp message to JR Beauty Clinic (+230 5927 7608)
    const clinicWhatsApp = "23059277608";
    const message = encodeURIComponent(
      `Hello JR Beauty Clinic, I would like to book an appointment:\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Treatment: ${treatment}\n` +
      `• Preferred Date: ${date}\n` +
      `• Preferred Time: ${time}\n` +
      `• Notes: ${notes || 'None'}`
    );

    const waBtn = document.getElementById('whatsappRedirect');
    waBtn.href = `https://wa.me/${clinicWhatsApp}?text=${message}`;
    waBtn.style.display = 'inline-block';
  });
}
