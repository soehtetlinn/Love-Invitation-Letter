// Site closed: nothing can be submitted or read. Saved entries stay in Netlify Blobs.
export default async () => Response.json({ error: 'Access denied' }, { status: 403 });
