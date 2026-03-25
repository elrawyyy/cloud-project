#!/bin/bash

echo "====================================="
echo "  AWS Webapp EC2 Automated Deploy "
echo "====================================="

# 1. Update system packages
echo "--> Updating server packages..."
sudo apt update && sudo apt upgrade -y

# 2. Install Node.js v20 and Git
echo "--> Installing Node.js and dependencies..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git

# 3. Install PM2 (Process Manager) globally
echo "--> Installing PM2..."
sudo npm install -g pm2

# 4. Install Next.js dependencies
echo "--> Installing project dependencies..."
npm install

# 5. Build Next.js application
echo "--> Building the Next.js Production App..."
npm run build

# 6. Start the server using PM2
echo "--> Starting 'aws-webapp' via PM2..."
pm2 restart aws-webapp || pm2 start npm --name "aws-webapp" -- run start

# 7. Map public Port 80 (HTTP) to internal Port 3000
echo "--> Setting up port forwarding (Port 80 -> 3000)..."
sudo iptables -t nat -A PREROUTING -p tcp --dport 80 -j REDIRECT --to-port 3000

# Optionally save iptables rules to persist formatting on reboot
sudo DEBIAN_FRONTEND=noninteractive apt install -y iptables-persistent
sudo netfilter-persistent save

# Setup PM2 Startup Script
pm2 save
pm2 startup ubuntu -u ubuntu --hp /home/ubuntu | tail -n 1 | sudo bash

echo "====================================="
echo " Deployment Step Complete!"
echo " IMPORTANT: Have you created your .env.local file?"
echo " If not, please run 'nano .env.local' and paste your valid AWS keys."
echo " Then, run 'pm2 restart aws-webapp' to apply the new keys."
echo "====================================="
