import { json } from "../_lib/auth.js";
export async function onRequestPost({request,env}) {
  let body; try { body=await request.json(); } catch { return json({error:"Invalid request."},400); }
  const choice=body.choice;
  if (choice!=="Attending" && choice!=="Unable to attend") return json({error:"Please choose one of the RSVP options."},400);
  if (!env.RSVP_WEBHOOK_URL || !env.RSVP_WEBHOOK_TOKEN) return json({error:"RSVP storage is not configured yet. Please contact the hosts directly."},503);
  try {
    const upstream=await fetch(env.RSVP_WEBHOOK_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({choice,submittedAt:new Date().toISOString(),source:"Sahil & Ujala wedding invitation",token:env.RSVP_WEBHOOK_TOKEN})});
    if (!upstream.ok) return json({error:"We could not save your response. Please try again later."},502);
    const result = await upstream.json().catch(() => null);
    if (!result || result.ok !== true) return json({error:"The RSVP service did not confirm that your response was saved."},502);
    return json({ok:true});
  } catch { return json({error:"We could not reach RSVP storage. Please try again later."},502); }
}
