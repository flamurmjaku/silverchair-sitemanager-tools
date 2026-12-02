// ==UserScript==
// @name         Paste IPv4 in SiteManager Search
// @namespace    silverchair-sitemanager-tools
// @version      1.0
// @description  Paste an IPv4 address and run the institutional search.
// @author       Flamur Mjaku
// @match        https://sitemanager.example.invalid/sumo/acmHome.aspx*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    if (new URLSearchParams(location.search).get('searchType') !== '1') return;
    document.addEventListener('keydown', async function(e) {
        if (e.ctrlKey && e.code === 'KeyV') {
            try {
                const text = await navigator.clipboard.readText();
                if (text) {
                    const ipParts = text.trim().split('.');
                    if (ipParts.length === 4) {
                        document.getElementById('acmSearchIP1').value = ipParts[0];
                        document.getElementById('acmSearchIP2').value = ipParts[1];
                        document.getElementById('SiteManagerMainContent_SiteManagerLeftPanelContent_acmSearchIP3').value = ipParts[2];
                        document.getElementById('SiteManagerMainContent_SiteManagerLeftPanelContent_acmSearchIP4').value = ipParts[3];
                        WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions("ctl00$ctl00$SiteManagerMainContent$SiteManagerLeftPanelContent$btnSearch", "", true, "TERM_SEARCH", "", false, true));
                    }
                }
            } catch (err) {
                console.error('Failed to read clipboard contents: ', err);
            }
        }
    });
})();
