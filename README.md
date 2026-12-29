# SEO automation by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/seo-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Run repeatable page checks on a batch of URLs, titles and descriptions. The demo works entirely in your browser and includes a downloadable result.

![SEO automation with example inputs and output](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20seo-automation) and mention `seo-automation`.

## Try the example

Run an SEO audit on the four example rows. The first two share a title, and the third has no description. Turn off **Flag repeated titles** to isolate the missing field. Choose **Try clean inventory** and save the plain text report.

Each input line needs a URL, title and description separated by two vertical bars. Empty titles and descriptions are reported. The duplicate check ignores case and repeated spaces. You can call the same function on a new export after each content update.

This checks supplied metadata for missing fields and exact title reuse. It cannot inspect a live page or assess ranking quality. The demo never crawls a URL or sends your data to an external service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/seo-automation/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("https://trail.example/ | Map | ").count); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
