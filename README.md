# Silverchair SiteManager Tools

I wrote these small JavaScript tools while working with institutional accounts in Silverchair SiteManager. They cover three recurring tasks: entering IPv4 addresses, updating subscription forms and exporting paginated search results.

## Bookmarklets

Create a browser bookmark for each tool you want to use. Open its file below and paste the entire line, including the initial `javascript:`, into the bookmark’s URL field. Run it on the SiteManager page listed here.

| Tool | Where to run it | What it does |
| --- | --- | --- |
| [Add IPv4 address](bookmarklets/add-ipv4-address.js) | Institutional account, IP access tab | Prompts for an address, fills its four parts and immediately submits the save action. Check the account and address before confirming the prompt. |
| [Select subscriptions and optionally set dates](bookmarklets/select-subscriptions-and-set-dates.js) | Subscription selection form | Leave the prompt blank and click **OK** to select all subscriptions on this page for a separate action such as expiry. Enter a US date in **MM/DD/YYYY** format (e.g. **06/30/2026**) to also fill the expiry and grace end dates. Date entry requires the page’s jQuery. **Cancel** exits before selection. Review the form and click **Save Changes** when ready. |
| [Export subscriptions](bookmarklets/export-subscriptions.js) | First page of an institution’s subscription list | Downloads product group titles and vendor product codes as CSV, following the Next control. Apply the desired filters first. |
| [Export institutions](bookmarklets/export-institutions.js) | First page of institutional search results | Downloads institution names, SiteManager IDs, administrators and vendor IDs as CSV, following the Next control. |

Both exporters read the rendered results. Leave the tab open while they page through the list and check the downloaded row count against SiteManager. The files contain the results visible to the signed-in user.

## Tampermonkey userscript

Create a new script in Tampermonkey and paste in [paste-ipv4-search.user.js](userscripts/paste-ipv4-search.user.js). Replace the example hostname in `@match` with your own SiteManager hostname and save. On the institutional search page, choose **IPv4 Address**, copy an address and press **Ctrl+V**. The script fills the four fields and submits the search. Your browser may ask for clipboard access.

These tools use SiteManager’s page-specific element IDs and postback controls. Check that your installation uses the same forms before running them. This is an independent collection of user-written tools.
