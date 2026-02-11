const xizmatlarNarxi = {
    muqova: 15000,
    rasmlar: 20000,
    elektron: 10000
};

const hisoblaBtn = document.getElementById('hisobla-btn');
const checkboxes = document.querySelectorAll('input[name="xizmat"]');
const natijaText = document.getElementById('natija-text');

hisoblaBtn.addEventListener('click', hisobla);

function hisobla() {
    let jami = 0;
    let tanlangjanXizmatlar = [];
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const narx = parseInt(checkbox.getAttribute('data-narx'));
            const label = checkbox.closest('label').querySelector('span').textContent;
            tanlangjanXizmatlar.push({ label, narx });
            jami += narx;
        }
    });
    
    let xizmatlarHTML = '';
    if (tanlangjanXizmatlar.length > 0) {
        tanlangjanXizmatlar.forEach(xizmat => {
            xizmatlarHTML += `
                <strong>Xizmat:</strong> ${xizmat.label} - ${xizmat.narx.toLocaleString('uz-UZ')} UZS <br>
            `;
        });
    } else {
        xizmatlarHTML = '<p style="color: #999;">Hech qanday xizmat tanlanmadi</p>';
    }
    
    natijaText.innerHTML = `
        ${xizmatlarHTML}
        <hr style="margin: 15px 0; border: 1px solid #ddd;">
        <strong style="font-size: 18px; color: #764ba2;">💰 Jami to'lov: ${jami.toLocaleString('uz-UZ')} UZS</strong>
    `;
}
