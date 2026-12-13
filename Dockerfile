FROM node:alpine
WORKDIR '/app'
COPY package.json yarn.lock ./
RUN npx --yes --ignore-scripts yarn@1.22.22 install --frozen-lockfile --ignore-scripts --non-interactive
COPY public ./public
COPY src ./src
# Only the Webpack 4 compiler needs the legacy OpenSSL hash provider.
RUN NODE_OPTIONS=--openssl-legacy-provider npm run build

FROM nginx
# ElasticBeanstalk only port expose
EXPOSE 80

# From '0' is the previous 'FROM' build. Can't use FROM node:alpine as NAMED
COPY --from=0 /app/build /usr/share/nginx/html