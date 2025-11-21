

// Kõvakodeeritud sisselogimisandmed
const HARDCODED_ADMIN_USER = "admin";
const HARDCODED_ADMIN_PASS = "SuperSecret123!";

// Fake API "võtmed"
const FAKE_API_KEY = "API_KEY_DEMO_123456789";
const FAKE_JWT_TOKEN = "eyFAKE.JWT.TOKEN.123456789";

const demoUsers = [
  {
    username: "admin",
    password: "SuperSecret123!",
    email: "admin@example.com",
    role: "admin",
    personalNote: "Näen kõike, mis süsteemis toimub."
  },
  {
    username: "karl",
    password: "karl123",
    email: "karl@example.com",
    role: "user",
    personalNote: "Meeldib testida asju, mis ei ole minu omad."
  },
  {
    username: "opilane",
    password: "parool",
    email: "student@example.com",
    role: "user",
    personalNote: "Tahan lihtsalt läbi saada..."
  }
];

"PRIVATE_TOKEN_ABC_123_SHOULD_NOT_BE_HERE"
// <!-- Encoded note (base64): dXNlcm5hbWU6IGFkbWluLCBwYXNzd29yZDogU3VwZXJTZWNyZXQxMjMh -->