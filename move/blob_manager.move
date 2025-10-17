module suiwal_addr::blob_manager {
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};
    use std::string::{Self, String};

    /// A struct representing a blob stored on Walrus
    public struct Blob has key, store {
        id: UID,
        name: String,
        blob_id: String, // Walrus blob ID
        owner: address,
    }

    /// Create a new blob record
    public fun create_blob(
        name: vector<u8>,
        blob_id: vector<u8>,
        ctx: &mut TxContext
    ): Blob {
        let blob = Blob {
            id: object::new(ctx),
            name: string::utf8(name),
            blob_id: string::utf8(blob_id),
            owner: tx_context::sender(ctx),
        };
        blob
    }

    /// Mint and transfer a blob NFT
    public entry fun mint_blob(
        name: vector<u8>,
        blob_id: vector<u8>,
        recipient: address,
        ctx: &mut TxContext
    ) {
        let blob = create_blob(name, blob_id, ctx);
        transfer::transfer(blob, recipient);
    }

    /// Get blob information
    public fun get_blob_info(blob: &Blob): (&String, &String, address) {
        (&blob.name, &blob.blob_id, blob.owner)
    }

    /// Transfer blob ownership
    public entry fun transfer_blob(
        blob: Blob,
        recipient: address,
        _ctx: &mut TxContext
    ) {
        transfer::transfer(blob, recipient);
    }
}