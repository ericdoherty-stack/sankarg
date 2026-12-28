const $ = i => document.getElementById(i);

// Builds the WhatsApp message from the booking form
function up() {
  const n = $('nm').value.trim(), p = $('pl').value.trim();
  $('send').href = 'https://wa.me/23233281662?text=' + encodeURIComponent(
    'Hello Sankarg, ' + (n ? 'my name is ' + n + '. ' : '') +
    'I would like to book ' + $('sv').value + (p ? ' at ' + p : '') + '.');
}
['nm', 'sv', 'pl'].forEach(i => $(i).addEventListener('input', up));
up();