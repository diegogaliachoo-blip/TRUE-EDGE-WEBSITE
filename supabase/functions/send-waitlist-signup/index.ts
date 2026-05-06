import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const NOTIFY_EMAIL = Deno.env.get("WAITLIST_NOTIFY_EMAIL") ?? "truedgeacademy@gmail.com";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (record.count >= RATE_LIMIT_MAX_REQUESTS) return false;
  record.count++;
  return true;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitizeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIP =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(clientIP)) {
      return new Response(
        JSON.stringify({ status: "error", error: "Too many requests. Please try again later." }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } },
      );
    }

    const body = (await req.json().catch(() => ({}))) as { email?: string; source?: string };
    const rawEmail = (body.email ?? "").trim().toLowerCase();
    const source = (body.source ?? "true_edge_app").slice(0, 64);

    if (!rawEmail || !isValidEmail(rawEmail) || rawEmail.length > 255) {
      return new Response(
        JSON.stringify({ status: "error", error: "Invalid email format" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } },
      );
    }

    // Insert into waitlist
    const { error: insertError } = await supabase
      .from("waitlist")
      .insert({ email: rawEmail, source });

    if (insertError) {
      // Postgres unique violation
      if ((insertError as { code?: string }).code === "23505") {
        return new Response(
          JSON.stringify({ status: "already_exists" }),
          { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } },
        );
      }
      console.error("Waitlist insert error:", insertError);
      return new Response(
        JSON.stringify({ status: "error", error: "Could not save signup" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } },
      );
    }

    // Notify owner via Resend (best-effort; do not fail the signup if email fails)
    if (RESEND_API_KEY) {
      try {
        const safeEmail = sanitizeHtml(rawEmail);
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "True Edge App <onboarding@resend.dev>",
            to: [NOTIFY_EMAIL],
            subject: "Nuevo registro — True Edge App Waitlist",
            html: `
              <h2>Nuevo registro en la lista de espera</h2>
              <p><strong>Email:</strong> ${safeEmail}</p>
              <p><strong>Source:</strong> ${sanitizeHtml(source)}</p>
              <hr>
              <p style="color:#888;font-size:12px;">
                Notificación automática desde la página /waitlist de True Edge.
              </p>
            `,
          }),
        });
      } catch (e) {
        console.error("Resend notification failed:", e);
      }
    }

    return new Response(
      JSON.stringify({ status: "ok" }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } },
    );
  } catch (e) {
    console.error("Waitlist function error:", e);
    return new Response(
      JSON.stringify({ status: "error", error: "Unexpected error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } },
    );
  }
};

serve(handler);
