
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const RESET = '\x1b[0m';

async function fixRoles() {
    console.log(`${GREEN}🚀 Starting Role Fix...${RESET}`);

    const baseUrl = 'http://localhost:8081';
    const adminUser = 'admin';
    const adminPass = 'admin';

    try {
        // 1. Get Admin Token
        console.log('🔑 Authenticating as Admin...');
        const tokenResp = await fetch(`${baseUrl}/realms/master/protocol/openid-connect/token`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                username: adminUser,
                password: adminPass,
                grant_type: 'password',
                client_id: 'admin-cli'
            })
        });

        if (!tokenResp.ok) throw new Error(`Failed to login: ${tokenResp.statusText}`);
        const { access_token } = await tokenResp.json();
        const authHeader = {
            'Authorization': `Bearer ${access_token}`,
            'Content-Type': 'application/json'
        };

        // 2. Ensure Roles Exist
        const roles = ["admin", "user"];
        for (const roleName of roles) {
            console.log(`Checking role: ${roleName}...`);
            const createResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/roles`, {
                method: 'POST',
                headers: authHeader,
                body: JSON.stringify({ name: roleName })
            });

            if (createResp.status === 409) {
                console.log(`${GREEN}✔ Role "${roleName}" already exists.${RESET}`);
            } else if (createResp.ok) {
                console.log(`${GREEN}✔ Role "${roleName}" created!${RESET}`);
            } else {
                console.error(`${RED}❌ Failed to create role "${roleName}": ${createResp.statusText}${RESET}`);
            }
        }

        // 3. Find User
        console.log('🔍 Finding Alvaro...');
        const usersResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/users?username=alvaro`, { headers: authHeader });
        const users = await usersResp.json();

        // Filter by email just to be sure if username doesn't match perfectly, though search usually by username
        const user = users.find(u => u.email === 'alvaro.noronhap076@gmail.com' || u.username === 'admin');

        if (!user) {
            console.error(`${RED}❌ User 'alvaro.noronhap076@gmail.com' or 'admin' not found!${RESET}`);
            return;
        }
        console.log(`${GREEN}✔ User found: ${user.username} (${user.id})${RESET}`);

        // 4. Assign Admin Role
        console.log('🛡 Assigning Admin Role...');
        // Get Role Representation
        const rolesResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/roles/admin`, { headers: authHeader });
        if (!rolesResp.ok) throw new Error("Could not fetch admin role details");
        const adminRole = await rolesResp.json();

        const assignResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/users/${user.id}/role-mappings/realm`, {
            method: 'POST',
            headers: authHeader,
            body: JSON.stringify([adminRole])
        });

        if (assignResp.ok) {
            console.log(`${GREEN}✨ SUCCESS! 'admin' role assigned to ${user.username}.${RESET}`);
        } else {
            console.error(`${RED}❌ Failed to assign role.${RESET}`);
        }

    } catch (error) {
        console.error(`${RED}❌ Error: ${error.message}${RESET}`);
        console.error(error);
    }
}

fixRoles();
