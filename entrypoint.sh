#!/bin/sh
set -e

if [ "$1" = "migrate" ]; then
    exec node src/command.js migrate
fi

exec "$@"