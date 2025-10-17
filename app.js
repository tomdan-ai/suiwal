// SuiWal - Blob Storage on Walrus
class SuiWalApp {
    constructor() {
        this.provider = null;
        this.signer = null;
        this.blobs = [];
        this.init();
    }

    async init() {
        try {
            // Initialize Sui provider
            this.provider = new SuiClient({
                url: 'https://fullnode.testnet.sui.io:443'
            });

            // Check if wallet is connected
            if (window.suiWallet) {
                this.signer = window.suiWallet;
                this.updateStatus('Wallet connected', 'success');
            } else {
                this.updateStatus('Please install Sui Wallet extension', 'error');
            }

            this.setupEventListeners();
            this.loadBlobs();
        } catch (error) {
            console.error('Initialization error:', error);
            this.updateStatus('Failed to initialize: ' + error.message, 'error');
        }
    }

    setupEventListeners() {
        const form = document.getElementById('uploadForm');
        form.addEventListener('submit', (e) => this.handleUpload(e));
    }

    async handleUpload(event) {
        event.preventDefault();

        if (!this.signer) {
            this.updateStatus('Please connect your Sui wallet first', 'error');
            return;
        }

        const fileInput = document.getElementById('fileInput');
        const blobNameInput = document.getElementById('blobName');
        const file = fileInput.files[0];
        const blobName = blobNameInput.value.trim();

        if (!file || !blobName) {
            this.updateStatus('Please select a file and enter a name', 'error');
            return;
        }

        try {
            this.updateStatus('Uploading to Walrus...', '');
            const uploadBtn = document.getElementById('uploadBtn');
            uploadBtn.disabled = true;

            // Convert file to blob
            const fileBlob = new Blob([file], { type: file.type });

            // Upload to Walrus (simplified - in real implementation, use Walrus SDK)
            const blobId = await this.uploadToWalrus(fileBlob);

            // Mint blob NFT on Sui
            await this.mintBlobNFT(blobName, blobId);

            this.updateStatus('Blob uploaded successfully!', 'success');
            this.loadBlobs();

            // Reset form
            fileInput.value = '';
            blobNameInput.value = '';

        } catch (error) {
            console.error('Upload error:', error);
            this.updateStatus('Upload failed: ' + error.message, 'error');
        } finally {
            document.getElementById('uploadBtn').disabled = false;
        }
    }

    async uploadToWalrus(fileBlob) {
        // This is a simplified version. In production, use the official Walrus SDK
        // For now, we'll simulate the upload and return a mock blob ID
        console.log('Uploading to Walrus:', fileBlob);

        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Return mock blob ID
        return 'walrus_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    async mintBlobNFT(name, blobId) {
        // This would interact with the Move contract
        // For now, we'll simulate the transaction
        console.log('Minting blob NFT:', { name, blobId });

        // Simulate transaction delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Store locally for demo
        const blob = {
            id: Date.now().toString(),
            name: name,
            blobId: blobId,
            timestamp: new Date().toISOString()
        };

        this.blobs.push(blob);
        localStorage.setItem('suiwal_blobs', JSON.stringify(this.blobs));
    }

    loadBlobs() {
        // Load from localStorage for demo
        const stored = localStorage.getItem('suiwal_blobs');
        if (stored) {
            this.blobs = JSON.parse(stored);
        }

        this.renderBlobs();
    }

    renderBlobs() {
        const blobList = document.getElementById('blobList');
        blobList.innerHTML = '';

        if (this.blobs.length === 0) {
            blobList.innerHTML = '<p>No blobs uploaded yet.</p>';
            return;
        }

        this.blobs.forEach(blob => {
            const blobElement = document.createElement('div');
            blobElement.className = 'blob-item';
            blobElement.innerHTML = `
                <h3>${blob.name}</h3>
                <p><strong>Blob ID:</strong> ${blob.blobId}</p>
                <p><strong>Uploaded:</strong> ${new Date(blob.timestamp).toLocaleString()}</p>
                <p><a href="#" class="blob-link" onclick="app.viewBlob('${blob.blobId}')">View on Walrus</a></p>
            `;
            blobList.appendChild(blobElement);
        });
    }

    viewBlob(blobId) {
        // In production, this would redirect to Walrus gateway
        alert(`Viewing blob: ${blobId}\n\nIn production, this would open the blob from Walrus decentralized storage.`);
    }

    updateStatus(message, type) {
        const statusDiv = document.getElementById('status');
        statusDiv.textContent = message;
        statusDiv.className = type;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SuiWalApp();
});