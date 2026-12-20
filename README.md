# Wedding website

Update both `index.html` (English) and `it/index.html` (Italian) with the couple’s names, date, venue, schedule, directions, accommodations, and FAQs. The main site uses the first supported language in the guest’s browser preferences and defaults to English. The English and Italiano links remember the guest’s selection in that browser.

## Connect RSVPs

1. [Publish your Google Form and copy the responder link](https://support.google.com/docs/answer/2839588).
2. Find the RSVP button in both pages. Remove the `hidden` attribute and set its `href` to the responder link for that language. Replace the status message above each button with the RSVP deadline.
3. [Link the form to your response spreadsheet](https://support.google.com/docs/answer/2917686). Keep the spreadsheet private and test a submission from the published site before sending invitations.

## Publish changes

GitHub Pages publishes from the root of `main`. Push changes to that branch to update the site. The draft asks search engines to skip indexing it, but anyone with the link can open it.

After changing `styles.css`, update the `v` parameter on the stylesheet and language links in both HTML pages to the first eight characters of the stylesheet’s SHA-256 hash. This gives returning visitors fresh URLs for the styles and language-switch destinations. After each deployment, open the public site in a browser and verify the changed behavior on both language versions before calling the update complete.

You can [connect a domain you already own](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) when you’re ready.
