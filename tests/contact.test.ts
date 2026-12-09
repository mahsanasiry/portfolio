import { afterEach, describe, expect, it, vi } from "vitest";
import { messageSchema, sendMessage } from "@/lib/contact";

const message = { name: "Ada", email: "ada@example.com", message: "Hello, are you available?" };

afterEach(() => vi.unstubAllGlobals());

describe("contact form", () => {
  it("accepts a complete message and rejects a bad one", () => {
    expect(messageSchema.safeParse(message).success).toBe(true);
    expect(messageSchema.safeParse({ name: " ", email: "ada", message: "hi" }).success).toBe(false);
  });

  it("succeeds only when the service confirms it", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ success: true })));
    await expect(sendMessage("key", message)).resolves.toBeUndefined();

    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ success: false }, { status: 400 })));
    await expect(sendMessage("key", message)).rejects.toThrow();
  });
});
