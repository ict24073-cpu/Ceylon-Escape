document.addEventListener('DOMContentLoaded', () => {

  // Mobile Menu Burger Toggle 
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.nav-menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      menu.classList.toggle('active');
      burger.classList.toggle('active');
    });
  }

  // Hotel Category Filtering 
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.hotel-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      cards.forEach(card => {
        if (filter === 'all' || card.classList.contains(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Booking Price Calculator 
  const hotelSelect = document.getElementById('hotel-select');
  const roomType    = document.getElementById('room-type');
  const checkin     = document.getElementById('checkin');
  const checkout    = document.getElementById('checkout');
  const sumHotel    = document.getElementById('summary-hotel-name');
  const sumNights   = document.getElementById('summary-nights');
  const sumTotal    = document.getElementById('summary-total');

  if (hotelSelect && checkin && checkout) {
    const calculatePrice = () => {
      const option = hotelSelect.options[hotelSelect.selectedIndex];
      if (!option.value) return;

      const basePrice = parseInt(option.getAttribute('data-price')) || 0;
      sumHotel.textContent = option.text.split(' ($')[0];

      const d1 = new Date(checkin.value);
      const d2 = new Date(checkout.value);
      let nights = Math.max(1, Math.ceil((d2 - d1) / (1000 * 3600 * 24)));
      if (isNaN(nights)) nights = 1;
      sumNights.textContent = `${nights} night${nights > 1 ? 's' : ''}`;

      let multiplier = 1.0;
      if (roomType.value === 'deluxe') multiplier = 1.35;
      if (roomType.value === 'villa')  multiplier = 1.80;

      const total = Math.round(basePrice * nights * multiplier);
      sumTotal.textContent = `$${total}`;
    };

    [hotelSelect, roomType, checkin, checkout].forEach(el => {
      el.addEventListener('change', calculatePrice);
    });

    // Auto-select hotel from URL query (?hotel=galle-fort)
    const urlParams = new URLSearchParams(window.location.search);
    const selectedHotel = urlParams.get('hotel');
    if (selectedHotel) {
      hotelSelect.value = selectedHotel;
    }

    calculatePrice();

    // Booking form submit
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert(`Reservation Confirmed!\n\nSanctuary: ${sumHotel.textContent}\nEstimated Total: ${sumTotal.textContent}\n\nWe look forward to curating your escape!`);
        bookingForm.reset();
        calculatePrice();
      });
    }
  }

  // Footer Newsletter Form (all pages) 
  // Use querySelectorAll in case multiple pages share the same id across navigation
  const newsletterForm = document.getElementById('footer-newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for subscribing to Ceylon Escapes!');
      newsletterForm.reset();
    });
  }

  // Contact Form 
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your inquiry! Our destination specialists will reach out to you within 24 hours.');
      contactForm.reset();
    });
  }

});
