# Changelog

## v1.0.0 (2026-12-17)
- First release.
- Fires from Marketo's `form.onSuccess`, one `marketo_form_submit` event per accepted lead.
- Run-once guard, one binding per form, 1.5 second double-fire guard, waits up to 30 seconds for `forms2.js`.
