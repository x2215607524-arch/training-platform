#!/bin/sh
cd "$(dirname "$0")/../base-components" || exit 1
exec node ../.preview/node_modules/vite/bin/vite.js --host 127.0.0.1 --port 3335 --strictPort
