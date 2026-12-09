## External Project Images (Outside `dist`)

Use an external server folder and map it to `/project-images` in web server config.

Folder structure:

```text
/var/www/project-images/
  emaar/
    index.json
    emaar (1).jpg
  masn3/
    index.json
    masn3 (1).jpg
```

`index.json` format (either one):

```json
["emaar (1).jpg", "emaar (2).jpg"]
```

```json
{ "files": ["emaar (1).jpg", "emaar (2).jpg"] }
```

### Nginx example

```nginx
location /project-images/ {
  alias /var/www/project-images/;
  autoindex off;
  add_header Cache-Control "public, max-age=86400";
}
```

### Deploy flow

1. Deploy normal app `dist` as usual.
2. Keep project images in external folder (`/var/www/project-images`), not inside repo/public/dist.
3. Add/replace only changed images in that folder; no need to re-upload old images.
4. Regenerate indexes:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/generate-image-index.ps1 -RootPath "D:\project-images"
```
