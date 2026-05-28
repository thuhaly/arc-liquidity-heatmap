require('dotenv').config();
const { createPublicClient, http } = require('viem');

const client = createPublicClient({
  transport: http(process.env.ARC_RPC_URL || 'https://rpc.testnet.arc.network'),
});

async function main() {
  const block = await client.getBlockNumber();
  console.log('[arc-liquidity-heatmap] latest block:', block.toString());
  console.log('TODO: aggregate pool depth + render heatmap JSON');
}

main().catch(console.error);
