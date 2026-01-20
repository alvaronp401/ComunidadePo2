
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const RESET = '\x1b[0m';

async function deleteTestUser() {
    console.log(`${GREEN}🗑 Deleting Test User (user1)...${RESET}`);

    const baseUrl = 'http://localhost:8081';
    const adminUser = 'admin';
    const adminPass = 'admin';

    try {
        // 1. Get Admin Token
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
        const authHeader = { 'Authorization': `Bearer ${access_token}` };

        // 2. Find User
        const usersResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/users?username=user1`, { headers: authHeader });
        const users = await usersResp.json();

        if (users.length === 0) {
            console.log(`${GREEN}✔ User 'user1' already deleted or does not exist.${RESET}`);
            return;
        }

        const userId = users[0].id;

        // 3. Delete User
        const deleteResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/users/${userId}`, {
            method: 'DELETE',
            headers: authHeader
        });

        if (deleteResp.ok) {
            console.log(`${GREEN}✔ User 'user1' deleted successfully.${RESET}`);
        } else {
            console.error(`${RED}❌ Failed to delete used: ${deleteResp.statusText}${RESET}`);
        }

    } catch (error) {
        console.error(`${RED}❌ Error: ${error.message}${RESET}`);
    }
}

deleteTestUser();
