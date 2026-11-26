# StaySo Clean Solutions

Run `npm ci` and `npm run dev` with Node.js 24. Build with `npm run build`.
The calculator provides estimates. Customers call to confirm pricing and schedule service.

GitHub Actions validates the container on pull requests and publishes main builds to
`ghcr.io/blissmen/staysoclean-web:sha-<full-commit-sha>`. Promote the image digest
from the Actions job summary in [blissmen/gitops](https://github.com/blissmen/gitops).
