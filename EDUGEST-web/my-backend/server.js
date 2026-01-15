const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

// --- รหัสผ่านของจริง (อยู่หลังบ้าน ปลอดภัย) ---
const REAL_PASSWORD = "2024"; 

app.post('/api/login', (req, res) => {
    const userSentPassword = req.body.password;

    if (userSentPassword === REAL_PASSWORD) {
        res.json({ success: true, message: "ยินดีต้อนรับ!" });
    } else {
        res.status(401).json({ success: false, message: "รหัสผ่านผิดครับ" });
    }
});

app.listen(port, () => {
    console.log(`Server กำลังทำงานที่ http://localhost:${port}`);
});