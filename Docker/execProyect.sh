#!/bin/bash

dockerExec="shop"
psDocker=$(docker ps 2>&1)

if [[ $psDocker == *"Cannot connect to the Docker daemon at"* ]]; then
    echo "Docker no está funcionando"
    exit 1
fi

docker start $dockerExec
docker exec -it $dockerExec /bin/bash
