/**
 * app.js
 * Page routing, form submit, and reset logic.
 * Cloud Dhobi – Feedback App
 */

/* ── Page switcher ── */
var GOOGLE_SHEET_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxTAEAWNz8IEKlNC9cBfy2tzmw8lmwvaUDbzF2El07Kdoo-DnyMimETOFRwr6cFHJxI/exec'

function showPage(id) {
  document.querySelectorAll('.page').forEach(function (p) {
    p.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

/* ── Form submit ── */
function submitFeedbackToGoogleSheet(formData) {
  return fetch(GOOGLE_SHEET_WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify(formData)
  });
}

function handleSubmit() {
  /* Validate all required fields */
  var name = document.getElementById('f_name').value.trim();
  var phone = document.getElementById('f_order').value.trim();
  var service = document.getElementById('f_service').value;
  var remarks = document.getElementById('f_remarks').value.trim();

  /* Check Name */
  if (!name) {
    alert('⚠ Please enter your Name');
    return;
  }

  /* Check Phone */
  if (!phone) {
    alert('⚠ Please enter your Phone number');
    return;
  }

  /* Check Service */
  if (!service) {
    alert('⚠ Please select a Service');
    return;
  }

  /* Validate star rating */
  if (!rating) {
    document.getElementById('starErr').style.display = 'block';
    return;
  }

  /* Check Remarks */
  if (!remarks) {
    alert('⚠ Please enter your Remarks');
    return;
  }

  var submitButton = document.querySelector('.submit-btn');
  submitButton.disabled = true;
  submitButton.textContent = 'Submitting...';

  /* Basic optional field logging (extend as needed) */
  var formData = {
    name:    document.getElementById('f_name').value.trim(),
    id:   document.getElementById('f_order').value.trim(),
    service: document.getElementById('f_service').value,
    rating:  rating,
    remarks: document.getElementById('f_remarks').value.trim(),
    submittedAt: new Date().toISOString()
  };
  console.log('[Cloud Dhobi] Feedback submitted:', formData);

  submitFeedbackToGoogleSheet(formData)
    .catch(function (error) {
      console.error('[Cloud Dhobi] Could not submit feedback to Google Sheet:', error);
    })
    .finally(function () {
      submitButton.disabled = false;
      submitButton.textContent = 'Submit Feedback 🚀';

      /* Navigate to animation page and start sequence */
      showPage('page2');
      runWashAnimation();
    });
}

/* ── Full reset for "Rate Again" ── */
function resetAll() {
  /* Reset rating state */
  rating = 0;
  document.querySelectorAll('.star').forEach(function (s) {
    s.classList.remove('lit');
  });
  document.getElementById('ratingText').textContent = 'Tap a star to rate';
  document.getElementById('ratingText').style.color = '';

  /* Clear form fields */
  document.getElementById('f_name').value    = '';
  document.getElementById('f_order').value   = '';
  document.getElementById('f_service').value = '';
  document.getElementById('f_remarks').value = '';

  /* Hide errors */
  document.getElementById('starErr').style.display = 'none';

  /* Reset animation page state */
  document.getElementById('statusBar').textContent = 'Starting wash cycle…';

  /* Back to form */
  showPage('page1');
}