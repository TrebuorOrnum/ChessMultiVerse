export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname.startsWith("/room/")) {
      const roomId = url.pathname.split("/")[2];
      const id = env.ROOM.idFromName(roomId);
      const obj = env.ROOM.get(id);
      return obj.fetch(req);
    }

    return new Response("Chess server running");
  }
};

export class ChessRoom {
  constructor(state) {
    this.state = state;
    this.players = [];
    this.gameState = null;
  }

  async fetch(req) {
    if (req.method === "POST") {
      const data = await req.json();

      if (data.type === "join") {
        const color = this.players.length === 0 ? "w" : "b";
        this.players.push(color);
        return new Response(JSON.stringify({ color }), {
          headers: { "Content-Type": "application/json" }
        });
      }

      if (data.type === "move") {
        this.gameState = data.state;
        return new Response("ok");
      }

      if (data.type === "sync") {
        return new Response(JSON.stringify(this.gameState), {
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    return new Response("Invalid");
  }
}
