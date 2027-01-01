# Quick Content Update Template

Copy the JSON block below into `src/data/apps.json`, replace the placeholder values, and push to `main`:

```json
{
  "id": "example-app",
  "name": "Example App",
  "slug": "example-app",
  "shortDescription": "One crisp sentence explaining what the app does and why it matters.",
  "description": "A clear 2-3 sentence overview describing how the tool works and who it helps.",
  "developer": "Official Developer Name",
  "category": "Utilities",
  "categorySlug": "utilities",
  "platforms": ["Windows", "Android"],
  "licenseType": "Free and Open Source",
  "licenseDetail": "MIT License",
  "isOpenSource": true,
  "officialWebsite": "https://example.com/",
  "downloadUrl": "https://example.com/download",
  "downloadLabel": "Visit Official Website",
  "repositoryUrl": "https://github.com/org/repo",
  "linkStatus": "verified",
  "icon": "",
  "accentColor": "#22D3EE",
  "screenshots": [],
  "features": [
    "Key benefit one",
    "Key benefit two",
    "Key benefit three"
  ],
  "installNote": "Short setup tip for new users.",
  "tags": ["keyword1", "keyword2"],
  "featured": false,
  "published": true,
  "dateAdded": "2027-01-01",
  "instagramUrl": "",
  "youtubeUrl": ""
}
```

Valid `categorySlug` values: `gaming`, `productivity`, `privacy-security`, `media-entertainment`, `internet-browsers`, `utilities`, `developer-tools`.

Valid `licenseType` values: `Free and Open Source`, `Freeware`, `Freemium`, `Paid`, `Unknown / Unverified`.
