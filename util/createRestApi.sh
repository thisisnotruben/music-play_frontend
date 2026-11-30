#!/bin/bash

wget -O api-docs.json https://music-play-backend-demo.rarlog.me/v3/api-docs

npx @openapitools/openapi-generator-cli generate \
    -i api-docs.json \
    -g typescript-fetch \
    -o ../src/scripts/api
