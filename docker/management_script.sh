#!/command/with-contenv /usr/bin/bash
# shellcheck shell=bash

set -e

cd "${EDMS_SRC_DIR}"

if [[ $(id -u) == 0 ]]; then
	s6-setuidgid edms python3 manage.py management_command "$@"
elif [[ $(id -un) == "edms" ]]; then
	python3 manage.py management_command "$@"
else
	echo "Unknown user."
fi
