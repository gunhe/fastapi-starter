git pull
docker build --no-cache -t backend_fantasy .

docker rm backend_fantasy -f

docker run -d \
  --name backend_fantasy \
  --restart unless-stopped \
  -p 8084:8080 \
  backend_fantasy