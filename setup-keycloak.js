
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const RESET = '\x1b[0m';

async function setup() {
    console.log(`${GREEN}🚀 Starting Keycloak Configuration...${RESET}`);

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
        console.log(`${GREEN}✔ Admin Token Acquired${RESET}`);

        const authHeader = {
            'Authorization': `Bearer ${access_token}`,
            'Content-Type': 'application/json'
        };

        // 2. Create Realm
        console.log('🏰 Creating Realm "refugio-realm"...');
        const realmResp = await fetch(`${baseUrl}/admin/realms`, {
            method: 'POST',
            headers: authHeader,
            body: JSON.stringify({
                id: "refugio-realm",
                realm: "refugio-realm",
                enabled: true,
                registrationAllowed: true,
                resetPasswordAllowed: true,
                rememberMe: true
            })
        });

        if (realmResp.status === 409) {
            console.log(`${GREEN}⚠ Realm already exists, skipping creation.${RESET}`);
        } else if (!realmResp.ok) {
            throw new Error(`Failed to create realm: ${realmResp.statusText}`);
        } else {
            console.log(`${GREEN}✔ Realm Created${RESET}`);
        }

        // 3. Create Frontend Client (Public)
        console.log('💻 Configuring Frontend Client...');
        const frontendClient = {
            clientId: "refugio-frontend",
            enabled: true,
            publicClient: true,
            directAccessGrantsEnabled: true,
            redirectUris: [
                "http://localhost:5173/*",
                "http://127.0.0.1:5173/*",
                "http://localhost:5174/*",
                "http://127.0.0.1:5174/*"
            ],
            webOrigins: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"]
        };

        const clientResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/clients`, {
            method: 'POST',
            headers: authHeader,
            body: JSON.stringify(frontendClient)
        });

        if (clientResp.status === 409) {
            console.log(`${GREEN}⚠ Frontend client exists. Updating configuration...${RESET}`);
            // Get ID first
            const clientsList = await (await fetch(`${baseUrl}/admin/realms/refugio-realm/clients?clientId=refugio-frontend`, { headers: authHeader })).json();
            const clientUuid = clientsList[0].id;

            await fetch(`${baseUrl}/admin/realms/refugio-realm/clients/${clientUuid}`, {
                method: 'PUT',
                headers: authHeader,
                body: JSON.stringify(frontendClient)
            });
            console.log(`${GREEN}✔ Frontend Client Updated${RESET}`);
        }
        else if (!clientResp.ok) throw new Error(`Failed to create frontend client`);
        else console.log(`${GREEN}✔ Frontend Client Created${RESET}`);

        // 4. Create Backend Client (Service)
        console.log('⚙ Configuring Backend Client...');
        const backendClient = {
            clientId: "refugio-backend",
            enabled: true,
            publicClient: false,
            secret: "secret", // Matches application.properties
            serviceAccountsEnabled: true,
            directAccessGrantsEnabled: false
        };

        const backendResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/clients`, {
            method: 'POST',
            headers: authHeader,
            body: JSON.stringify(backendClient)
        });

        if (backendResp.status === 409) console.log(`${GREEN}⚠ Backend client already exists.${RESET}`);
        else if (!backendResp.ok) throw new Error(`Failed to create backend client`);
        else console.log(`${GREEN}✔ Backend Client Created${RESET}`);

        // ==========================================
        // 4.5 Create Roles
        // ==========================================
        console.log('� Creating Roles...');
        const roles = ["student", "admin"];
        for (const roleName of roles) {
            const roleResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/roles`, {
                method: 'POST',
                headers: authHeader,
                body: JSON.stringify({ name: roleName })
            });
            if (roleResp.status === 409) console.log(`${GREEN}⚠ Role "${roleName}" already exists.${RESET}`);
            else if (!roleResp.ok) console.error(`${RED}Failed to create role ${roleName}${RESET}`);
            else console.log(`${GREEN}✔ Role "${roleName}" Created${RESET}`);
        }

        // Helper function to get User ID
        async function getUserId(username) {
            const resp = await fetch(`${baseUrl}/admin/realms/refugio-realm/users?username=${username}`, { headers: authHeader });
            const users = await resp.json();
            return users[0]?.id;
        }

        // Helper function to get Role data
        async function getRole(roleName) {
            const resp = await fetch(`${baseUrl}/admin/realms/refugio-realm/roles/${roleName}`, { headers: authHeader });
            return await resp.json();
        }

        // ==========================================
        // 5. Create Test User
        // ==========================================
        console.log('👤 Creating Test User (user1)...');
        // ... (User creation code remains same) ... 
        // Note: I am replacing the block so I need to put the user creation code back in.
        const userResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/users`, {
            method: 'POST',
            headers: authHeader,
            body: JSON.stringify({
                username: "user1",
                email: "user1@refugio.com",
                enabled: true,
                firstName: "User",
                lastName: "One",
                credentials: [{ type: "password", value: "123", temporary: false }]
            })
        });
        if (userResp.status === 409) console.log(`${GREEN}⚠ User already exists.${RESET}`);
        else if (!userResp.ok) throw new Error(`Failed to create user`);
        else console.log(`${GREEN}✔ Test User Created (user1 / 123)${RESET}`);

        // Assign 'student' role to user1
        const user1Id = await getUserId("user1");
        const studentRole = await getRole("student");
        if (user1Id && studentRole) {
            await fetch(`${baseUrl}/admin/realms/refugio-realm/users/${user1Id}/role-mappings/realm`, {
                method: 'POST',
                headers: authHeader,
                body: JSON.stringify([studentRole])
            });
            console.log(`${GREEN}✔ Role 'student' assigned to user1${RESET}`);
        }

        // ==========================================
        // 6. Create Admin User (Alvaro)
        // ==========================================
        console.log('👤 Creating Admin User (alvaro)...');
        const adminUserResp = await fetch(`${baseUrl}/admin/realms/refugio-realm/users`, {
            method: 'POST',
            headers: authHeader,
            body: JSON.stringify({
                username: "alvaro",
                email: "alvaro.noronhap076@gmail.com",
                enabled: true,
                firstName: "Alvaro",
                lastName: "Noronha",
                credentials: [{ type: "password", value: "admin123", temporary: false }]
            })
        });

        if (adminUserResp.status === 409) console.log(`${GREEN}⚠ Admin User already exists.${RESET}`);
        else if (!adminUserResp.ok) console.log(`${RED}⚠ Failed to create admin user: ${adminUserResp.statusText}${RESET}`);
        else console.log(`${GREEN}✔ Admin User Created (alvaro / admin123)${RESET}`);

        // Assign 'admin' AND 'student' role to alvaro
        const alvaroId = await getUserId("alvaro");
        const adminRole = await getRole("admin");
        if (alvaroId && adminRole && studentRole) {
            await fetch(`${baseUrl}/admin/realms/refugio-realm/users/${alvaroId}/role-mappings/realm`, {
                method: 'POST',
                headers: authHeader,
                body: JSON.stringify([adminRole, studentRole])
            });
            console.log(`${GREEN}✔ Roles 'admin' & 'student' assigned to alvaro${RESET}`);
        }

        console.log(`${GREEN}✨ Configuration Complete! You can now login.${RESET}`);

    } catch (error) {
        console.error(`${RED}❌ Error: ${error.message}${RESET}`);
        console.error(error);
    }
}

setup();
