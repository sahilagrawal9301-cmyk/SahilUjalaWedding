import { isAdmin, json } from "../_lib/auth.js";
const DEFAULT_CONTENT = {
  welcome: "Together with our families, we invite you to be part of our forever.",
  couple: { groom:"Sahil Agrawal", bride:"Ujala Bhojania", hashtag:"#FromTrekToUS" },
  parents: { groom:"Deepak Agrawal & Rashmi Agrawal", bride:"Shyam Sundar Bhojania & Priti Bhojania", groomGrandparents:"Late Ram Bilas Agrawal & Gayatri Devi Agrawal", brideGrandparents:"Late Biharilal Bhojania & Late Geeta Devi Bhojania" },
  dates: "10–11 February 2027",
  venue: { name:"Hotel Siddhartha Vilasa", location:"Bhairahawa, Nepal", mapUrl:"https://www.google.com/maps/search/?api=1&query=Hotel+Siddhartha+Vilasa+Bhairahawa+Nepal" },
  events: [
    {name:"Mayra", date:"10 February 2027", time:"10:00 AM", description:"A beautiful celebration of family traditions, blessings and the special bond between loved ones."},
    {name:"Ring Ceremony & Sangeet Night", date:"10 February 2027", time:"6:00 PM", description:"An evening of promises, music, dance and endless celebrations as two hearts come together."},
    {name:"Haldi Carnival", date:"11 February 2027", time:"10:00 AM", description:"A splash of yellow, a whole lot of laughter and beautiful moments filled with love and blessings."},
    {name:"Varmala & Reception", date:"11 February 2027", time:"6:00 PM", description:"The moment two souls begin their forever, celebrated with the love and blessings of everyone who matters."},
    {"name":"Phera","date":"12 February 2027","time":"1:00 AM","hideDate":true,"description":"Sacred vows that bind us together for a lifetime."}
  ],
  story: "Some journeys begin with a destination. Ours began on a trek.\n\nWhat started as a group adventure with common friends soon turned into something neither of us had planned. Somewhere between conversations, laughter and shared moments, two strangers became good friends.\n\nAnd before we knew it, friendship blossomed into something more. We discovered feelings for each other, took a chance on love, and began a journey together.\n\nNearly four and a half years of dating later, countless memories, little adventures and endless moments have brought us to this beautiful chapter.\n\nFrom meeting on a trek to walking towards forever, our journey has always been about finding our way together.\n\nAnd now, the next adventure begins…",
  gallery: [],
  musicUrl: "",
  rsvpEnabled: false
};
export async function onRequestGet({request,env}) {
  const admin = await isAdmin(request,env);
  const stored = env.CONTENT_KV ? await env.CONTENT_KV.get("wedding-content","json") : null;
  const content=stored || DEFAULT_CONTENT;
  // Correct legacy saved family details without overwriting other admin edits.
  const couple={...content.couple};
  const parents={...content.parents};
  if(couple.bride==="Ujala Bansal") couple.bride="Ujala Bhojania";
  if(parents.bride==="Sitaram Bansal & Priti Bansal" || parents.bride==="Sitaram Bhojania & Priti Bhojania") parents.bride="Shyam Sundar Bhojania & Priti Bhojania";
  if(parents.brideGrandparents==null || parents.brideGrandparents==='Biharilal Bhojania & Geeta Devi Bhojania') parents.brideGrandparents=DEFAULT_CONTENT.parents.brideGrandparents;
  // Apply the confirmed after-midnight Phera schedule to legacy KV content too.
  const events=Array.isArray(content.events)?content.events.map(e=>/phera/i.test(e.name||'')?{...e,date:"12 February 2027",time:"1:00 AM",hideDate:true}:e):DEFAULT_CONTENT.events;
  return json({content:{...content,couple,parents,events,rsvpEnabled:false}, saved:Boolean(stored), admin});
}
export async function onRequestPut({request,env}) {
  if (!(await isAdmin(request,env))) return json({error:"Unauthorized."},401);
  if (!env.CONTENT_KV) return json({error:"Content storage is not configured. Add a KV namespace binding named CONTENT_KV."},503);
  let body; try { body=await request.json(); } catch { return json({error:"Invalid JSON."},400); }
  const c=body.content;
  if (!c || typeof c!=="object" || !Array.isArray(c.events) || c.events.length>20) return json({error:"Content format is invalid. Events must be an array of up to 20 items."},400);
  const serialized=JSON.stringify(c);
  if (serialized.length>100000) return json({error:"Content is too large (100 KB maximum)."},413);
  await env.CONTENT_KV.put("wedding-content",serialized);
  return json({ok:true,saved:true});
}
