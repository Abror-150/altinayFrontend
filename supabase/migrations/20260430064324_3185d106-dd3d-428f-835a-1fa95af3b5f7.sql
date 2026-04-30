
DROP POLICY "Anyone can place an order" ON public.orders;

CREATE POLICY "Anyone can place a valid order"
ON public.orders
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(full_name) BETWEEN 2 AND 100
  AND char_length(phone) BETWEEN 5 AND 30
  AND char_length(address) BETWEEN 3 AND 500
  AND total_price > 0
  AND total_price < 100000000
  AND jsonb_typeof(items) = 'array'
  AND jsonb_array_length(items) > 0
  AND jsonb_array_length(items) <= 100
);
