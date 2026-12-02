import { describe, it, expect } from "vitest";
import { createDemoClient } from "../demo/demo-db";
import { rpc } from "../demo/rpc";
import { seed } from "../demo/seed";

const client = () => createDemoClient({ seed: structuredClone(seed), rpc, latency: [0, 0] });

describe("mover_caja_a_piso", () => {
  it("moves the whole box to the floor and frees the rack", async () => {
    const db = client();
    const caja = seed.cajas.find((c) => c.cantidad > 0);
    const { error } = await db.rpc("mover_caja_a_piso", { caja_id: caja.id });
    expect(error).toBeNull();

    const { data: piso } = await db.from("piso").select("cantidad").eq("codigo_barras", caja.codigo_barras);
    expect(piso.at(-1).cantidad).toBe(caja.cantidad);

    const { data: rack } = await db.from("racks").select("ocupado").eq("id", caja.rack_id).single();
    const otherBoxes = seed.cajas.filter((c) => c.rack_id === caja.rack_id && c.id !== caja.id && c.cantidad > 0);
    expect(rack.ocupado).toBe(otherBoxes.length > 0);
  });

  it("rejects an empty lot", async () => {
    const db = client();
    const caja = seed.cajas[0];
    await db.rpc("mover_caja_a_piso", { caja_id: caja.id });
    const { error } = await db.rpc("mover_caja_a_piso", { caja_id: caja.id });
    expect(error.message).toMatch(/ya no tiene producto/);
  });
});

describe("demo seed (mobile)", () => {
  it("only suggests free racks for pending put-aways", () => {
    const racks = Object.fromEntries(seed.racks.map((r) => [r.codigo_rack, r]));
    for (const p of seed.pendientes) {
      if (p.ubicacion !== "Piso") expect(racks[p.ubicacion].ocupado).toBe(false);
    }
  });
});
