import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const users = [
      { email: "admin@company.com", password: "Admin@123", full_name: "Super Admin", role: "admin" },
      { email: "manager1@company.com", password: "Manager@123", full_name: "Manager One", role: "manager" },
      { email: "employee1@company.com", password: "Employee@123", full_name: "Employee One", role: "employee" },
    ];

    const results = [];
    for (const u of users) {
      // Check if user exists
      const { data: existingUsers } = await admin.auth.admin.listUsers();
      const existing = existingUsers?.users?.find((eu: any) => eu.email === u.email);
      
      let userId: string;
      if (existing) {
        userId = existing.id;
        results.push({ email: u.email, status: "already exists", id: userId });
      } else {
        const { data, error } = await admin.auth.admin.createUser({
          email: u.email,
          password: u.password,
          email_confirm: true,
          user_metadata: { full_name: u.full_name },
        });
        if (error) { results.push({ email: u.email, error: error.message }); continue; }
        userId = data.user.id;
        results.push({ email: u.email, status: "created", id: userId });
      }

      // Ensure role exists
      const { data: existingRole } = await admin.from("user_roles").select("id").eq("user_id", userId).single();
      if (!existingRole) {
        await admin.from("user_roles").insert({ user_id: userId, role: u.role });
      } else {
        await admin.from("user_roles").update({ role: u.role }).eq("user_id", userId);
      }
    }

    return new Response(JSON.stringify({ success: true, results }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
