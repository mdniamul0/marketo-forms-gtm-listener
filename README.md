# Marketo Forms GTM Event Listener

**Free Google Tag Manager listener that pushes one `marketo_form_submit` event to the dataLayer after Marketo accepts a form submission.**

![Marketo Forms GTM Event Listener](docs/banner.png)

Full guide, videos and the advanced version: **https://mdniamul.com/gtm-event-listeners/marketo-forms-gtm-listener/**

Use it for Marketo form tracking in GA4, Google Ads conversions and Meta Pixel leads. It works with Marketo forms embedded on your site with the Forms 2.0 embed code (`MktoForms2.loadForm`).

## What it pushes

```js
window.dataLayer.push({
  event: 'marketo_form_submit',
  form_id: '1234',        // Marketo form ID
  page_path: '/contact/'
});
```

## Built-in safety checks

- Fires from Marketo's own `form.onSuccess` callback, so failed or invalid submits send nothing.
- Runs once even if the tag is added twice.
- Binds to each form once, including forms that load later or open in a pop-up (`MktoForms2.whenReady`).
- Ignores the same success twice within 1.5 seconds.
- Waits up to 30 seconds for Marketo's `forms2.js`, so tag order does not matter.
- Does not change Marketo's thank-you page or message.

## Install (6 steps)

1. Copy the code from `marketo-forms-gtm-listener.html`.
2. In GTM go to Tags → New → Custom HTML and paste it.
3. Trigger: All Pages (or the pages with your Marketo form). Save.
4. Create a Custom Event trigger `CE - marketo_form_submit` with event name `marketo_form_submit`.
5. Add that trigger to your GA4 event, Google Ads conversion and Meta Pixel Lead tags.
6. Test a lead in GTM Preview, check the event shows up once, then publish.

If your form sits on a Marketo landing page, install the same GTM container on that landing page template too. A Marketo form inside an iframe from another domain cannot be tracked from the parent page.

## Files

| File | What it is |
|---|---|
| `marketo-forms-gtm-listener.html` | The listener, ready for a GTM Custom HTML tag |
| `marketo-forms-gtm-listener.js` | The same code without `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |
| `docs/banner.png` | Banner |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/marketo-forms-gtm-listener/#install-video
- What the advanced code collects: https://mdniamul.com/gtm-event-listeners/marketo-forms-gtm-listener/#advanced

## Advanced version

The advanced listener adds:

- Email, phone, name, company, job title and address fields from the form
- SHA-256 hashed email, phone, name, city, state, zip and country for Google Ads Enhanced Conversions and Meta CAPI
- UTM source, medium and campaign, plus ad click IDs (gclid, gbraid, wbraid, fbclid, ttclid, msclkid, li_fat_id and more)
- Marketing cookies (_ga, _gcl_au, _fbp, _fbc, _uetsid, _ttp, hubspotutk and more)
- IP address and location with 3 providers, device and browser details, landing page and referrers
- `event_id` for deduplication, plus client_id, session_id and external_id
- Holds the thank-you redirect until the event is in the dataLayer
- Consent check, a PDF setup guide and a GTM import file with 94 ready Data Layer Variables

Price on request. Message me on [WhatsApp](https://wa.me/8801776485758), [book a call](https://calendly.com/mdniamul), or see the full [GTM event listener library](https://mdniamul.com/gtm-event-listeners/).

## Troubleshooting

- **No event:** check the form uses the Forms 2.0 embed (`MktoForms2.loadForm`) on a page where your GTM container runs.
- **No event on a Marketo landing page:** GTM is not installed on that landing page template.
- **Two events per lead:** an older Marketo listener is still published. Remove it.
- **See the raw values:** run this in the browser console, then submit the form:
  ```js
  MktoForms2.whenReady(function(f){ f.onSuccess(function(v){ console.log('Marketo values', v); }); });
  ```

## About

Made by **MD Niamul**, Conversion Tracking and Server-Side Tracking Specialist (GA4, GTM, sGTM, Stape Partner). Website: [mdniamul.com](https://mdniamul.com)

## License

MIT. See [LICENSE](LICENSE).
