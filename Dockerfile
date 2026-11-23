# stage1 - build react app first 
FROM node:24-bookworm as build
ARG NODE_ENV_EXT
ENV NODE_ENV=${NODE_ENV_EXT}
# 1 = review build: shows the VERIFY open questions (set by CI for branches, never for main)
ARG DOCS_REVIEW=0
ENV DOCS_REVIEW=${DOCS_REVIEW}
# Public URL of this deploy (llms.txt, sitemap, canonical links); empty = environment.setup.js default
ARG SITE_URL=
ENV SITE_URL=${SITE_URL}
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY ./package.json /app/
COPY . /app
RUN echo NODE_ENV
RUN yarn
# RUN yarn build
# production "dev" build
RUN docusaurus build --dev
# Server-side 301s for the old docs URLs (nginx map + CSV), from the same map as the client redirects
RUN node scripts/seo/nginx-redirects.js --out /app/nginx-seo
# Fail the image build if any old docs URL would answer 404
RUN node scripts/seo/check-old-urls.js build --nginx-map /app/nginx-seo/redirects-map.conf

# stage 2 - build the final image and copy the react build files
FROM nginx:stable
COPY --from=build /app/build /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf
COPY dockerfile-setup/nginx.conf /etc/nginx/conf.d
COPY --from=build /app/nginx-seo/ /etc/nginx/docs/
# Review images (DOCS_REVIEW=1, every branch except main) send X-Robots-Tag: noindex on every response,
# including llms.txt, sitemap and images. Production images send nothing. See SEO-URLS.md.
ARG DOCS_REVIEW=0
RUN mkdir -p /etc/nginx/docs && \
    if [ "$DOCS_REVIEW" = "1" ]; then \
      echo 'add_header X-Robots-Tag "noindex, nofollow, noarchive" always;' > /etc/nginx/docs/robots-header.conf; \
    else \
      echo '# production image: indexable, no X-Robots-Tag' > /etc/nginx/docs/robots-header.conf; \
    fi
EXPOSE 5000
CMD ["nginx", "-g", "daemon off;"]

