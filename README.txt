THE HULK SECURITY SERVICES WEBSITE
==================================

Files
-----
index.html       Home page
services.html    Services page
contact.html     Contact page with WhatsApp enquiry form
styles.css       Shared responsive styling
script.js        Mobile navigation, year and form validation/WhatsApp handoff
assets/          Supplied company logo and photographs
robots.txt       Search crawler instructions
sitemap.xml      Three-page sitemap
_headers         Example security headers for static hosts that support this file (e.g. Netlify)

DEPLOYMENT
1. Upload the entire folder contents to your hosting public web directory.
2. Point the domain www.thehulksecurityservice.co.za to the hosting account.
3. Enable HTTPS/SSL in the hosting control panel.
4. Submit https://www.thehulksecurityservice.co.za/sitemap.xml in Google Search Console.
5. Set up/verify the Google Business Profile and ensure its address/service area matches the real business details.

IMPORTANT ITEMS TO CONFIRM BEFORE GOING LIVE
- Confirm 082 952 1178 is registered and monitored on WhatsApp. It is currently used for WhatsApp buttons and form submissions.
- Confirm 010 109 9613 and 082 952 1178 are both correct and active.
- Confirm the Northriding business address or service area. The map currently shows the general Northriding area, not a street address.
- Confirm which services are actually offered. The Services page labels the list as enquiry options pending confirmation; remove any services not provided.
- Confirm business hours, PSIRA/company registration details, operating coverage, and any experience claims before adding them.
- Verify all email/domain spelling and ownership.

SECURITY NOTES
- This is a static website. The contact form validates fields in the browser and opens a pre-filled WhatsApp message; it does not save form data on a website server.
- Browser-side validation is for usability, not a substitute for server-side validation if a backend is added.
- No database or API credentials are included. If adding a backend, implement server-side validation, output encoding, rate limiting, CSRF protection where relevant, secure secrets management and spam controls.
- Enable HTTPS at the host. The included _headers file is a starting point for hosts that support this format; verify host support and test the deployed site's headers. Google Fonts and the Google Maps embed are third-party services.
- Keep hosting software and dependencies updated, maintain backups, and periodically test the website.

The supplied company photos are used as provided. Replace any photo only with an approved, genuine company image.
