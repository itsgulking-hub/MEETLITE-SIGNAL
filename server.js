// MeetLite signalling server (PeerJS). Free to run on Render.
const { PeerServer } = require("peer");
const port = Number(process.env.PORT) || 9000;
PeerServer({
  port,
  path: "/",
  key: "peerjs",
  proxied: true,          // needed behind Render's https proxy
  allow_discovery: false,
  corsOptions: { origin: true }
});
console.log("MeetLite signalling server running on port " + port);
