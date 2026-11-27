# Brad Cudo Portfolio

This is a static, animated website built from a set of images you provided.

## Setup

```bash
# Clone the repository or copy the files into a directory
cd /home/brad_site
# Ensure the images are in the `images` folder
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Deploy to public

If you have access to a server with IP `91.98.166.213` (or any other IP), you can host the site by:

1. Installing Nginx:

```bash
sudo apt-get update
sudo apt-get install -y nginx
```

2. Create a config:

```nginx
server {
    listen 80;
    server_name yourdomain.com 91.98.166.213;

    root /home/brad_site;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

3. Enable the site and restart:

```bash
sudo ln -s /etc/nginx/sites-available/bradcudo /etc/nginx/sites-enabled/
sudo systemctl restart nginx
```

Now the site will be accessible at `https://91-98-166-213.sslip.io/` (or your domain).

## Notes
- The theme color is derived from the logo: `#CCB8C2`.
- Animations are CSS keyframe fades and slides.
- The gallery uses all the images in the `images/` folder.

Enjoy the site!