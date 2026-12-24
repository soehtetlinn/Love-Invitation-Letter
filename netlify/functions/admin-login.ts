// Site closed: admin login is disabled.
export default async () => Response.json({ error: 'Access denied' }, { status: 403 });
