#!/bin/bash

# Write the SSH private key to a file
echo "$SSH_PRIVATE_KEY" >key.pem

# Set correct permissions for the SSH key file
chmod 600 key.pem

# SSH into the server and deploy the application
echo "Starting deployment on the server..."

# Copy docker-compose.yml to the server
echo "Copying docker-compose.yml to the server..."
scp -i key.pem -o StrictHostKeyChecking=no ./Dockerfile .env $SERVER_USER@$SERVER_IP:/home/hublots/admin/

# SSH into the server and execute docker-compose commands
echo "Running docker-compose commands on the server..."
ssh -i key.pem -T -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP <<'EOF'
  # Change to the target directory where docker-compose.yml is located
  mkdir -p /home/hublots/admin/
  cd /home/hublots/admin/

  # Source the .env file to export variables
  if [ -f .env ]; then
    source .env
  else
    echo ".env file not found."
    exit 1
  fi

  # login to container registry
  echo "$REGISTRY_PASSWORD" | docker login "$CONTAINER_REGISTRY" -u "$REGISTRY_USERNAME" --password-stdin

  # Pull the latest Docker images
  docker pull $CONTAINER_REGISTRY/$REGISTRY_USERNAME/hublots-admin:latest

  # Stop and remove existing containers
  docker rm -f hublots_admin

  # Start the containers in detached mode
  docker run -d --name hublots_admin -p 4200:3000 $CONTAINER_REGISTRY/$REGISTRY_USERNAME/hublots-admin:latest
EOF

# Capture the exit status of the SSH command
EXIT_STATUS=$?

# Check if the remote script executed successfully
if [ $EXIT_STATUS -ne 0 ]; then
  echo "Deployment failed. Exiting."
  exit $EXIT_STATUS
fi

echo "Deployment completed!"
