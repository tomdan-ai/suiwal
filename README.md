# SuiWal - Decentralized Blob Storage on Walrus

SuiWal is a decentralized blob storage application built on the Sui blockchain using Walrus for storage and Move smart contracts for management.

## Overview

This project demonstrates how to:
- Upload files (blobs) to Walrus decentralized storage
- Create NFTs representing the stored blobs using Move contracts
- Provide a simple web UI for file uploads and management

## Architecture

- **Frontend**: HTML/CSS/JavaScript web application
- **Storage**: Walrus decentralized storage system
- **Blockchain**: Sui blockchain with Move smart contracts
- **Wallet**: Sui Wallet extension for transaction signing

## Prerequisites

1. **Sui CLI**: Install the Sui command-line interface
   ```bash
   # Install Sui CLI (follow official documentation)
   # https://docs.sui.io/guides/developer/getting-started/sui-install
   ```

2. **Sui Wallet**: Install the Sui Wallet browser extension
   - Chrome: https://chrome.google.com/webstore/detail/sui-wallet/opcgpfmipidbgpenhmajoajpbobppdil
   - Firefox: https://addons.mozilla.org/en-US/firefox/addon/sui-wallet/

3. **Node.js**: For running the web application locally
   ```bash
   # Install Node.js (version 16 or higher)
   ```

## Setup Instructions

### 1. Clone and Setup Project

```bash
git clone <repository-url>
cd suiwal
```

### 2. Install Dependencies

```bash
# No npm dependencies for this simple version
# In production, you might want to add:
# npm install @mysten/sui.js @mysten/walrus.js
```

### 3. Configure Sui Environment

```bash
# Set up Sui testnet
sui client switch --env testnet

# Create a new Sui address (if you don't have one)
sui client new-address ed25519

# Switch to your address
sui client switch --address <your-address>
```

### 4. Deploy Move Contracts

```bash
cd move

# Build the contract
sui move build

# Publish the contract to testnet
sui client publish --gas-budget 10000000
```

Note the package ID from the publish output - you'll need it for the frontend.

### 5. Run the Web Application

```bash
# For development, you can use a simple HTTP server
# Install http-server globally
npm install -g http-server

# Run the server
http-server . -p 3000

# Open http://localhost:3000 in your browser
```

## Usage

### Uploading a Blob

1. Open the web application in your browser
2. Connect your Sui Wallet
3. Select a file to upload
4. Enter a name for your blob
5. Click "Upload to Walrus"
6. Approve the transaction in your wallet

### Viewing Uploaded Blobs

- All uploaded blobs are listed in the "Uploaded Blobs" section
- Click "View on Walrus" to access the blob (in production)

## Technical Details

### Move Contract

The `blob_manager.move` contract provides:

- `Blob` struct: Represents a stored blob with metadata
- `mint_blob()`: Creates and transfers a blob NFT
- `transfer_blob()`: Transfers ownership of a blob NFT

### Walrus Integration

Walrus is Sui's decentralized storage system that provides:
- Permanent storage for blobs
- Content addressing via blob IDs
- Decentralized access without single points of failure

### Frontend Architecture

- **HTML**: Simple form-based interface
- **CSS**: Modern, responsive design
- **JavaScript**: Handles file uploads and Sui interactions

## Development Notes

### Current Limitations

- Uses mock Walrus upload (simulated)
- Local storage for blob metadata (should use Sui objects)
- No error handling for network issues
- Basic UI without advanced features

### Production Improvements

1. **Real Walrus Integration**:
   ```javascript
   // Use official Walrus SDK
   import { WalrusClient } from '@mysten/walrus.js';

   const walrus = new WalrusClient();
   const blobId = await walrus.upload(fileBlob);
   ```

2. **Contract Integration**:
   - Use actual contract calls instead of simulation
   - Handle gas fees and transaction errors

3. **Enhanced UI**:
   - File preview before upload
   - Progress indicators
   - Batch uploads
   - Search and filtering

## API Reference

### Move Contract Functions

```move
// Create a new blob NFT
public entry fun mint_blob(
    name: vector<u8>,
    blob_id: vector<u8>,
    recipient: address,
    ctx: &mut TxContext
)

// Transfer blob ownership
public entry fun transfer_blob(
    blob: Blob,
    recipient: address,
    ctx: &mut TxContext
)
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Disclaimer

This is a demonstration project. Use at your own risk. Always test thoroughly before deploying to mainnet.