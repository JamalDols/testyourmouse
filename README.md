
  # TestYourMouse.com One-Page App

  This is a code bundle for TestYourMouse.com One-Page App. The original project is available at https://www.figma.com/design/r0KVPef53IPgLq2EfzdcZZ/TestYourMouse.com-One-Page-App.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
## Ads (Google AdSense)

Ads only load after the visitor accepts cookies, and only for ad units that have an ID. Create two responsive display units in AdSense and set their IDs as environment variables, then redeploy:

| Variable | Position |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_SLOT_CONTENT` | Before the FAQs, on the home page and on every test |
| `NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM` | After the FAQs, on every test |

Don't place units next to the test areas. Visitors click there quickly, and accidental ad clicks can get the AdSense account limited.
