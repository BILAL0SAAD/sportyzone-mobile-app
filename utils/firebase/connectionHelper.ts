// Create file: utils/firebase/connectionHelper.ts

import { disableNetwork, enableNetwork } from "firebase/firestore";
import { db } from "../../firebase/config";

export class FirestoreConnectionHelper {
  static async forceReconnect(): Promise<boolean> {
    try {
      console.log("🔄 Forcing Firestore reconnection...");

      // Disable then re-enable network
      await disableNetwork(db);
      console.log("📴 Network disabled");

      await new Promise((resolve) => setTimeout(resolve, 1000)); // Wait 1 second

      await enableNetwork(db);
      console.log("📶 Network re-enabled");

      return true;
    } catch (error) {
      console.error("❌ Force reconnect failed:", error);
      return false;
    }
  }

  static async waitForConnection(maxRetries = 5): Promise<boolean> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        console.log(`🔄 Connection attempt ${i + 1}/${maxRetries}`);

        await enableNetwork(db);
        console.log("✅ Connection successful");
        return true;
      } catch (error) {
        console.log(`❌ Attempt ${i + 1} failed, retrying...`);
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Wait 2 seconds
      }
    }

    console.error("❌ All connection attempts failed");
    return false;
  }
}
