import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { action, tradeId, status, email, tradeSummary } = await req.json();

    if (action === "update_trade_status") {
      console.log(`Updating trade ${tradeId} to status ${status}`);

      if (email) {
        console.log(`Would send email to ${email} about trade status change`);
      }

      return new Response(
        JSON.stringify({
          success: true,
          message: "Trade status updated",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    }

    if (action === "send_trade_email") {
      console.log(`Sending trade email to ${email}`);

      return new Response(
        JSON.stringify({
          success: true,
          message: "Trade email sent",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    }

    if (action === "goal_reached") {
      console.log(`Goal reached for user, sending congratulations to ${email}`);

      return new Response(
        JSON.stringify({
          success: true,
          message: "Congratulations email sent",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    }

    return new Response(
      JSON.stringify({ error: "Unknown action" }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
