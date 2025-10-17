#!/bin/bash

# SuiWal Move Contract Deployment Script

echo "🚀 Deploying SuiWal Move Contract to Sui Testnet"

# Check if sui CLI is installed
if ! command -v sui &> /dev/null; then
    echo "❌ Sui CLI not found. Please install it first:"
    echo "   https://docs.sui.io/guides/developer/getting-started/sui-install"
    exit 1
fi

# Switch to testnet
echo "🌐 Switching to Sui testnet..."
sui client switch --env testnet

# Build the contract
echo "🔨 Building Move contract..."
cd move
sui move build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

# Publish the contract
echo "📦 Publishing contract..."
sui client publish --gas-budget 10000000

if [ $? -eq 0 ]; then
    echo "✅ Contract deployed successfully!"
    echo "📋 Copy the package ID from above and update your frontend configuration."
else
    echo "❌ Deployment failed!"
    exit 1
fi