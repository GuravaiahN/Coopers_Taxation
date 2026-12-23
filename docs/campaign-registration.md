# SMS campaign registration handoff

The website collects separate, optional consent for customer-service and marketing texts.
The business must select a messaging provider and confirm its current requirements
before submitting a registration or sending messages.

## Website and opt-in flow

- Brand: Cooper's Taxation
- Business address: 201, Capital Pk Rd, above cafe Southern, Cyber Hills Colony,
  VIP Hills, Silicon Valley, Madhapur, Hyderabad, Telangana 500081
- Contact number: +1 (414) 446-7545 (confirm the campaign's sending number separately)
- Contact form: https://www.cooperstaxation.com/contact-us (also available on the home page)
- Privacy policy: https://www.cooperstaxation.com/privacy-policy
- Terms: https://www.cooperstaxation.com/terms-and-conditions
- Visitors enter their contact details and may independently check either or both
  text-message consent boxes. Both boxes are unchecked by default; neither is
  required to submit an inquiry. The form describes each message type, frequency,
  potential charges, HELP, STOP and QUIT, and links to both policies.
- The contact record retains each checked purpose, normalized phone number,
  server timestamp, form path, disclosure version, displayed consent text and
  details, and policy paths. Older records and unchecked choices do not establish
  SMS consent.

## Draft sample messages

Adjust these to the real program and provider requirements before submission:

- Customer service: "Cooper's Taxation: Thank you for contacting us. Our team will follow up about your inquiry. Reply STOP to opt out."
- Marketing: "Cooper's Taxation: Learn about our tax preparation services at https://www.cooperstaxation.com. Reply STOP to opt out."

## Before sending or submitting

1. Confirm the business name, address, number, use cases and sample messages with
   the provider, including whether one mixed campaign or separate campaigns are needed.
2. Verify the public pages and consent flow, then capture current screenshots or
   provide the public links as the provider requests.
3. Configure the provider's STOP, QUIT and HELP responses and opt-out suppression;
   verify them with real test messages. Confirm how each program handles an opt-out.
4. Integrate consent and suppression with the selected messaging platform. The
   website stores opt-in evidence but does not send texts, process inbound keywords,
   track subsequent opt-outs, or provide a current eligible-recipient list.
5. Have the business review the policies, sharing commitments and contact details
   against its actual practices before publishing.

Do not treat contact submissions, registration phone numbers, historical records,
or the consent history in the admin screen as an up-to-date list of people eligible
to receive texts. Check the relevant consent and subsequent opt-out status before
every send.
