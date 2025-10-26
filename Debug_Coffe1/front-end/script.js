// Integração com HubSpot (se presente) — tenta criar o form sem quebrar se a lib não existir
try {
  if (typeof hbspt !== 'undefined' && hbspt.forms && typeof hbspt.forms.create === 'function') {
    hbspt.forms.create({
      region: 'na1',
      portalId: '123456',
      formId: 'abcd-efgh-1234-5678'
    });
  }
} catch (err) {

  console.warn('hbspt not available or failed to init (ignored):', err);
}


document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.crm-container');
  if (!form) return;


    const ownerNumber = (form.dataset.whatsapp || '').replace(/[^0-9]/g, '') || '5518991943130';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = (form.querySelector('[name="nome"]') || { value: '' }).value.trim();
    const phoneRaw = (form.querySelector('[name="phone"]') || { value: '' }).value.trim();
    const phoneDigits = phoneRaw.replace(/[^0-9]/g, '');
    const mensagem = (form.querySelector('[name="mensagem"]') || { value: '' }).value.trim();


    if (!nome) {
      showFormMessage('Por favor, informe seu nome.', true);
      return;
    }
    if (!phoneDigits || phoneDigits.length < 8) {
      showFormMessage('Informe um telefone válido (pelo menos 8 dígitos).', true);
      return;
    }
    if (!mensagem) {
      showFormMessage('Escreva uma mensagem ou pedido antes de enviar.', true);
      return;
    }


    let text = 'Mensagem do site Debug Coffe\n\n';
    text += 'Nome: ' + nome + '\n';
    text += 'Telefone do cliente: ' + phoneRaw + '\n';
    text += '\nMensagem:\n' + mensagem + '\n';

    const encoded = encodeURIComponent(text);

    if (!ownerNumber) {
      showFormMessage('Número do WhatsApp do destinatário não configurado. Contate o administrador.', true, 6000);
      console.error('WhatsApp owner number missing (data-whatsapp).');
      return;
    }

    const waUrl = 'https://wa.me/' + ownerNumber + '?text=' + encoded;

    
    try {
      window.open(waUrl, '_blank');
    } catch (err) {

      window.location.href = waUrl;
    }

    form.reset();
    showFormMessage('Abrindo o WhatsApp... se não abrir, verifique o bloqueador de popups.', false, 3500);

  
    const thankUrl = form.dataset.thankUrl;
    if (thankUrl) {

      setTimeout(function () {
        try { window.location.href = thankUrl; } catch (e) { console.warn('Falha ao redirecionar para thankUrl', e); }
      }, 700);
    }
  });
});