#!/usr/bin/env bash
set -euo pipefail

echo "Preparing the DFFE library system for AWS Lightsail deployment."
echo "This starter script configures an Ubuntu-based deployment for the current application stack."

echo "1. Update OS packages"
sudo apt-get update


echo "2. Install Docker and dependencies"
sudo apt-get install -y docker.io docker-compose-plugin nginx


echo "3. Build the application image"
sudo docker compose -f docker-compose.yml up -d --build

echo "4. Validate service health"
curl -f http://localhost:4000/api/health || true
