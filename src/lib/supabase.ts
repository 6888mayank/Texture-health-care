import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function submitEnquiry(input: {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  productRequirement: string;
  message: string;
}) {
  const { error } = await supabase.from('business_enquiries').insert({
    name: input.name,
    business_name: input.businessName || null,
    phone: input.phone,
    email: input.email || null,
    product_requirement: input.productRequirement,
    message: input.message || null,
  });
  return error;
}
