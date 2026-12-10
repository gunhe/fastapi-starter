# 部署指南

## 构建

```bash
npm run docs:build
```

## Nginx 示例

```nginx
server {
    listen 80;
    server_name docs.example.com;
    root /var/www/docs/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /404.html;
    }
}
```
