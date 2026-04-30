import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const orderItemSchema = z.object({
  productId: z.string().min(1).max(64),
  name: z.string().min(1).max(200),
  quantity: z.number().int().min(1).max(100),
  price: z.number().min(0).max(1_000_000),
});

const orderSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(5).max(30),
  address: z.string().trim().min(3).max(500),
  items: z.array(orderItemSchema).min(1).max(100),
  totalPrice: z.number().min(0.01).max(10_000_000),
});

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => orderSchema.parse(input))
  .handler(async ({ data }) => {
    const { error, data: row } = await supabaseAdmin
      .from("orders")
      .insert({
        full_name: data.fullName,
        phone: data.phone,
        address: data.address,
        items: data.items,
        total_price: data.totalPrice,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[placeOrder] insert error:", error);
      return { success: false as const, error: "Could not save order. Please try again." };
    }

    return { success: true as const, orderId: row.id };
  });
