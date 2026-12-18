# Rayburst Connect source
Baseline: 2.2.20 unpacked extension. Upload the complete unpacked package before development. Preserve extension ID and signing key; never commit private keys. Publish versioned CRX and latest.json to DownLoad.

2.2.68: Independent extension update checker using DownLoad/latest.json, one-minute alarm, popup indicator and settings check/download. Browser controls CRX installation.

2.2.70: Check on popup/settings open, bypass stale metadata caches, expose last check and error details, retain one-minute background checks.

2.2.71: Native self-hosted browser update manifest (update_url and generated update.xml), preserving the existing signing identity. Native replacement requires browser support/policy; manual CRX download remains available.

2.2.73: Toolbar icon reflects existing heartbeat success (original color) or failure (grayscale), with independent green update dot from existing update storage. Existing resource count badge remains unchanged.

2.2.75: Increase toolbar update dot diameter from 28% to 40% of icon width and remove white outline; connection and update logic unchanged.
