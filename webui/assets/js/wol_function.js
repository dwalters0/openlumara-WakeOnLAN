(() => {
    function call_WOL_module(){
        fetch('api/ext/wol_module/wol', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }});
    }

    function AddWolButton() {
        const settings_btn = document.getElementById('settings-btn');
        if (!settings_btn) return;

        //was getting duplicate button
        const wol_btn_check = document.getElementById('wol_btn');
        if (wol_btn_check) return;

        const wol_btn = document.createElement('button')
        wol_btn.id = "wol_btn"
        wol_btn.onclick = call_WOL_module
        wol_btn.setAttribute('class', 'btn');

        // Inject the power symbol SVG
        wol_btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
        <line x1="12" y1="2" x2="12" y2="12"></line>
    </svg>`;
        settings_btn.before(wol_btn)
    }

    AddWolButton();
    // idempotent: the guard above stops a second copy, so this only helps
    // if the script ever runs before the sidebar markup exists
    document.addEventListener('DOMContentLoaded', AddWolButton);
})();