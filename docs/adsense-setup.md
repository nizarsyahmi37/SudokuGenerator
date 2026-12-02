# Setting up Google AdSense

The app is ready for AdSense: ads load only after a visitor agrees, an ad slot stays hidden until Google fills it, and
`/ads.txt` and the verification tag are produced from one setting. This guide covers what you do in Google's and Vercel's
dashboards. Google changes its screens from time to time, so treat button names as a guide and follow what you see.

## 0. Before you apply

AdSense reviews the site by hand. The most common reasons for refusal are:

- **Too little original content** ("low value content"). A page that is only a tool looks thin to a reviewer. Add real text:
  a how-to-play guide, an explanation of each solving technique, an about page. This is also good for search.
- **No policy pages.** You have a privacy policy and an accessibility statement. Keep the contact email in them (set
  `NEXT_PUBLIC_CONTACT_EMAIL`).
- **A site that is not live or is blocked** (login wall, errors, a "coming soon" page).

You must be 18 or older, and you may only have one AdSense account. Never click your own ads or ask others to.

## 1. Create the account

1. Go to <https://adsense.google.com> and sign in with a Google account you want to keep for payments.
2. Enter the site address `https://sudoku.nizarsyahmi37.com` (the full address, no path), your country, and accept the terms.
3. Google shows your **publisher id**, which looks like `ca-pub-1234567890123456`. Keep it.

## 2. Put the publisher id on the site

In Vercel: **Project > Settings > Environment Variables**, add for **Production**:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | `ca-pub-1234567890123456` (yours) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | the address you publish in the policies |

Then **redeploy** (these values are baked in at build time).

What this switches on:

- `/ads.txt` now returns your line (`google.com, pub-…, DIRECT, f08c47fec0942fa0`). Open
  `https://sudoku.nizarsyahmi37.com/ads.txt` to check.
- A `<meta name="google-adsense-account">` tag is added to every page. This is one of the ways AdSense accepts site ownership.
- The consent banner appears. No ad code is loaded until a visitor chooses to allow ads, and until your account is approved
  there are no ads to show anyway.

## 3. Connect and verify the site

In AdSense, open **Sites** and add or select the site. Pick a verification method:

- **Meta tag** or **ads.txt snippet**: both are already live from step 2, so choose either and press **Verify**.
- Do **not** choose the "AdSense code snippet" method on its own: that script only loads after a visitor consents, so Google's
  crawler would never see it.

Then request a review. It usually takes from a few days to a few weeks. While it is pending, nothing changes for visitors.

## 4. Turn on Google's consent message

For visitors in the EEA, the UK and Switzerland, Google requires a certified consent management platform for personalised
ads. In AdSense open **Privacy & messaging**, create a **European regulations** message, and publish it for your site. It
works alongside this app's banner: this banner asks first, and Google's message handles the legal choices Google needs.

## 5. Create ad units

After approval, open **Ads > By ad unit > Display ads** and create two units, for example:

- `Sudoku play` (responsive)
- `Sudoku book` (responsive)

Each has a numeric **ad unit id** (`data-ad-slot`), a 10-digit number. You do not need to copy Google's code: the app already
places the slots.

## 6. Add the unit ids and redeploy

In Vercel add:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_SLOT_HEADER` | the id of the banner under the title (shown on both tabs) |
| `NEXT_PUBLIC_ADSENSE_SLOT_PLAY` | the id of the play unit |
| `NEXT_PUBLIC_ADSENSE_SLOT_BOOK` | the id of the book unit |

(Or one `NEXT_PUBLIC_ADSENSE_SLOT` used for all of them.) Redeploy. A slot stays collapsed until AdSense fills it, and is removed if
it cannot be filled, so there is never an empty box. New units can take a while before the first ad appears.

## 7. Check it works

1. Open the site in a private window, press **Allow ads** and reload. Ads may be blank for a while after approval.
2. Press **Privacy choices** in the footer to change the answer. Choosing **No ads** loads nothing.
3. In AdSense, **Sites** shows the status, and **Reports** shows impressions after a day or two.
4. Test with an ad blocker on: the page must still look right, with no gap.

## 8. Get paid

- Under **Payments**, add your payment details and your **tax information** (as a non-US publisher you normally submit a
  W-8BEN form online). Add your bank account for transfers.
- Google pays once your balance passes a payment threshold (about 100 US dollars, but check the current figure) and mails a
  PIN to your postal address when you first reach a small balance. You need to enter it to receive payments.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| "We couldn't verify the site" | `/ads.txt` and the meta tag are live after a redeploy; the address in AdSense matches the live domain exactly |
| Rejected for low value content | Add real articles and pages, then request a new review |
| No ads after approval | Wait a day; confirm the unit ids; check consent was given; test without an ad blocker |
| Ads show for people who did not agree | They should not. Check that `AdScript` is unchanged and report it |
| Policy violation notice | Open the notice in AdSense and fix what it names; do not place ads near buttons so they get clicked by accident |
