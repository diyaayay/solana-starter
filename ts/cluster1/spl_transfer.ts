import { Commitment, Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"
import wallet from "../turbin3-wallet.json"
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";

// We're going to import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

// Mint address
const mint = new PublicKey("FkhfUBnbKTs9bzmjELULPLNu27QNbRKgGpbYWvsbEcso");

// Recipient address
const to = new PublicKey("zUrwhaWq1bUPL6FgRBnmbhRyxaUP9rhBRmao1q3h61V");

(async () => {
    try {
        // Get the token account of the fromWallet address, and if it does not exist, create it
        const sourceAta =await getOrCreateAssociatedTokenAccount(connection, keypair,mint,keypair.publicKey);
        const toWalletATA =await getOrCreateAssociatedTokenAccount(connection, keypair,mint,to);
        // Get the token account of the toWallet address, and if it does not exist, create it
        const tx = await transfer(connection, keypair,sourceAta.address,toWalletATA.address,keypair,10);
        // Transfer the new token to the "toTokenAccount" we just created
       
        console.log(`txid: ${tx}`);
    } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();