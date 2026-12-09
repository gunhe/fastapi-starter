FROM node:22 as build

WORKDIR /app

COPY package.json yarn.lock /app/

RUN yarn install --frozen-lockfile

COPY . /app/

RUN CI=1 yarn test
RUN yarn config set registry https://registry.npmmirror.com
RUN yarn config get registry
RUN yarn build


FROM nginx:latest

COPY --from=build /app/build /usr/share/nginx/html

COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf
